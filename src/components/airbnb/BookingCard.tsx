import { ChevronDown, Flag } from "lucide-react";
import { toast } from "sonner";
import { StarIcon } from "./icons";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { listing } from "@/data/listing";
import { useBooking, formatINR } from "@/lib/booking-context";
import discountIcon from "@/assets/ref/discount.svg";

export function BookingCard() {
  const { checkIn, checkOut, guests, nights, total, setGuests } = useBooking();

  return (
    <div className="sticky top-[100px]">
      <div className="mb-6 flex items-center gap-3 rounded-xl border border-border bg-card p-4">
        <img src={discountIcon} alt="" className="size-6 shrink-0" aria-hidden="true" />
        <p className="flex-1 text-[0.875rem]">
          Get 10% off your next stay.{" "}
          <span className="underline underline-offset-2">Terms apply.</span>
        </p>
        <button
          type="button"
          className="rounded-lg bg-secondary px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
        >
          Claim
        </button>
      </div>

      <div className="rounded-xl border border-border-strong bg-card px-6 pt-5.5 pb-6 shadow-card">
        <div className="flex items-baseline gap-1.5">
          <span className="text-[1.375rem] font-medium underline underline-offset-4">
            {formatINR(total)}
          </span>
          <span className="text-[13px] text-muted-foreground">for {nights} nights</span>
        </div>

        <div className="mt-4 rounded-xl border border-border-strong">
          <div className="grid grid-cols-2">
            <div className="rounded-tl-xl border-r border-border px-3 py-2.5">
              <span className="block text-[10px] font-semibold uppercase tracking-wide">
                Check-in
              </span>
              <span className="block text-sm">{checkIn.toLocaleDateString("en-US")}</span>
            </div>
            <div className="rounded-tr-xl px-3 py-2.5">
              <span className="block text-[10px] font-semibold uppercase tracking-wide">
                Checkout
              </span>
              <span className="block text-sm">{checkOut.toLocaleDateString("en-US")}</span>
            </div>
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="flex w-full items-center justify-between border-t border-border px-3 py-2.5 text-left transition-colors hover:bg-secondary"
              >
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-wide">
                    Guests
                  </span>
                  <span className="text-sm">
                    {guests} guest{guests > 1 ? "s" : ""}
                  </span>
                </span>
                <ChevronDown className="size-3 text-muted-foreground" strokeWidth={2} />
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-60 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Guests</span>
                <span className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease guests"
                    disabled={guests <= 1}
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    className="icon-button size-7 border border-border-strong text-lg leading-none disabled:opacity-40 hover:enabled:border-foreground"
                  >
                    −
                  </button>
                  <span className="w-4 text-center text-sm">{guests}</span>
                  <button
                    type="button"
                    aria-label="Increase guests"
                    disabled={guests >= listing.pricing.maxGuests}
                    onClick={() => setGuests(Math.min(listing.pricing.maxGuests, guests + 1))}
                    className="icon-button size-7 border border-border-strong text-lg leading-none disabled:opacity-40 hover:enabled:border-foreground"
                  >
                    +
                  </button>
                </span>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <p className="mt-4 rounded-lg bg-secondary px-4 py-3 text-center text-sm text-muted-foreground">
          Free cancellation before <span className="font-medium text-foreground">17 October</span>
        </p>

        <button
          type="button"
          onClick={() =>
            toast.success("Request sent!", {
              description: "This is a demo listing — no payment was taken.",
            })
          }
          className="mt-4 w-full rounded-full bg-[image:var(--rausch-gradient)] py-3.5 text-base font-medium text-primary-foreground transition-all duration-200 hover:brightness-95 active:scale-[0.99]"
        >
          Reserve
        </button>
        <p className="mt-3 text-center text-sm text-muted-foreground">You won't be charged yet</p>
      </div>

      <a
        href="#"
        className="mt-4 flex items-center justify-center gap-1.5 text-sm text-muted-foreground underline underline-offset-2 hover:text-foreground"
      >
        <Flag className="size-4" strokeWidth={1.5} aria-hidden="true" />
        Report this listing
      </a>
    </div>
  );
}
