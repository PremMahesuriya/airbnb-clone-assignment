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
      <div className="container-ab flex h-16.5 items-center justify-between">
        <nav className="flex gap-1" aria-label="Listing sections">
          {TABS.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(tab.id);
              }}
              aria-current={active === tab.id ? "location" : undefined}
              className="relative px-2 py-5.5 text-sm font-medium"
            >
              {tab.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-2 bottom-3 h-0.5 origin-center bg-foreground transition-[transform,opacity] duration-200 ${
                  active === tab.id ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <div className="text-right text-[13px]">
            <div>
              <span className="text-[15px] font-medium">{formatINR(total)}</span>{" "}
              <span>for {nights} nights</span>
            </div>
            <div className="mt-0.5 flex items-center justify-end gap-1">
              <StarIcon className="size-2.5" />
              {listing.rating} · {listing.reviewCount} reviews
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              toast.success("Request sent!", {
                description: "This is a demo listing — no payment was taken.",
              })
            }
            className="h-10 rounded-full bg-[image:var(--rausch-gradient)] px-5 text-sm font-medium text-primary-foreground transition-all duration-150 hover:brightness-95 active:scale-[.985]"
          >
            Reserve
          </button>
        </div>
      </div>
    </div>
  );
}
