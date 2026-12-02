import { Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  CITIES,
  MIN_LEAD_TIME_HOURS,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
  SUPPORT_PHONE_DISPLAY,
  getCarType,
} from "@/lib/booking";

const sedan = getCarType("sedan");

const faqs = [
  {
    q: "What is the cancellation policy?",
    a: `Cancel free of charge any time up to 2 hours before your pickup. Inside that window there is a ₹200 cancellation fee, because a driver has already been assigned and has started travelling to you. If we cancel on you — a breakdown, a driver who doesn't show — you pay nothing and we arrange a replacement or a full refund of anything already paid.`,
  },
  {
    q: "What exactly is excluded from the fare you quote?",
    a: "Toll, parking and inter-state permit charges, state entry tax on cross-border routes, a ₹250 night allowance for pickups between 11 PM and 5 AM, waiting beyond the free window at ₹150 per hour, and ₹100 per extra stop. Everything else — fuel, the driver's fee, their food and stay, and air conditioning — is inside the quoted fare. The booking form lists these against every estimate before you commit.",
  },
  {
    q: "How is the distance measured?",
    a: "From the vehicle's GPS trail, not the odometer and not a map estimate. The figure on your invoice is the distance actually driven. If you want to see the trail, ask and we will send it.",
  },
  {
    q: "Why is a one-way fare roughly half a round trip?",
    a: "A one-way trip leaves the car far from home, and someone has to pay for the empty drive back. Most operators pass that to you. We pair your trip with a booking going the other way, so the return leg is paid for by another passenger rather than by you.",
  },
  {
    q: "When do I pay, and how?",
    a: "At the end of the trip, by UPI, card, net banking or cash to the driver. Nothing is charged at booking and we do not store card details — which is also why there is nothing to refund if you cancel.",
  },
  {
    q: "How far ahead do I need to book?",
    a: `At least ${MIN_LEAD_TIME_HOURS} hours before pickup, so we can assign a driver and have them reach you. For a 5 AM departure or a group vehicle, a day's notice is safer.`,
  },
  {
    q: "What if my flight is delayed?",
    a: "Give us your flight number on an airport pickup and we track it. If you land late, the driver waits and you are not charged for the delay. The free waiting window on airport pickups is 45 minutes after landing.",
  },
  {
    q: "Is there a minimum charge on short routes?",
    a: `Yes. Each vehicle class has a minimum chargeable distance — ${sedan.minKm} km for a ${sedan.name.toLowerCase()}. On a shorter route such as Lucknow to Kanpur the fare is calculated on the minimum rather than the actual distance. The booking form says so explicitly whenever the minimum is what's being applied.`,
  },
  {
    q: "Can I add stops along the way?",
    a: "Yes — ₹100 per extra pickup or drop point, agreed before the trip starts so it never appears as a surprise. Short breaks for tea, a washroom or a temple are free; the driver plans around them.",
  },
  {
    q: "Which cities do you cover?",
    a: `${CITIES.map((c) => c.name).join(", ")} — ${CITIES.length} cities, and every intercity pair between them. If your route isn't on the list, call us: we can often arrange it, and we'll tell you straight if we can't.`,
  },
  {
    q: "Are the drivers verified?",
    a: "Every driver holds a commercial licence and has passed police verification, and every car is commercially insured with a valid permit and fitness certificate. You get the driver's name, number and vehicle registration before pickup.",
  },
  {
    q: "Can I book for someone else?",
    a: "Yes. Book with your own number so we can reach you, and tell us the passenger's name and number when we call to confirm. We will share the driver details with both of you.",
  },
];

export const FaqSection = () => {
  return (
    <section id="faq" className="scroll-mt-16 bg-accent/20 py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground lg:text-4xl">
            Questions people actually ask
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Cancellation, charges, and how the billing works — answered here rather
            than buried in terms you&apos;d have to go looking for.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.q} value={`faq-${index}`}>
                <AccordionTrigger className="text-left font-medium">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-10 rounded-lg border border-border bg-card p-6 text-center">
            <h3 className="mb-2 font-semibold text-foreground">
              Still not sure about something?
            </h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Our support line is staffed around the clock. Ask us anything before
              you book — including whether a train would suit you better.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild>
                <a href={`tel:${SUPPORT_PHONE}`}>
                  <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                  {SUPPORT_PHONE_DISPLAY}
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
