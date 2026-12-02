/**
 * Booking domain model: operational cities, fleet, and the fare engine.
 *
 * Every rate here is a published tariff, so it lives in one place rather than
 * being scattered through the marketing copy. The fare engine returns an
 * itemised breakdown — including the charges that are deliberately *excluded*
 * from the estimate — so the UI can show what "no hidden charges" actually means.
 */

/* -------------------------------------------------------------------------- */
/* Cities                                                                      */
/* -------------------------------------------------------------------------- */

export type CityId =
  | "lucknow"
  | "ayodhya"
  | "gorakhpur"
  | "varanasi"
  | "prayagraj"
  | "kanpur";

export interface City {
  id: CityId;
  name: string;
  state: string;
  /** Shown in the airport tab. */
  airport: string;
  airportCode: string;
  /** Extra search terms so "Allahabad" finds Prayagraj. */
  aliases?: string[];
}

export const CITIES: City[] = [
  {
    id: "lucknow",
    name: "Lucknow",
    state: "Uttar Pradesh",
    airport: "Chaudhary Charan Singh International Airport",
    airportCode: "LKO",
  },
  {
    id: "ayodhya",
    name: "Ayodhya",
    state: "Uttar Pradesh",
    airport: "Maharishi Valmiki International Airport",
    airportCode: "AYJ",
    aliases: ["Faizabad"],
  },
  {
    id: "gorakhpur",
    name: "Gorakhpur",
    state: "Uttar Pradesh",
    airport: "Gorakhpur Airport",
    airportCode: "GOP",
  },
  {
    id: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    airport: "Lal Bahadur Shastri International Airport",
    airportCode: "VNS",
    aliases: ["Banaras", "Kashi"],
  },
  {
    id: "prayagraj",
    name: "Prayagraj",
    state: "Uttar Pradesh",
    airport: "Prayagraj Airport",
    airportCode: "IXD",
    aliases: ["Allahabad"],
  },
  {
    id: "kanpur",
    name: "Kanpur",
    state: "Uttar Pradesh",
    airport: "Kanpur Airport (Chakeri)",
    airportCode: "KNU",
  },
];

export const getCity = (id: string): City | undefined =>
  CITIES.find((c) => c.id === id);

export const cityName = (id: string): string => getCity(id)?.name ?? id;

/* -------------------------------------------------------------------------- */
/* Road distances                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Approximate road distances in km, keyed by the two city ids sorted
 * alphabetically and joined with a pipe. Used for fare *estimates* only — the
 * invoice is raised on GPS-measured distance.
 */
const ROAD_DISTANCES: Record<string, number> = {
  "ayodhya|gorakhpur": 150,
  "ayodhya|kanpur": 220,
  "ayodhya|lucknow": 135,
  "ayodhya|prayagraj": 165,
  "ayodhya|varanasi": 210,
  "gorakhpur|kanpur": 355,
  "gorakhpur|lucknow": 270,
  "gorakhpur|prayagraj": 320,
  "gorakhpur|varanasi": 205,
  "kanpur|lucknow": 85,
  "kanpur|prayagraj": 200,
  "kanpur|varanasi": 330,
  "lucknow|prayagraj": 200,
  "lucknow|varanasi": 300,
  "prayagraj|varanasi": 125,
};

export const routeDistance = (from: string, to: string): number | null => {
  if (!from || !to || from === to) return null;
  return ROAD_DISTANCES[[from, to].sort().join("|")] ?? null;
};

/** Every servable city pair, for the "popular routes" strip. */
export const POPULAR_ROUTES = (
  [
    ["lucknow", "ayodhya"],
    ["lucknow", "varanasi"],
    ["varanasi", "prayagraj"],
    ["gorakhpur", "varanasi"],
    ["lucknow", "kanpur"],
    ["ayodhya", "gorakhpur"],
  ] as const
).map(([from, to]) => ({
  from,
  to,
  km: routeDistance(from, to) as number,
}));

/* -------------------------------------------------------------------------- */
/* Fleet                                                                       */
/* -------------------------------------------------------------------------- */

