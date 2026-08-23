import { ChevronLeft, ChevronRight, Keyboard } from "lucide-react";
import { listing } from "@/data/listing";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function getMonthWeeks(year: number, month: number) {
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

type MonthGridProps = {
  year: number;
  month: number;
  checkIn: Date;
  checkOut: Date;
  disabledDays?: number[];
  showPrev?: boolean;
  showNext?: boolean;
};

function MonthGrid({ year, month, checkIn, checkOut, disabledDays = [], showPrev, showNext }: MonthGridProps) {
  const weeks = getMonthWeeks(year, month);

  return (
    <div>
      <div className="flex items-center justify-between">
        {showPrev ? (
          <button
            type="button"
            aria-label="Previous month"
            className="icon-button size-8 rounded-full hover:bg-secondary"
          >
            <ChevronLeft className="size-4" strokeWidth={1.5} />
          </button>
        ) : (
          <span className="size-8" aria-hidden="true" />
        )}
        <p className="font-semibold">
          {MONTH_NAMES[month]} {year}
        </p>
        {showNext ? (
          <button
            type="button"
            aria-label="Next month"
            className="icon-button size-8 rounded-full hover:bg-secondary"
          >
            <ChevronRight className="size-4" strokeWidth={1.5} />
          </button>
        ) : (
          <span className="size-8" aria-hidden="true" />
        )}
      </div>

      <div className="mt-4 grid grid-cols-7 text-center text-xs text-muted-foreground">
        {WEEKDAYS.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-y-1 text-center text-sm">
        {weeks.flatMap((week, wi) =>
          week.map((day, di) => {
            if (day === null) return <span key={`${wi}-${di}`} />;

            const current = new Date(year, month, day);
            const isCheckIn = sameDay(current, checkIn);
            const isCheckOut = sameDay(current, checkOut);
            const inRange = current > checkIn && current < checkOut;
            const disabled = disabledDays.includes(day);

            return (
              <span key={`${wi}-${di}`} className={inRange ? "bg-secondary" : ""}>
                <span
                  className={[
                    "mx-auto flex size-9 items-center justify-center rounded-full",
                    isCheckIn || isCheckOut ? "bg-foreground font-medium text-background" : "",
                    disabled ? "text-muted-foreground/40" : "",
                  ].join(" ")}
                >
                  {day}
                </span>
              </span>
            );
          }),
        )}
      </div>
    </div>
  );
}

export function AvailabilityCalendar() {
  const checkIn = new Date(listing.stayDates.checkInISO);
  const checkOut = new Date(listing.stayDates.checkOutISO);

  return (
    <section aria-labelledby="dates-heading">
      <h2 id="dates-heading" className="text-[1.375rem] font-semibold">
        {listing.nights} nights in {listing.stayDates.location}
      </h2>
      <p className="mt-1 text-[0.9375rem] text-muted-foreground">
        {listing.stayDates.checkIn} - {listing.stayDates.checkOut}
      </p>

      <div className="mt-8 grid grid-cols-2 gap-x-16">
        <MonthGrid year={2026} month={9} checkIn={checkIn} checkOut={checkOut} showPrev />
        <MonthGrid
          year={2026}
          month={10}
          checkIn={checkIn}
          checkOut={checkOut}
          disabledDays={[18, 19, 20, 21, 29, 30]}
          showNext
        />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          aria-label="Toggle flexible date input"
          className="icon-button size-9 rounded-lg border border-border-strong"
        >
          <Keyboard className="size-4" strokeWidth={1.5} />
        </button>
        <button type="button" className="text-sm font-semibold underline underline-offset-2">
          Clear dates
        </button>
      </div>
    </section>
  );
}
