import { toast } from "sonner";
import { StarIcon } from "./icons";
import { listing } from "@/data/listing";
import { useBooking, formatINR } from "@/lib/booking-context";

export function MobileReserveBar() {
  const { nights, total } = useBooking();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background px-4 py-3 min-[1129px]:hidden">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-base font-medium underline underline-offset-2">
            {formatINR(total)}{" "}
            <span className="text-[13px] font-normal text-muted-foreground">
              for {nights} nights
            </span>
          </p>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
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
          className="shrink-0 rounded-full bg-[image:var(--rausch-gradient)] px-8 py-3 text-sm font-medium text-primary-foreground transition-all hover:brightness-95"
        >
          Reserve
        </button>
      </div>
    </div>
  );
}
