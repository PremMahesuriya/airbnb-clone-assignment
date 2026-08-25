# Architecture — Vacation-Rental Marketplace at Scale

This document describes how the listing experience built in this repo would be
architected as a production, multi-region marketplace (millions of listings,
tens of millions of daily photo views).

> The submission's diagram file is [`docs/architecture-diagram.svg`](./docs/architecture-diagram.svg).
> The ASCII sketch below is a quick-reference summary of the same system; the
> SVG additionally shows a Users/Auth service (mentioned but not tabled in
> [§3](#3-backend-services) below), plus a Fraud/Risk async worker and a data
> warehouse for BI/analytics, both omitted from this write-up for brevity.

## 1. High-level diagram

```text
                          ┌──────────────────────────┐
   Users (web / mobile)   │  DNS + Anycast (Route53) │
             │            └────────────┬─────────────┘
             ▼                         ▼
      ┌───────────────────────────────────────────────┐
      │        Edge CDN + WAF (Cloudflare)            │
      │  static assets · image variants · HTML cache  │
      └───────┬───────────────────────────┬───────────┘
              │ cache miss                │ /images/*
              ▼                           ▼
   ┌────────────────────────┐   ┌────────────────────────┐
   │ SSR / Edge Render tier │   │  Image service         │
   │ TanStack Start workers │   │  resize·webp/avif·blur │
   │ (stateless, autoscale) │   │  origin: S3 / R2       │
   └───────┬────────────────┘   └────────────────────────┘
           │ RPC / REST (mTLS, API gateway)
           ▼
   ┌───────────────────────────────────────────────────────────┐
   │                    Service layer                          │
   │ Listing  │ Search  │ Availability │ Booking │ Reviews     │
   │ Service  │ Service │ & Pricing    │ Service │ Service     │
   │ Users/Auth │ Messaging │ Payments │ Notifications         │
   └───┬─────────┬──────────┬──────────┬─────────┬─────────────┘
       │         │          │          │         │
       ▼         ▼          ▼          ▼         ▼
  ┌─────────┐ ┌────────┐ ┌────────┐ ┌───────┐ ┌──────────────┐
  │Postgres │ │OpenSrch│ │ Redis  │ │Kafka  │ │ Object store │
  │(sharded)│ │+ geo   │ │cache & │ │events │ │ photos/video │
  │ + read  │ │ index  │ │ locks  │ │       │ │              │
  │ replicas│ └────────┘ └────────┘ └───┬───┘ └──────────────┘
  └─────────┘                           │
                                        ▼
                         ┌────────────────────────────┐
                         │ Stream consumers           │
                         │ search indexer · analytics │
                         │ ML ranking · data lake      │
                         └────────────────────────────┘
```

## 2. Frontend

- **Rendering**: TanStack Start on edge workers. Listing pages are SSR'd and
  cached at the CDN with a short TTL plus stale-while-revalidate; personalised
  fragments (saved state, prices for the logged-in user) hydrate on the client.
- **Routing/data**: route loaders prefetch via TanStack Query; the photo tour
  and lightbox are client overlays over the already-loaded listing payload, so
  opening them costs no round trip.
- **Images**: responsive `srcset` from the image service, AVIF/WebP negotiation,
  LQIP blur placeholders, eager-load only the 5 hero photos, prefetch the next
  and previous lightbox images.
- **Accessibility**: focus trapping in overlays, `Esc`/arrow keys, visible focus
  rings, semantic landmarks — as implemented here.

## 3. Backend services

| Service | Responsibility | Store |
|---|---|---|
| Listing | listing CRUD, photos metadata, amenities | Postgres (sharded by listing_id) |
| Search | keyword + geo + filter ranking | OpenSearch, geo-hash sharded |
| Availability & Pricing | calendars, dynamic pricing | Postgres + Redis hot cache |
| Booking | reservation state machine, idempotency | Postgres, exactly-once via outbox |
| Reviews | ratings, aggregates | Postgres + materialised aggregates |
| Payments | authorisation, payouts, ledger | Postgres (double-entry ledger) |

Services communicate synchronously through an API gateway for reads and
asynchronously through Kafka for side effects (indexing, emails, analytics),
using the transactional outbox pattern so a booking and its events commit atomically.

## 4. Booking consistency

Double-booking is prevented with a per-listing distributed lock (Redis) plus a
Postgres exclusion constraint on `(listing_id, daterange)` as the source of
truth. Payment authorisation happens inside a saga: hold → authorise → confirm,
with compensating release on failure.

## 5. Storage and media

Photos land in object storage (S3/R2). An upload pipeline generates derivatives
(thumb, grid, tour, full) and blur hashes, strips EXIF, and runs moderation.
The CDN serves signed, immutable, content-hashed URLs so cache invalidation is
never needed.

## 6. Search and ranking

Listings are denormalised into OpenSearch by a Kafka consumer. Queries combine
geo bounding box, availability bitmaps, filters and a learned ranking model.
Availability filtering uses precomputed per-listing bitsets in Redis to keep
the index write volume low.

## 7. Scaling, reliability, observability

- Stateless tiers autoscale on RPS and p95 latency; database scales via read
  replicas then hash sharding by listing/host.
- Multi-region active-active for reads, single-writer region per shard.
- Caching layers: CDN → edge KV → Redis → database.
- Rate limiting and bot protection at the WAF.
- OpenTelemetry traces, RED metrics per service, error budgets and SLOs
  (listing page p95 < 400 ms, availability of booking API 99.95%).
- Progressive delivery: feature flags, canary deploys, automated rollback.

## 8. Trade-offs made in this exercise

The repo implements the frontend faithfully with a static data module in place
of the service layer, since the assignment scope is visual and behavioural
fidelity of the listing page, photo tour and lightbox.