export type CarTypeId = "hatchback" | "sedan" | "suv" | "tempo";

export interface CarType {
  id: CarTypeId;
  name: string;
  models: string;
  seats: number;
  seatLabel: string;
  luggage: string;
  idealFor: string;
  /** Outstation per-km tariff in rupees. */
  perKm: number;
  /** Minimum chargeable km on an outstation trip. */
  minKm: number;
  /** Per-night driver allowance on round trips, in rupees. */
  driverAllowance: number;
}

export const CAR_TYPES: CarType[] = [
  {
    id: "hatchback",
    name: "AC Hatchback",
    models: "Wagon R, Celerio, Micra",
    seats: 4,
    seatLabel: "4 passengers",
    luggage: "2 bags",
    idealFor: "Budget trips over short distances",
    perKm: 10,
    minKm: 130,
    driverAllowance: 300,
  },
  {
    id: "sedan",
    name: "AC Sedan",
    models: "Dzire, Amaze, Etios",
    seats: 4,
    seatLabel: "4 passengers",
    luggage: "3 bags",
    idealFor: "Comfortable trips with small families",
    perKm: 11,
    minKm: 130,
    driverAllowance: 300,
  },
  {
    id: "suv",
    name: "AC SUV",
    models: "Ertiga, Marazzo, Xylo",
    seats: 6,
    seatLabel: "6–7 passengers",
    luggage: "4 bags",
    idealFor: "Premium trips with large families",
    perKm: 13,
    minKm: 150,
    driverAllowance: 400,
  },
  {
    id: "tempo",
    name: "AC Tempo Traveller",
    models: "Force Traveller 12–25 seater",
    seats: 12,
    seatLabel: "12–25 passengers",
    luggage: "12 bags",
    idealFor: "Group tours and pilgrimages",
    perKm: 22,
    minKm: 200,
    driverAllowance: 600,
  },
];

export const getCarType = (id: string): CarType =>
  CAR_TYPES.find((c) => c.id === id) ?? CAR_TYPES[1];

/* -------------------------------------------------------------------------- */
/* Local and airport tariffs                                                   */
/* -------------------------------------------------------------------------- */

export interface LocalPackage {
  id: string;
  label: string;
  hours: number;
  km: number;
}

export const LOCAL_PACKAGES: LocalPackage[] = [
  { id: "4h40", label: "4 hours / 40 km", hours: 4, km: 40 },
  { id: "8h80", label: "8 hours / 80 km", hours: 8, km: 80 },
  { id: "12h120", label: "12 hours / 120 km", hours: 12, km: 120 },
];

/** Package price (₹) by car type, then package id. */
const LOCAL_PRICES: Record<CarTypeId, Record<string, number>> = {
  hatchback: { "4h40": 1100, "8h80": 1900, "12h120": 2600 },
  sedan: { "4h40": 1250, "8h80": 2100, "12h120": 2900 },
  suv: { "4h40": 1600, "8h80": 2700, "12h120": 3600 },
  tempo: { "4h40": 2800, "8h80": 4500, "12h120": 6000 },
};

/** Charges once the package allowance is used up. */
const LOCAL_EXTRAS: Record<CarTypeId, { perKm: number; perHour: number }> = {
  hatchback: { perKm: 11, perHour: 120 },
  sedan: { perKm: 12, perHour: 130 },
  suv: { perKm: 15, perHour: 160 },
  tempo: { perKm: 24, perHour: 250 },
};

/** One-way airport transfer fare (₹) by city, then car type. */
const AIRPORT_PRICES: Record<CityId, Record<CarTypeId, number>> = {
  lucknow: { hatchback: 650, sedan: 750, suv: 1100, tempo: 1900 },
  ayodhya: { hatchback: 700, sedan: 800, suv: 1150, tempo: 2000 },
  gorakhpur: { hatchback: 700, sedan: 800, suv: 1150, tempo: 2000 },
  varanasi: { hatchback: 700, sedan: 800, suv: 1150, tempo: 2000 },
  prayagraj: { hatchback: 750, sedan: 850, suv: 1200, tempo: 2100 },
  kanpur: { hatchback: 700, sedan: 800, suv: 1150, tempo: 2000 },
};

