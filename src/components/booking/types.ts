import type { FareEstimate } from "@/lib/booking";

/** Trip details captured by a service form, before contact details are asked for. */
export interface BookingQuote {
  service: string;
  rows: { label: string; value: string }[];
  estimate: FareEstimate | null;
}

/** A quote plus the contact details collected in the confirmation step. */
export interface BookingSummary extends BookingQuote {
  reference: string;
  name: string;
  phone: string;
}

export interface BookingFormProps {
  /** Called once trip details validate. Contact details are collected after. */
  onQuote: (quote: BookingQuote) => void;
}
