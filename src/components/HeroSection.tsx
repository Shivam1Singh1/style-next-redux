import { BadgeIndianRupee, Headphones, Satellite, ShieldCheck } from "lucide-react";
import { BookingForm } from "@/components/booking/BookingForm";
import { CITIES, POPULAR_ROUTES, cityName } from "@/lib/booking";
import heroBg from "@/assets/hero-bg.jpg";

const trustPoints = [
  {
    icon: Satellite,
    title: "GPS-measured billing",
    detail: "You pay for the distance actually driven — no km tampering.",
  },
  {
    icon: BadgeIndianRupee,
    title: "No return fare",
    detail: "One-way trips are billed one way. You don't fund the empty leg back.",
  },
  {
    icon: ShieldCheck,
    title: "Verified drivers",
    detail: "Police-verified, trained drivers and commercially insured cars.",
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    detail: "A real person on the phone, at any hour of the trip.",
  },
];

export const HeroSection = () => {
  return (
    <section id="book" className="relative scroll-mt-16 overflow-hidden">
      {/* Background image with a dark scrim. The scrim is deliberately heavy:
          light text over mid-green failed contrast at the previous opacity. */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
        aria-hidden="true"
      />
      {/* Hex, not `bg-[hsl(...)]/90` — Tailwind silently emits no rule for an
          opacity modifier on an arbitrary hsl() value, which left the scrim
          missing entirely and the headline sitting on bare photo. */}
      <div className="absolute inset-0 bg-[#093419]/75" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/50"
        aria-hidden="true"
      />

      <div className="container relative z-10 mx-auto px-4 py-8 sm:px-6 lg:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Copy */}
          <div className="text-center text-primary-foreground lg:pt-6 lg:text-left">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-3 py-1 text-xs font-medium uppercase tracking-wide">
              Serving {CITIES.length} cities across Uttar Pradesh
            </p>

            <h1 className="mb-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              One-way intercity cabs,
              <br />
              <span className="text-amber-300">billed one way</span>
            </h1>

            <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-primary-foreground/90 lg:mx-0">
              Book a chauffeur-driven cab between {cityName("lucknow")},{" "}
              {cityName("ayodhya")}, {cityName("varanasi")} and more. Transparent
              GPS-based billing, a published tariff, and no charge for the return
              leg you don&apos;t travel.
            </p>

            {/* Popular routes double as a fast path into the form. */}
            <div className="mx-auto max-w-xl lg:mx-0">
              <p className="mb-3 text-sm font-medium text-primary-foreground/80">
                Popular routes
              </p>
              <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
                {POPULAR_ROUTES.map((route) => (
                  <li key={`${route.from}-${route.to}`}>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-1.5 text-xs text-primary-foreground">
                      {cityName(route.from)} → {cityName(route.to)}
                      <span className="text-primary-foreground/60">
                        {route.km} km
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Booking form. In normal flow, so it can never be covered by the
              header or the trust strip the way the old absolute layout was. */}
          <div className="mx-auto w-full max-w-xl lg:mx-0">
            <BookingForm />
          </div>
        </div>

        {/* Trust strip — normal flow, stacks cleanly on phones. */}
        <ul className="mt-10 grid gap-4 border-t border-primary-foreground/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((point) => (
            <li key={point.title} className="flex gap-3 text-primary-foreground">
              <point.icon
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold">{point.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-primary-foreground/75">
                  {point.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
