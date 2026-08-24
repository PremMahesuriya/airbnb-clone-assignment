import { useState } from "react";
import { GridIcon, HeartIcon, ShareIcon } from "./icons";
import { ShareModal } from "./ShareModal";
import { allPhotos, heroPhotos, listing } from "@/data/listing";

type Props = {
  onOpenTour: () => void;
  onOpenPhoto: (index: number) => void;
  saved: boolean;
  onToggleSave: () => void;
};

export function PhotoGrid({ onOpenTour, onOpenPhoto, saved, onToggleSave }: Props) {
  const [shareOpen, setShareOpen] = useState(false);
  const indexOf = (id: string) => allPhotos.findIndex((p) => p.id === id);

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({ title: listing.title, url: window.location.href }).catch(() => {
        setShareOpen(true);
      });
      return;
    }
    setShareOpen(true);
  };

  return (
    <section id="photos" className="pt-8 pb-4.5" aria-labelledby="listing-title">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1
          id="listing-title"
          className="text-[26px] font-medium leading-[1.875rem] tracking-normal"
        >
          {listing.title}
        </h1>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="icon-button gap-2 px-3 py-2 text-sm hover:bg-secondary"
            onClick={handleShare}
          >
            <ShareIcon className="size-4" />
            <span className="font-medium underline underline-offset-2">Share</span>
          </button>
          <button
            type="button"
            aria-pressed={saved}
            onClick={onToggleSave}
            className="icon-button gap-2 px-3 py-2 text-sm hover:bg-secondary"
          >
            <HeartIcon className={saved ? "size-4 text-rausch" : "size-4"} filled={saved} />
            <span className="font-medium underline underline-offset-2">
              {saved ? "Saved" : "Save"}
            </span>
          </button>
        </div>
      </div>

      <div className="mt-4 hidden aspect-[1120/494] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-xl min-[1129px]:grid">
        {heroPhotos.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onOpenPhoto(indexOf(p.id))}
            aria-label={`View photo: ${p.alt}`}
            className={`group relative overflow-hidden bg-secondary ${
              i === 0 ? "col-span-2 row-span-2" : ""
            }`}
          >
            <img
              src={p.src}
              alt={p.alt}
              width={1440}
              height={960}
              loading={i === 0 ? "eager" : "lazy"}
              className="hover-tile size-full object-cover group-hover:brightness-90"
            />
            <span className="pointer-events-none absolute inset-0 bg-foreground/0 transition-colors duration-200 group-hover:bg-foreground/5" />
          </button>
        ))}
      </div>

      <div className="hidden relative min-[1129px]:block">
        <button
          type="button"
          onClick={onOpenTour}
          className="absolute -top-[52px] right-4 inline-flex items-center gap-2 rounded-lg border border-foreground bg-background px-3.5 py-1.5 text-sm font-medium shadow-float transition-transform duration-200 hover:scale-[1.03] active:scale-95"
        >
          <GridIcon className="size-3.5" />
          Show all photos
        </button>
      </div>

      <div className="mt-4 min-[1129px]:hidden">
        <div
          className="-mx-6 flex snap-x snap-mandatory overflow-x-auto px-6"
          style={{ scrollbarWidth: "none" }}
        >
          {heroPhotos.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onOpenPhoto(indexOf(p.id))}
              aria-label={`View photo: ${p.alt}`}
              className="aspect-4/3 w-full shrink-0 snap-center overflow-hidden rounded-xl bg-secondary"
            >
              <img
                src={p.src}
                alt={p.alt}
                width={1440}
                height={960}
                loading={i === 0 ? "eager" : "lazy"}
                className="size-full object-cover"
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onOpenTour}
          className="mt-3 inline-flex items-center gap-2 rounded-lg border border-foreground bg-background px-3.5 py-1.5 text-sm font-medium"
        >
          <GridIcon className="size-3.5" />
          Show all photos
        </button>
      </div>

      <ShareModal open={shareOpen} onOpenChange={setShareOpen} />
    </section>
  );
}
