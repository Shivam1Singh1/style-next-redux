import { Check, Info, Plus, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  CAR_TYPES,
  CITIES,
  FARE_EXTRAS,
  FARE_INCLUSIONS,
  LOCAL_PACKAGES,
  airportPrice,
  formatINR,
  localExtras,
  localPrice,
} from "@/lib/booking";

export const PricingSection = () => {
  return (
    <section id="fares" className="scroll-mt-16 bg-accent/30 py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground lg:text-4xl">
            Published tariff
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            The same rates apply in every city we operate in. Nothing here changes
            with demand, time of day, or how many times you&apos;ve checked the page.
          </p>
        </div>

        <Tabs defaultValue="outstation" className="mb-14">
          <TabsList className="mx-auto mb-6 grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="outstation">Outstation</TabsTrigger>
            <TabsTrigger value="local">Local</TabsTrigger>
            <TabsTrigger value="airport">Airport</TabsTrigger>
          </TabsList>

          {/* ---------------- Outstation ---------------- */}
          <TabsContent value="outstation">
            {/* Desktop: a real table. Mobile: cards, below. */}
            <div className="hidden overflow-hidden rounded-lg border border-border bg-card shadow-sm md:block">
              <Table>
                <TableCaption className="px-4 pb-4 text-left">
                  Per-km rates for intercity trips. A minimum chargeable distance
                  applies per car type; round trips add a per-night driver allowance.
                </TableCaption>
                <TableHeader>
                  <TableRow className="bg-primary hover:bg-primary">
                    <TableHead className="text-primary-foreground">Car type</TableHead>
                    <TableHead className="text-primary-foreground">Models</TableHead>
                    <TableHead className="text-primary-foreground">Capacity</TableHead>
                    <TableHead className="text-primary-foreground">Ideal for</TableHead>
                    <TableHead className="text-right text-primary-foreground">
                      Rate
                    </TableHead>
                    <TableHead className="text-right text-primary-foreground">
                      Min. km
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {CAR_TYPES.map((car) => (
                    <TableRow key={car.id}>
                      <TableCell className="font-medium text-foreground">
                        {car.name}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {car.models}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-muted-foreground">
                        {car.seatLabel}
                        <span className="block text-xs">{car.luggage}</span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {car.idealFor}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-right font-semibold text-primary">
                        ₹{car.perKm}/km
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-right text-muted-foreground">
                        {car.minKm} km
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="grid gap-4 md:hidden">
              {CAR_TYPES.map((car) => (
                <Card key={car.id}>
                  <CardContent className="p-4">
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-foreground">{car.name}</h3>
                        <p className="text-xs text-muted-foreground">{car.models}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="font-bold text-primary">₹{car.perKm}/km</p>
                        <p className="text-xs text-muted-foreground">
                          min {car.minKm} km
                        </p>
                      </div>
                    </div>
                    <dl className="mt-3 space-y-1 border-t border-border pt-3 text-sm">
                      <div className="flex justify-between gap-3">
                        <dt className="text-muted-foreground">Capacity</dt>
                        <dd className="text-right">
                          {car.seatLabel} · {car.luggage}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="shrink-0 text-muted-foreground">Ideal for</dt>
                        <dd className="text-right">{car.idealFor}</dd>
                      </div>
                    </dl>
                  </CardContent>
                </Card>
              ))}
              <p className="text-xs text-muted-foreground">
                Round trips add a per-night driver allowance of{" "}
                {formatINR(CAR_TYPES[1].driverAllowance)} for a sedan.
              </p>
            </div>
          </TabsContent>

          {/* ---------------- Local ---------------- */}
          <TabsContent value="local">
            <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
              <Table className="min-w-[640px]">
                <TableCaption className="px-4 pb-4 text-left">
                  Hourly packages for use within a single city. Usage past the
                  package allowance is charged at the extra rates shown.
                </TableCaption>
                <TableHeader>
                  <TableRow className="bg-primary hover:bg-primary">
                    <TableHead className="text-primary-foreground">Car type</TableHead>
                    {LOCAL_PACKAGES.map((pkg) => (
                      <TableHead
                        key={pkg.id}
                        className="text-right text-primary-foreground"
                      >
                        {pkg.label}
                      </TableHead>
                    ))}
                    <TableHead className="text-right text-primary-foreground">
                      Extra km / hr
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {CAR_TYPES.map((car) => {
                    const extras = localExtras(car.id);
                    return (
                      <TableRow key={car.id}>
                        <TableCell className="font-medium text-foreground">
                          {car.name}
                          <span className="block text-xs text-muted-foreground">
                            {car.seatLabel}
                          </span>
                        </TableCell>
                        {LOCAL_PACKAGES.map((pkg) => (
                          <TableCell
                            key={pkg.id}
                            className="text-right font-semibold tabular-nums text-primary"
                          >
                            {formatINR(localPrice(car.id, pkg.id))}
                          </TableCell>
                        ))}
                        <TableCell className="whitespace-nowrap text-right text-muted-foreground">
                          ₹{extras.perKm} / ₹{extras.perHour}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* ---------------- Airport ---------------- */}
          <TabsContent value="airport">
            <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
              <Table className="min-w-[640px]">
                <TableCaption className="px-4 pb-4 text-left">
                  Flat one-way fares between the airport and anywhere inside city
                  limits. Flight delays are absorbed at no extra cost when you give
                  us a flight number.
                </TableCaption>
                <TableHeader>
                  <TableRow className="bg-primary hover:bg-primary">
                    <TableHead className="text-primary-foreground">Airport</TableHead>
                    {CAR_TYPES.map((car) => (
                      <TableHead
                        key={car.id}
                        className="text-right text-primary-foreground"
                      >
                        {car.name.replace("AC ", "")}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {CITIES.map((city) => (
                    <TableRow key={city.id}>
                      <TableCell className="font-medium text-foreground">
                        {city.name}
                        <span className="block text-xs text-muted-foreground">
                          {city.airportCode}
                        </span>
                      </TableCell>
                      {CAR_TYPES.map((car) => (
                        <TableCell
                          key={car.id}
                          className="text-right font-semibold tabular-nums text-primary"
                        >
                          {formatINR(airportPrice(city.id, car.id))}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>

        {/* ---------------- What's included vs extra ---------------- */}
        <div>
          <div className="mb-8 text-center">
            <h3 className="mb-3 text-2xl font-bold text-foreground lg:text-3xl">
              What the fare covers — and what it doesn&apos;t
            </h3>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              &quot;No hidden charges&quot; only means something if the extra charges
              are named before you book. Here are both lists.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-primary/30">
              <CardContent className="p-6">
                <h4 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  </span>
                  Included in the quoted fare
                </h4>
                <ul className="space-y-2.5">
                  {FARE_INCLUSIONS.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <h4 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-muted">
                    <Plus className="h-4 w-4 text-foreground" aria-hidden="true" />
                  </span>
                  Billed on top, at actuals
                </h4>
                <ul className="space-y-3">
                  {FARE_EXTRAS.map((item) => (
                    <li key={item.label} className="text-sm">
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="mt-0.5 text-muted-foreground">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <p className="mt-6 flex items-start justify-center gap-2 text-center text-sm text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            Every fare estimate in the booking form lists these exclusions inline,
            so you see them before you commit.
          </p>
        </div>

        {/* ---------------- Cab vs bus vs train ---------------- */}
        <div className="mt-16">
          <div className="mb-8 text-center">
            {/* The old heading asked why you'd choose a bus or train, then argued
                the opposite. This is the comparison the copy actually makes. */}
            <h3 className="mb-3 text-2xl font-bold text-foreground lg:text-3xl">
              Why choose a cab over an AC bus or train?
            </h3>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              For a family of four on a route like Lucknow to Varanasi, a one-way
              cab lands close to four 2A train tickets — and it leaves when you
              want, from your door.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Users,
                title: "Door to door",
                detail:
                  "No auto to the station, no queue at the counter, no hauling luggage onto a platform. The cab comes to your gate.",
              },
              {
                icon: Check,
                title: "You set the schedule",
                detail:
                  "Leave at 5 AM or 11 PM. Stop for tea, a temple, or a washroom break whenever you like.",
              },
              {
                icon: Info,
                title: "Your own space",
                detail:
                  "A private cabin for your group only — which matters most when you are travelling with children or elderly parents.",
              },
            ].map((item) => (
              <Card key={item.title}>
                <CardContent className="p-6">
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <item.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  </span>
                  <h4 className="mb-2 font-semibold text-foreground">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            <Badge variant="secondary" className="mr-2">
              Worth knowing
            </Badge>
            On very long routes, a train is still cheaper for one or two people. We
            will tell you that on the phone rather than talk you into a cab.
          </p>
        </div>
      </div>
    </section>
  );
};
