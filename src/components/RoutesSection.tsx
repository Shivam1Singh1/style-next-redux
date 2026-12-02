import { Plane } from "lucide-react";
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
import {
  CAR_TYPES,
  CITIES,
  formatINR,
  getCarType,
  routeDistance,
} from "@/lib/booking";

/** Every servable city pair, cheapest-first by distance. */
const routes = CITIES.flatMap((from, i) =>
  CITIES.slice(i + 1).map((to) => ({
    from,
    to,
    km: routeDistance(from.id, to.id),
  })),
)
  .filter((r): r is { from: typeof CITIES[0]; to: typeof CITIES[0]; km: number } =>
    r.km !== null,
  )
  .sort((a, b) => a.km - b.km);

const sedan = getCarType("sedan");

export const RoutesSection = () => {
  return (
    <section id="routes" className="scroll-mt-16 bg-background py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground lg:text-4xl">
            Where we operate
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            {CITIES.length} cities and {routes.length} intercity routes across
            Uttar Pradesh. We would rather list exactly where we run than claim a
            number we can&apos;t serve.
          </p>
        </div>

        {/* Cities */}
        <div className="mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CITIES.map((city) => (
            <Card key={city.id}>
              <CardContent className="p-5">
                <h3 className="font-semibold text-foreground">{city.name}</h3>
                <p className="mb-3 text-xs text-muted-foreground">{city.state}</p>
                <p className="flex items-start gap-2 text-xs text-muted-foreground">
                  <Plane className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {city.airport}{" "}
                    <span className="font-medium text-foreground">
                      ({city.airportCode})
                    </span>
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Route distances and indicative one-way fares */}
        <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
          <Table className="min-w-[560px]">
            <TableCaption className="px-4 pb-4 text-left">
              Approximate road distances with an indicative one-way {sedan.name}{" "}
              fare at ₹{sedan.perKm}/km, before GST, tolls and taxes. Your invoice
              uses the GPS-measured distance.
            </TableCaption>
            <TableHeader>
              <TableRow className="bg-primary hover:bg-primary">
                <TableHead className="text-primary-foreground">Route</TableHead>
                <TableHead className="text-right text-primary-foreground">
                  Distance
                </TableHead>
                <TableHead className="text-right text-primary-foreground">
                  One-way sedan
                </TableHead>
                <TableHead className="text-right text-primary-foreground">
                  Approx. drive
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {routes.map((route) => {
                const chargeable = Math.max(route.km, sedan.minKm);
                // Highway average of roughly 50 km/h, rounded to the half hour.
                const hours = Math.round((route.km / 50) * 2) / 2;
                return (
                  <TableRow key={`${route.from.id}-${route.to.id}`}>
                    <TableCell className="font-medium text-foreground">
                      {route.from.name} → {route.to.name}
                    </TableCell>
                    <TableCell className="text-right tabular-nums text-muted-foreground">
                      {route.km} km
                    </TableCell>
                    <TableCell className="text-right font-semibold tabular-nums text-primary">
                      {formatINR(chargeable * sedan.perKm)}
                      {chargeable > route.km && (
                        <span className="block text-xs font-normal text-muted-foreground">
                          min {sedan.minKm} km applies
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right tabular-nums text-muted-foreground">
                      {hours} hr
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Need a route or a city that isn&apos;t listed? Call us — we can often
          arrange it, and we will say so plainly if we can&apos;t. All{" "}
          {CAR_TYPES.length} vehicle classes are available on every route above.
        </p>
      </div>
    </section>
  );
};
