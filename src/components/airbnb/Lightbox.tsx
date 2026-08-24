import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, CloseIcon, GridIcon } from "./icons";
import { allPhotos } from "@/data/listing";

type Props = {
  index: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
  onShowGrid: () => void;
};

export function Lightbox({ index, onChangeIndex, onClose, onShowGrid }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const total = allPhotos.length;
  const photo = allPhotos[index]!;
  const isFirst = index === 0;
  const isLast = index === total - 1;

  const go = useCallback(
    (delta: number) => {
      const next = index + delta;
      if (next < 0 || next >= total) return;
      setDirection(delta > 0 ? "next" : "prev");
      onChangeIndex(next);
    },
    [index, onChangeIndex, total],
  );

  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      trigger?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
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
    };
  }, [go, onClose]);

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${total}: ${photo.alt}`}
      className="animate-fade-in fixed inset-0 z-[60] flex flex-col bg-background"
    >
      <header className="flex h-[72px] shrink-0 items-center justify-between px-6">
        <button
          type="button"
          onClick={onShowGrid}
          aria-label="Show all photos"
          className="icon-button size-10 hover:bg-secondary"
        >
          <GridIcon className="size-4" />
        </button>
        <h2 className="text-base font-medium">{photo.category}</h2>
        <div className="flex items-center gap-4">
          <p aria-live="polite" className="text-sm tabular-nums">
            {index + 1} of {total}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="icon-button size-10 hover:bg-secondary"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>
      </header>

      <div className="relative flex flex-1 items-center justify-center px-6 pb-12">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={isFirst}
          aria-label="Previous"
          className="icon-button absolute left-5 top-1/2 size-10 -translate-y-1/2 border border-foreground bg-background shadow-float transition-[background,transform] duration-150 hover:bg-secondary active:scale-[.92] disabled:cursor-default disabled:border-border disabled:opacity-30"
        >
          <ChevronLeft className="size-4" />
        </button>

        <figure
          key={photo.id + index}
          className="animate-zoom-in flex h-full max-h-full items-center"
        >
          <img
            src={photo.src}
            alt={photo.alt}
            width={1440}
            height={960}
            data-direction={direction}
            className="max-h-[76vh] max-w-[76vw] rounded-sm object-contain"
          />
        </figure>

        <button
          type="button"
          onClick={() => go(1)}
          disabled={isLast}
          aria-label="Next"
          className="icon-button absolute right-5 top-1/2 size-10 -translate-y-1/2 border border-foreground bg-background shadow-float transition-[background,transform] duration-150 hover:bg-secondary active:scale-[.92] disabled:cursor-default disabled:border-border disabled:opacity-30"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
