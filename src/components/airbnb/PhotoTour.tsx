import { useEffect, useRef } from "react";
import { ChevronLeft, HeartIcon, ShareIcon } from "./icons";
import { allPhotos, photoCategories } from "@/data/listing";

type Props = {
  onClose: () => void;
  onOpenPhoto: (index: number) => void;
  saved: boolean;
  onToggleSave: () => void;
};

function chunk<T>(items: T[], size: number): T[][] {
  const groups: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
}

export function PhotoTour({ onClose, onOpenPhoto, saved, onToggleSave }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!items.length) return;
        const first = items[0]!;
        const last = items[items.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      trigger?.focus();
    };
  }, [onClose]);

  const indexOf = (id: string) => allPhotos.findIndex((p) => p.id === id);
  const scrollTo = (id: string) => {
    document.getElementById(`tour-${id}`)?.scrollIntoView({ block: "start" });
  };

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo tour"
      className="animate-fade-in fixed inset-0 z-50 flex flex-col bg-background"
    >
      <header className="flex h-[88px] shrink-0 items-center justify-between px-6">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo tour"
          className="icon-button size-10 hover:bg-secondary"
        >
          <ChevronLeft className="size-5" />
        </button>
        <h2 className="text-base font-medium">Photo tour</h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Share this listing"
            className="icon-button size-10 hover:bg-secondary"
          >
            <ShareIcon className="size-5" />
          </button>
          <button
            type="button"
            aria-label={saved ? "Remove from saved" : "Save this listing"}
            aria-pressed={saved}
            onClick={onToggleSave}
            className="icon-button size-10 hover:bg-secondary"
          >
            <HeartIcon className={saved ? "size-5 text-rausch" : "size-5"} filled={saved} />
          </button>
        </div>
      </header>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto scroll-smooth">
        <div className="mx-auto w-full max-w-[1024px] px-6 pb-24">
          <nav aria-label="Photo categories">
            <ul className="flex flex-wrap gap-4 max-[743px]:grid max-[743px]:grid-cols-2 max-[743px]:gap-x-3 max-[743px]:gap-y-6">
              {photoCategories.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(c.id)}
                    className="group w-[112px] text-left max-[743px]:w-full"
                  >
                    <span className="block overflow-hidden rounded-md">
                      <img
                        src={c.photos[0]!.src}
                        alt=""
                        width={1440}
                        height={960}
                        loading="lazy"
                        className="hover-tile aspect-[112/78] w-full object-cover group-hover:scale-105 max-[743px]:aspect-square"
                      />
                    </span>
                    <span className="mt-1.5 block text-sm leading-tight text-muted-foreground transition-colors group-hover:text-foreground max-[743px]:mt-2 max-[743px]:text-base max-[743px]:text-foreground">
                      {c.name}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-16 space-y-20">
            {photoCategories.map((c) => (
              <section
                key={c.id}
                id={`tour-${c.id}`}
                aria-labelledby={`tour-h-${c.id}`}
                className="scroll-mt-28"
              >
                <div className="grid grid-cols-2 items-start gap-x-15 gap-y-5 max-[743px]:grid-cols-1 max-[743px]:gap-y-4">
                  <div className="sticky top-5 max-[743px]:static">
                    <h3
                      id={`tour-h-${c.id}`}
                      className="text-[1.75rem] font-medium tracking-[-0.02em]"
                    >
                      {c.name}
                    </h3>
                    {c.amenities.length > 0 && (
                      <p className="mt-1 text-[0.9375rem] text-muted-foreground">
                        {c.amenities.join(" · ")}
                      </p>
                    )}
                  </div>
                  <div className="space-y-3">
                    {chunk(c.photos, 3).map((group, gi) => (
                      <div key={gi} className="grid grid-cols-2 gap-3 max-[743px]:grid-cols-1">
                        {group.map((p, i) => {
                          const isFullWidth = group.length !== 2;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => onOpenPhoto(indexOf(p.id))}
                              aria-label={`Open photo: ${p.alt}`}
                              className={`group overflow-hidden rounded-md ${
                                isFullWidth && i === 0 ? "col-span-2" : ""
                              } max-[743px]:col-span-1`}
                            >
                              <img
                                src={p.src}
                                alt={p.alt}
                                width={1440}
                                height={960}
                                loading="lazy"
                                className="hover-tile aspect-[3/2] w-full object-cover group-hover:brightness-90"
                              />
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
