import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { listing } from "@/data/listing";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function formatINR(amount: number) {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

type BookingState = {
  checkIn: Date;
  checkOut: Date;
  guests: number;
  nights: number;
  subtotal: number;
  cleaningFee: number;
  serviceFee: number;
  total: number;
  setDates: (checkIn: Date, checkOut: Date) => void;
  setGuests: (guests: number) => void;
};

const BookingContext = createContext<BookingState | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [checkIn, setCheckIn] = useState(
    () => new Date(`${listing.stayDates.checkInISO}T00:00:00`),
  );
  const [checkOut, setCheckOut] = useState(
    () => new Date(`${listing.stayDates.checkOutISO}T00:00:00`),
  );
  const [guests, setGuests] = useState(2);

  const derived = useMemo(() => {
    const rawNights = Math.round((checkOut.getTime() - checkIn.getTime()) / MS_PER_DAY);
    const nights = Math.max(listing.pricing.minNights, rawNights);
    const subtotal = listing.pricing.nightlyRate * nights;
    const cleaningFee = listing.pricing.cleaningFee;
    const serviceFee = Math.round(subtotal * listing.pricing.serviceFeeRate);
    const total = subtotal + cleaningFee + serviceFee;
    return { nights, subtotal, cleaningFee, serviceFee, total };
  }, [checkIn, checkOut]);

  const setDates = (nextCheckIn: Date, nextCheckOut: Date) => {
    setCheckIn(nextCheckIn);
    setCheckOut(nextCheckOut);
  };

  return (
    <BookingContext.Provider value={{ checkIn, checkOut, guests, setDates, setGuests, ...derived }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within a BookingProvider");
  return ctx;
}
