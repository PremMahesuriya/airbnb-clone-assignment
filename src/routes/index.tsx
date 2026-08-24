import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/airbnb/Header";
import { StickySubNav } from "@/components/airbnb/StickySubNav";
import { PhotoGrid } from "@/components/airbnb/PhotoGrid";
import { ListingDetailsTop, ListingDetailsBottom } from "@/components/airbnb/ListingDetails";
import { BookingCard } from "@/components/airbnb/BookingCard";
import { MobileReserveBar } from "@/components/airbnb/MobileReserveBar";
import { PhotoTour } from "@/components/airbnb/PhotoTour";
import { Lightbox } from "@/components/airbnb/Lightbox";
import { listing } from "@/data/listing";
import { BookingProvider } from "@/lib/booking-context";

const title = `${listing.title} · Airbnb`;
const description =
  "Entire serviced apartment in Candolim, Goa with a private jacuzzi, pool and gym. 3 guests, 1 bedroom, rated 4.95 by guests.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ListingPage,
});

function ListingPage() {
  const [tourOpen, setTourOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const toggleSave = () => setSaved((s) => !s);

  return (
    <BookingProvider>
      <Header />
      <StickySubNav />

      <main className="container-ab pb-8 min-[1129px]:pb-24">
        <PhotoGrid
          onOpenTour={() => setTourOpen(true)}
          onOpenPhoto={(i) => setPhotoIndex(i)}
          saved={saved}
          onToggleSave={toggleSave}
        />

        <div className="mt-12 grid grid-cols-1 gap-x-24 min-[1129px]:grid-cols-[minmax(0,1fr)_372px]">
          <ListingDetailsTop />
          <aside aria-label="Booking" className="hidden min-[1129px]:block">
            <BookingCard />
          </aside>
        </div>

        <div className="grid grid-cols-1 gap-x-24 min-[1129px]:grid-cols-[minmax(0,1fr)_372px]">
          <ListingDetailsBottom />
          <div aria-hidden="true" className="hidden min-[1129px]:block" />
        </div>
      </main>

      <MobileReserveBar />

      <footer className="border-t border-border bg-surface pb-20 min-[1129px]:pb-0">
        <div className="container-ab flex items-center justify-between py-8 text-sm text-muted-foreground">
          <p>© 2026 Airbnb clone · Built as a take-home exercise</p>
          <nav aria-label="Footer">
            <ul className="flex gap-6">
              <li>
                <a href="#reviews" className="link-ab">
                  Reviews
                </a>
              </li>
              <li>
                <button type="button" className="link-ab" onClick={() => setTourOpen(true)}>
                  Photo tour
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </footer>

      {tourOpen && (
        <PhotoTour
          onClose={() => setTourOpen(false)}
          onOpenPhoto={(i) => setPhotoIndex(i)}
          saved={saved}
          onToggleSave={toggleSave}
        />
      )}

      {photoIndex !== null && (
        <Lightbox
          index={photoIndex}
          onChangeIndex={setPhotoIndex}
          onClose={() => setPhotoIndex(null)}
          onShowGrid={() => {
            setPhotoIndex(null);
            setTourOpen(true);
          }}
        />
      )}
    </BookingProvider>
  );
}
