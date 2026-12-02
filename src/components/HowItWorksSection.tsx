import { CalendarCheck, CarTaxiFront, PhoneCall, Search } from "lucide-react";
import { MIN_LEAD_TIME_HOURS } from "@/lib/booking";

const steps = [
  {
    icon: Search,
    title: "Pick your route and car",
    description:
      "Choose your cities, dates and vehicle class. The fare estimate updates as you go, itemised, with the extra charges named.",
  },
  {
    icon: CalendarCheck,
    title: "Request the cab",
    description:
      "Leave your name and number. No card details, no payment, no account to create.",
  },
  {
    icon: PhoneCall,
    title: "We call to confirm",
    description:
      "Within 15 minutes you get a call with the driver's name, mobile number and the vehicle registration.",
  },
  {
    icon: CarTaxiFront,
    title: "Travel and pay at the end",
    description:
      "The driver arrives at your door. Settle the invoice by UPI, card or cash once you reach — against a GPS-backed distance log.",
  },
];

export const HowItWorksSection = () => {
  return (
    <section className="bg-accent/20 py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground lg:text-4xl">
            How booking works
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Four steps, about two minutes. Book at least{" "}
            {MIN_LEAD_TIME_HOURS} hours ahead so we have time to assign a driver.
          </p>
        </div>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              {/* Connector, desktop only. Decorative. */}
              {index < steps.length - 1 && (
                <span
                  className="absolute left-[calc(50%+2rem)] top-6 hidden h-px w-[calc(100%-4rem)] bg-border lg:block"
                  aria-hidden="true"
                />
              )}
              <div className="relative flex flex-col items-center text-center">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <step.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-primary">
                  Step {index + 1}
                </p>
                <h3 className="mb-2 font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
