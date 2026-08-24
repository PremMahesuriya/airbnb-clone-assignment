import { useEffect, useState } from "react";
import { toast } from "sonner";
import { StarIcon } from "./icons";
import { listing } from "@/data/listing";
import { useBooking, formatINR } from "@/lib/booking-context";

const TABS = [
  { id: "photos", label: "Photos" },
  { id: "amenities", label: "Amenities" },
  { id: "reviews", label: "Reviews" },
  { id: "location", label: "Location" },
];

export function StickySubNav() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState("photos");
  const { nights, total } = useBooking();

  useEffect(() => {
    const heroEl = document.getElementById("photos");
    if (!heroEl) return;

    const onScroll = () => {
      setVisible(window.scrollY > heroEl.getBoundingClientRect().height + heroEl.offsetTop - 88);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = TABS.map((t) => document.getElementById(t.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visibleEntry) setActive(visibleEntry.target.id);
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div
      className={`fixed inset-x-0 top-0 z-40 hidden border-b border-border bg-background transition-transform duration-200 min-[1129px]:block ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
      aria-hidden={!visible}
    >
      <div className="container-ab flex items-center justify-between py-5">
        <nav className="flex items-center gap-8" aria-label="Listing sections">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => scrollTo(tab.id)}
              className={`border-b-2 pb-1 text-[0.9375rem] font-medium transition-colors ${
                active === tab.id
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <div className="text-right text-[0.9375rem]">
            <p className="font-medium">
              {formatINR(total)}{" "}
              <span className="font-normal text-muted-foreground">for {nights} nights</span>
            </p>
            <p className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
              <StarIcon className="size-2.5" />
              {listing.rating} · {listing.reviewCount} reviews
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              toast.success("Request sent!", {
                description: "This is a demo listing — no payment was taken.",
              })
            }
            className="rounded-full bg-[image:var(--rausch-gradient)] px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:brightness-95"
          >
            Reserve
          </button>
        </div>
      </div>
    </div>
  );
}
