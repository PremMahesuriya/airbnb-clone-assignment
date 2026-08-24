import { GridIcon, HeartIcon, ShareIcon } from "./icons";
import { allPhotos, heroPhotos, listing } from "@/data/listing";

type Props = {
  onOpenTour: () => void;
  onOpenPhoto: (index: number) => void;
  saved: boolean;
  onToggleSave: () => void;
};

export function PhotoGrid({ onOpenTour, onOpenPhoto, saved, onToggleSave }: Props) {
  const indexOf = (id: string) => allPhotos.findIndex((p) => p.id === id);

  return (
    <section id="photos" className="pt-6" aria-labelledby="listing-title">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 id="listing-title" className="text-[26px] font-medium leading-[1.875rem] tracking-normal">
          {listing.title}
        </h1>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="icon-button gap-2 px-3 py-2 text-sm hover:bg-secondary"
            onClick={() => {
              if (typeof navigator !== "undefined" && navigator.share) {
                void navigator.share({ title: listing.title, url: window.location.href });
              }
            }}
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

      <div className="mt-4 grid grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-xl">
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

      <div className="relative">
        <button
          type="button"
          onClick={onOpenTour}
          className="absolute -top-[52px] right-4 inline-flex items-center gap-2 rounded-lg border border-foreground bg-background px-3.5 py-1.5 text-sm font-medium shadow-float transition-transform duration-200 hover:scale-[1.03] active:scale-95"
        >
          <GridIcon className="size-3.5" />
          Show all photos
        </button>
      </div>
    </section>
  );
}