/* -------------------------------------------------------------------------- */
/* Fare engine                                                                 */
/* -------------------------------------------------------------------------- */

export const GST_RATE = 0.05;

export interface FareLine {
  label: string;
  detail?: string;
  amount: number;
}

export interface FareEstimate {
  lines: FareLine[];
  subtotal: number;
  gst: number;
  total: number;
  /** Chargeable distance used for the estimate, when distance-based. */
  chargeableKm?: number;
  /** True when the minimum-km floor was applied instead of actual distance. */
  minKmApplied?: boolean;
  /** Charges payable directly and not included above. */
  excluded: string[];
}

const EXCLUSIONS_OUTSTATION = [
  "Toll, parking and inter-state permit charges — payable as per actuals",
  "State entry tax where applicable",
  "Night driving allowance of ₹250 for pickups between 11 PM and 5 AM",
];

const EXCLUSIONS_LOCAL = [
  "Toll and parking charges — payable as per actuals",
  "Usage beyond the package allowance, charged at the extra-km and extra-hour rates shown",
];

const EXCLUSIONS_AIRPORT = [
  "Airport parking and entry fee — payable as per actuals",
  "Waiting beyond 45 minutes after landing, at ₹150 per hour",
];

/** Whole days between two ISO dates, inclusive of both. Minimum 1. */
export const tripDays = (pickupDate: string, returnDate: string): number => {
  if (!pickupDate || !returnDate) return 1;
  const start = new Date(`${pickupDate}T00:00:00`);
  const end = new Date(`${returnDate}T00:00:00`);
  const diff = Math.round((end.getTime() - start.getTime()) / 86_400_000);
  return Math.max(1, diff + 1);
};

export function estimateOutstation(params: {
  from: string;
  to: string;
  carType: string;
  tripType: "oneway" | "roundtrip";
  pickupDate?: string;
  returnDate?: string;
}): FareEstimate | null {
  const distance = routeDistance(params.from, params.to);
  if (distance === null) return null;

  const car = getCarType(params.carType);
  const isRound = params.tripType === "roundtrip";
  const travelledKm = isRound ? distance * 2 : distance;

  const days =
    isRound && params.pickupDate && params.returnDate
      ? tripDays(params.pickupDate, params.returnDate)
      : 1;

  // Round trips carry a per-day minimum; one-way trips a single floor.
  const floor = isRound ? car.minKm * days : car.minKm;
  const chargeableKm = Math.max(travelledKm, floor);
  const minKmApplied = chargeableKm > travelledKm;

  const lines: FareLine[] = [
    {
      label: `${car.name} fare`,
      detail: `${chargeableKm} km × ₹${car.perKm}/km`,
      amount: chargeableKm * car.perKm,
    },
  ];

  if (isRound) {
    const nights = days - 1;
    if (nights > 0) {
      lines.push({
        label: "Driver allowance",
        detail: `${nights} night${nights > 1 ? "s" : ""} × ₹${car.driverAllowance}`,
        amount: nights * car.driverAllowance,
      });
    }
  }

  return finalise(lines, EXCLUSIONS_OUTSTATION, {
    chargeableKm,
    minKmApplied,
  });
}

export function estimateLocal(params: {
  city: string;
  carType: string;
  packageId: string;
}): FareEstimate | null {
  const city = getCity(params.city);
  if (!city) return null;

  const car = getCarType(params.carType);
  const pkg = LOCAL_PACKAGES.find((p) => p.id === params.packageId);
  if (!pkg) return null;

  const price = LOCAL_PRICES[car.id][pkg.id];
  const extras = LOCAL_EXTRAS[car.id];

  return finalise(
    [
      {
        label: `${car.name} — ${pkg.label}`,
        detail: `${city.name} local package`,
        amount: price,
      },
    ],
    [
      ...EXCLUSIONS_LOCAL,
      `Extra km ₹${extras.perKm}/km · extra hour ₹${extras.perHour}/hr`,
    ],
  );
}

