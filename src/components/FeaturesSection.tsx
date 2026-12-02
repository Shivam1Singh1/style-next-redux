import {
  BadgeIndianRupee,
  CarFront,
  CreditCard,
  Home,
  Satellite,
  ShieldCheck,
  Timer,
  UserCheck,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CAR_TYPES, CITIES } from "@/lib/booking";

/**
 * The page previously carried three near-identical "why choose us" blocks.
 * They are consolidated here: three headline differentiators, then the
 * operational details that back them up.
 */

const differentiators = [
  {
    icon: BadgeIndianRupee,
    title: "You don't pay for the empty return leg",
    description:
      "Most operators bill a one-way trip as a round trip, because their car has to drive home empty. We pair your trip with another going the other way, so a one-way fare stays a one-way fare.",
  },
  {
    icon: Satellite,
    title: "The meter is a GPS log, not a promise",
    description:
      "Distance is recorded from the vehicle's GPS trail, so the figure on your invoice is the distance actually driven. You can ask for the trail and we will send it.",
  },
  {
    icon: CreditCard,
    title: "The tariff is published, not quoted",
    description:
      "Our rate card sits on this page. It does not move with demand, time of day, or how often you have refreshed. Call us and you will be quoted the same number.",
  },
];

const operations = [
  {
    icon: Timer,
    title: "Confirmed in 15 minutes",
    description:
      "Request a cab and a real person calls you back within 15 minutes with the driver's name, number and vehicle registration.",
  },
  {
    icon: CarFront,
    title: `${CAR_TYPES.length} vehicle classes`,
    description: `From a hatchback for two to a ${CAR_TYPES[3].models.toLowerCase()} for a group of 25. Every car is air-conditioned and commercially insured.`,
  },
  {
    icon: UserCheck,
    title: "Police-verified drivers",
    description:
      "Every driver holds a commercial licence, has passed police verification, and has driven these routes before.",
  },
  {
    icon: Home,
    title: "Doorstep pickup and drop",
    description:
      "The cab comes to your address and takes you to theirs. No meeting points, no last-mile scramble at either end.",
  },
  {
    icon: ShieldCheck,
    title: "Free cancellation",
    description:
      "Cancel up to 2 hours before pickup at no charge. No card is taken at booking, so there is nothing to refund.",
  },
  {
    icon: CreditCard,
    title: "Pay how you like",
    description:
      "UPI, card, net banking or cash to the driver at the end of the trip. Nothing is charged upfront.",
  },
];

export const FeaturesSection = () => {
  return (
    <section id="why-us" className="scroll-mt-16 bg-background py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground lg:text-4xl">
            Why book with YatriCabs
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
            We run chauffeur-driven intercity and local taxis across{" "}
            {CITIES.length} cities in Uttar Pradesh. Three things set the service
            apart, and all three are things you can check rather than take on trust.
          </p>
        </div>

        {/* Headline differentiators */}
        <div className="mb-16 grid gap-6 lg:grid-cols-3">
          {differentiators.map((item) => (
            <Card
              key={item.title}
              className="border-primary/20 transition-shadow duration-300 hover:shadow-lg"
            >
              <CardContent className="p-6">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Operational detail */}
        <div>
          <h3 className="mb-8 text-center text-2xl font-bold text-foreground">
            What that looks like in practice
          </h3>
          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {operations.map((item) => (
              <div key={item.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </span>
                <div>
                  <h4 className="mb-1 font-semibold text-foreground">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
