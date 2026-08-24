import { useState } from "react";
import { ChevronLeft, ChevronRight, Keyboard } from "lucide-react";
import { listing } from "@/data/listing";
import { useBooking } from "@/lib/booking-context";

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
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

type MonthGridProps = {
  year: number;
  month: number;
  checkIn: Date;
  checkOut: Date;
  onSelectDay: (date: Date) => void;
  onPrev?: () => void;
  onNext?: () => void;
};

function MonthGrid({
  year,
  month,
  checkIn,
  checkOut,
  onSelectDay,
  onPrev,
  onNext,
}: MonthGridProps) {
  const weeks = getMonthWeeks(year, month);
  const today = startOfDay(new Date());

  return (
    <div>
      <div className="flex items-center justify-between">
        {onPrev ? (
          <button
            type="button"
            aria-label="Previous month"
            onClick={onPrev}
            className="icon-button size-8 rounded-full hover:bg-secondary"
          >
            <ChevronLeft className="size-4" strokeWidth={1.5} />
          </button>
        ) : (
          <span className="size-8" aria-hidden="true" />
        )}
        <p className="font-medium">
          {MONTH_NAMES[month]} {year}
        </p>
        {onNext ? (
          <button
            type="button"
            aria-label="Next month"
            onClick={onNext}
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
            const isPast = current < today;

            const rangeBg = isCheckIn
              ? "bg-[linear-gradient(to_right,transparent_50%,var(--color-secondary)_50%)]"
              : isCheckOut
                ? "bg-[linear-gradient(to_right,var(--color-secondary)_50%,transparent_50%)]"
                : inRange
                  ? "bg-secondary"
                  : "";

            return (
              <span key={`${wi}-${di}`} className={rangeBg}>
                <button
                  type="button"
                  disabled={isPast}
                  onClick={() => onSelectDay(current)}
                  aria-label={current.toDateString()}
                  aria-pressed={isCheckIn || isCheckOut}
                  className={[
                    "mx-auto flex size-9 items-center justify-center rounded-full transition-colors",
                    isCheckIn || isCheckOut
                      ? "bg-foreground font-medium text-background"
                      : "hover:bg-secondary",
                    isPast
                      ? "cursor-not-allowed text-muted-foreground/40 hover:bg-transparent"
                      : "",
                  ].join(" ")}
                >
                  {day}
                </button>
              </span>
            );
          }),
        )}
      </div>
    </div>
  );
}

export function AvailabilityCalendar() {
  const { checkIn, checkOut, nights, setDates } = useBooking();
  const [pendingStart, setPendingStart] = useState<Date | null>(null);
  const [viewYear, setViewYear] = useState(checkIn.getFullYear());
  const [viewMonth, setViewMonth] = useState(checkIn.getMonth());

  const displayCheckIn = pendingStart ?? checkIn;
  const displayCheckOut = pendingStart ?? checkOut;

  const handleSelectDay = (date: Date) => {
    if (pendingStart === null) {
      setPendingStart(date);
      return;
    }
    if (date > pendingStart) {
      setDates(pendingStart, date);
    } else {
      setDates(date, pendingStart);
    }
    setPendingStart(null);
  };

  const goPrev = () => {
    const d = new Date(viewYear, viewMonth - 1, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };
  const goNext = () => {
    const d = new Date(viewYear, viewMonth + 1, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  const nextMonthDate = new Date(viewYear, viewMonth + 1, 1);

  return (
    <section aria-labelledby="dates-heading" className="py-8">
      <h2 id="dates-heading" className="text-[1.375rem] font-medium">
        {nights} night{nights > 1 ? "s" : ""} in {listing.stayDates.location}
      </h2>
      <p className="mt-1 text-[0.9375rem] text-muted-foreground">
        {checkIn.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} -{" "}
        {checkOut.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
        {pendingStart && <span className="ml-2 text-foreground">Select checkout date</span>}
      </p>

      <div className="mt-8 grid grid-cols-2 gap-x-16">
        <MonthGrid
          year={viewYear}
          month={viewMonth}
          checkIn={displayCheckIn}
          checkOut={displayCheckOut}
          onSelectDay={handleSelectDay}
          onPrev={goPrev}
        />
        <MonthGrid
          year={nextMonthDate.getFullYear()}
          month={nextMonthDate.getMonth()}
          checkIn={displayCheckIn}
          checkOut={displayCheckOut}
          onSelectDay={handleSelectDay}
          onNext={goNext}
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
        <button
          type="button"
          onClick={() => {
            setPendingStart(null);
            setDates(
              new Date(`${listing.stayDates.checkInISO}T00:00:00`),
              new Date(`${listing.stayDates.checkOutISO}T00:00:00`),
            );
          }}
          className="text-sm font-medium underline underline-offset-2"
        >
          Clear dates
        </button>
      </div>
    </section>
  );
}
