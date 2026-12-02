import {
  MIN_LEAD_TIME_HOURS,
  SUPPORT_EMAIL,
  SUPPORT_PHONE_DISPLAY,
} from "@/lib/booking";

interface Section {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalContent {
  title: string;
  intro: string;
  sections: Section[];
}

export const TERMS: LegalContent = {
  title: "Terms of service",
  intro:
    "These terms govern your use of the YatriCabs website and app, and any booking you make through them.",
  sections: [
    {
      heading: "1. What we provide",
      paragraphs: [
        "YatriCabs arranges chauffeur-driven road transport between and within the cities listed on our site. We are a transport aggregator: vehicles may be owned and operated by partner drivers who have attached their vehicles to our platform.",
        "A booking request submitted through the site is a request, not a confirmed contract. The booking becomes confirmed only when we call you back and confirm the driver and vehicle.",
      ],
    },
    {
      heading: "2. Fares and what they include",
      paragraphs: [
        "Fares shown before travel are estimates based on published per-kilometre rates and approximate road distances. The final invoice is calculated on the distance actually travelled, as recorded by the vehicle's GPS trail.",
        "The following are charged in addition to the quoted fare and are payable at actuals:",
      ],
      bullets: [
        "Toll, parking and inter-state permit charges",
        "State entry tax, where the route crosses a state border",
        "A night allowance of ₹250 for pickups between 11:00 PM and 5:00 AM",
        "Waiting beyond the free window, at ₹150 per hour",
        "₹100 per additional pickup or drop point",
        "GST at the applicable rate, shown separately",
      ],
    },
    {
      heading: "3. Minimum chargeable distance",
      paragraphs: [
        "Each vehicle class carries a minimum chargeable distance, published on our rate card. Where the actual distance of your trip is below that minimum, the fare is calculated on the minimum. The booking form states this explicitly whenever it applies to your route.",
      ],
    },
    {
      heading: "4. Your responsibilities",
      paragraphs: [
        "You agree to provide an accurate pickup address and a reachable mobile number, to be ready at the agreed pickup time, and not to ask the driver to exceed legal speed limits or carry prohibited goods.",
        "Smoking and consumption of alcohol in the vehicle are not permitted. You are responsible for any damage to the vehicle caused by you or your co-passengers.",
      ],
    },
    {
      heading: "5. Cancellation",
      paragraphs: [
        `You may cancel free of charge up to ${MIN_LEAD_TIME_HOURS} hours before the scheduled pickup. Cancellations inside that window attract a fee of ₹200. Full details are in our cancellation and refund policy.`,
      ],
    },
    {
      heading: "6. Liability",
      paragraphs: [
        "All vehicles on the platform carry commercial insurance and valid permits. Our liability in connection with a trip is limited to the fare paid for that trip, except where a greater liability cannot be excluded under applicable law.",
        "We are not liable for delays caused by traffic, weather, road closures, protests or other events outside our control, though we will keep you informed and will not charge you for waiting caused by such delays.",
      ],
    },
    {
      heading: "7. Promotional codes",
      paragraphs: [
        "Promotional codes, including WELCOMEYATRI, apply to the base fare only and not to tolls, taxes, state entry charges or allowances. One code may be used per booking, by first-time customers only, and codes may be withdrawn at any time.",
      ],
    },
    {
      heading: "8. Changes and contact",
      paragraphs: [
        `We may update these terms. The version on this page at the time you book is the version that applies to that booking. Questions go to ${SUPPORT_EMAIL} or ${SUPPORT_PHONE_DISPLAY}.`,
      ],
    },
  ],
};

export const PRIVACY: LegalContent = {
  title: "Privacy policy",
  intro:
    "What we collect when you book a cab, why we collect it, and what we do not do with it.",
  sections: [
    {
      heading: "1. What we collect",
      paragraphs: ["When you request a cab we collect:"],
      bullets: [
        "Your name and mobile number, so we can confirm the booking and the driver can reach you",
        "Pickup and drop locations, so the trip can be planned and priced",
        "Travel dates and times",
        "A flight number, if you choose to give one for an airport transfer",
        "GPS location of the vehicle during your trip, which is the basis of the distance on your invoice",
      ],
    },
    {
      heading: "2. What we do not collect",
      paragraphs: [
        "We do not take card details at booking and we do not store payment card numbers. Payment is settled at the end of the trip, directly, by whichever method you choose.",
        "We do not track your personal device's location. The GPS trail we keep belongs to the vehicle, for the duration of the trip only.",
      ],
    },
    {
      heading: "3. How we use it",
      paragraphs: [
        "Booking details are used to arrange and complete your trip, to raise an accurate invoice, and to contact you about that trip. We share your name, number and pickup address with the assigned driver, and nothing more.",
        "We keep trip records as required for tax and regulatory purposes. We will provide you with the GPS distance log for any of your trips on request.",
      ],
    },
    {
      heading: "4. Marketing",
      paragraphs: [
        "We send booking-related messages — confirmations, driver details, invoices — because you need them. Promotional messages are sent only if you ask for them, and every one carries a way to stop them.",
        "We do not sell or rent your personal information to third parties.",
      ],
    },
    {
      heading: "5. Your choices",
      paragraphs: [
        `You can ask us for a copy of the data we hold about you, ask us to correct it, or ask us to delete it where we are not required to keep it. Write to ${SUPPORT_EMAIL} and we will respond within 30 days.`,
      ],
    },
  ],
};

export const REFUNDS: LegalContent = {
  title: "Cancellation and refunds",
  intro:
    "When you can cancel for free, what it costs if you cancel late, and what happens if we are the ones who cancel.",
  sections: [
    {
      heading: "If you cancel",
      paragraphs: [
        `Cancelling more than ${MIN_LEAD_TIME_HOURS} hours before your scheduled pickup costs nothing. Because we take no payment at the time of booking, there is normally nothing to refund — the booking simply closes.`,
        "Cancelling within 2 hours of pickup attracts a ₹200 fee. By that point a driver has been assigned and has usually begun travelling to your pickup point, and that fee goes to them rather than to us.",
        "A no-show — nobody at the pickup point 30 minutes after the agreed time, with no contact — is treated as a late cancellation.",
      ],
    },
    {
      heading: "If we cancel",
      paragraphs: [
        "If we cancel your booking for any reason — a breakdown, a driver who cannot make it, a road closure — you pay nothing. We will either arrange a replacement vehicle at the same fare or, if you prefer, close the booking and refund in full anything already paid.",
      ],
    },
    {
      heading: "Changes instead of cancellation",
      paragraphs: [
        "Changing the pickup time, date or vehicle class is free, subject to availability, as long as you tell us more than 2 hours before pickup. A change of route is re-priced on the published tariff for the new route.",
      ],
    },
    {
      heading: "Billing disputes",
      paragraphs: [
        `If you think an invoice is wrong, tell us within 7 days and ask for the GPS distance log for the trip. We will send it. Where the log does not support the invoice, we correct the invoice and refund the difference within 7 working days to the method you paid by.`,
      ],
    },
    {
      heading: "How to cancel",
      paragraphs: [
        `Call ${SUPPORT_PHONE_DISPLAY} at any hour, or email ${SUPPORT_EMAIL} with your booking reference. Cancellations take effect when we acknowledge them, so please call rather than email if you are close to the 2-hour mark.`,
      ],
    },
  ],
};