export function estimateAirport(params: {
  city: string;
  carType: string;
  direction: "pickup" | "drop";
}): FareEstimate | null {
  const city = getCity(params.city);
  if (!city) return null;

  const car = getCarType(params.carType);
  const price = AIRPORT_PRICES[city.id][car.id];

  return finalise(
    [
      {
        label: `${car.name} airport transfer`,
        detail:
          params.direction === "pickup"
            ? `${city.airport} (${city.airportCode}) → ${city.name} city`
            : `${city.name} city → ${city.airport} (${city.airportCode})`,
        amount: price,
      },
    ],
    EXCLUSIONS_AIRPORT,
  );
}

function finalise(
  lines: FareLine[],
  excluded: string[],
  extra: Partial<FareEstimate> = {},
): FareEstimate {
  const subtotal = lines.reduce((sum, l) => sum + l.amount, 0);
  const gst = Math.round(subtotal * GST_RATE);
  return { lines, subtotal, gst, total: subtotal + gst, excluded, ...extra };
}

/* -------------------------------------------------------------------------- */
/* Formatting + date helpers                                                   */
/* -------------------------------------------------------------------------- */

export const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString("en-IN")}`;

/** Today as `YYYY-MM-DD` in the user's local timezone. */
export const todayISO = (): string => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
};

/** Default pickup time: the next whole or half hour at least 2 hours out. */
export const defaultPickupTime = (): string => {
  const t = new Date();
  t.setHours(t.getHours() + 2);
  t.setMinutes(t.getMinutes() > 30 ? 60 : 30, 0, 0);
  return `${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
};

export const MIN_LEAD_TIME_HOURS = 2;

/** True when `date` + `time` is at least the minimum lead time from now. */
export const hasEnoughLeadTime = (date: string, time: string): boolean => {
  if (!date || !time) return true;
  const when = new Date(`${date}T${time}`);
  if (Number.isNaN(when.getTime())) return true;
  return when.getTime() - Date.now() >= MIN_LEAD_TIME_HOURS * 3_600_000;
};

/** A human-readable booking reference. */
export const bookingReference = (): string => {
  const n = Math.floor(Math.random() * 90_000) + 10_000;
  return `YC${todayISO().replace(/-/g, "").slice(2)}${n}`;
};

export const SUPPORT_PHONE = "+917860663399";
export const SUPPORT_PHONE_DISPLAY = "+91 78606 63399";
export const SUPPORT_EMAIL = "support@yatricabs.com";

/* -------------------------------------------------------------------------- */
/* Tariff accessors for the published rate card                                */
/* -------------------------------------------------------------------------- */

export const localPrice = (car: CarTypeId, pkg: string): number =>
  LOCAL_PRICES[car][pkg];

export const localExtras = (car: CarTypeId): { perKm: number; perHour: number } =>
  LOCAL_EXTRAS[car];

export const airportPrice = (city: CityId, car: CarTypeId): number =>
  AIRPORT_PRICES[city][car];

/** Charges covered by the quoted fare. */
export const FARE_INCLUSIONS = [
  "Driver's fee and the driver's own food and stay",
  "Vehicle fuel for the whole journey",
  "GST at 5%, shown separately on every estimate",
  "Air conditioning throughout the trip",
  "One pickup and one drop point",
];

/** Charges billed on top of the quoted fare, with the reason why. */
export const FARE_EXTRAS = [
  {
    label: "Toll, parking and permits",
    detail:
      "Billed at actuals against receipts. These are government charges we collect and pass on, not a margin.",
  },
  {
    label: "State entry tax",
    detail: "Applies only when your route crosses a state border.",
  },
  {
    label: "Night allowance — ₹250",
    detail: "For pickups between 11 PM and 5 AM.",
  },
  {
    label: "Waiting beyond the free window",
    detail:
      "₹150 per hour. The free window is 45 minutes for airport pickups and 15 minutes otherwise.",
  },
  {
    label: "Extra stops",
    detail: "₹100 per additional pickup or drop point, agreed before the trip.",
  },
];
