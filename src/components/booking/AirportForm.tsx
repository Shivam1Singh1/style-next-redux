import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PlaneLanding, PlaneTakeoff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { CityCombobox } from "@/components/CityCombobox";
import { CarTypeSelect } from "./CarTypeSelect";
import { FareSummary } from "./FareSummary";
import type { BookingFormProps } from "./types";
import {
  MIN_LEAD_TIME_HOURS,
  cityName,
  defaultPickupTime,
  estimateAirport,
  getCarType,
  getCity,
  hasEnoughLeadTime,
  todayISO,
} from "@/lib/booking";

const schema = z
  .object({
    city: z.string().min(1, "Choose the airport city"),
    direction: z.enum(["pickup", "drop"]),
    carType: z.string().min(1, "Choose a car type"),
    address: z
      .string()
      .trim()
      .min(8, "Add a locality and landmark so the driver can find you"),
    flightNumber: z.string().trim().optional(),
    pickupDate: z.string().min(1, "Choose a date"),
    pickupTime: z.string().min(1, "Choose a time"),
  })
  .superRefine((v, ctx) => {
    if (v.pickupDate && v.pickupDate < todayISO()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["pickupDate"],
        message: "Date can't be in the past",
      });
    }
    if (!hasEnoughLeadTime(v.pickupDate, v.pickupTime)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["pickupTime"],
        message: `Book at least ${MIN_LEAD_TIME_HOURS} hours ahead`,
      });
    }
  });

type AirportValues = z.infer<typeof schema>;

export const AirportForm = ({ onQuote }: BookingFormProps) => {
  const form = useForm<AirportValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      city: "",
      direction: "pickup",
      carType: "sedan",
      address: "",
      flightNumber: "",
      pickupDate: todayISO(),
      pickupTime: defaultPickupTime(),
    },
  });

  const values = form.watch();
  const isPickup = values.direction === "pickup";
  const city = getCity(values.city);

  const estimate = useMemo(
    () =>
      estimateAirport({
        city: values.city,
        carType: values.carType,
        direction: values.direction,
      }),
    [values.city, values.carType, values.direction],
  );

  const onSubmit = (v: AirportValues) => {
    const selected = getCity(v.city);
    onQuote({
      service: v.direction === "pickup" ? "Airport pickup" : "Airport drop",
      rows: [
        {
          label: "Route",
          value:
            v.direction === "pickup"
              ? `${selected?.airportCode ?? ""} airport → ${v.address}`
              : `${v.address} → ${selected?.airportCode ?? ""} airport`,
        },
        { label: "City", value: cityName(v.city) },
        { label: "Car", value: getCarType(v.carType).name },
        { label: "When", value: `${v.pickupDate} at ${v.pickupTime}` },
        ...(v.flightNumber
          ? [{ label: "Flight", value: v.flightNumber.toUpperCase() }]
          : []),
      ],
      estimate,
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3" noValidate>
        <FormField
          control={form.control}
          name="direction"
          render={({ field }) => (
            <FormItem className="space-y-0">
              <FormLabel className="sr-only">Transfer type</FormLabel>
              <FormControl>
                <RadioGroup
                  value={field.value}
                  onValueChange={field.onChange}
                  className="grid grid-cols-2 gap-2"
                >
                  {[
                    { id: "pickup", label: "From airport", Icon: PlaneLanding },
                    { id: "drop", label: "To airport", Icon: PlaneTakeoff },
                  ].map(({ id, label, Icon }) => (
                    <div key={id}>
                      <RadioGroupItem
                        value={id}
                        id={`dir-${id}`}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={`dir-${id}`}
                        className="flex h-9 cursor-pointer items-center justify-center gap-2 rounded-md border border-input bg-card text-sm font-medium text-foreground transition-colors hover:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        {label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </FormControl>
            </FormItem>
          )}
        />

        <div className="grid gap-2 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-xs">
                  Airport{city && ` · ${city.airportCode}`}
                </FormLabel>
                <FormControl>
                  <CityCombobox
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Which airport?"
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="carType"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-xs">Car type</FormLabel>
                <FormControl>
                  <CarTypeSelect value={field.value} onChange={field.onChange} />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-xs">
                {isPickup ? "Drop address" : "Pickup address"}
              </FormLabel>
              <FormControl>
                <Input
                  className="h-10"
                  placeholder="Street, locality, nearest landmark"
                  autoComplete="street-address"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <div className="grid gap-2 sm:grid-cols-3">
          <FormField
            control={form.control}
            name="pickupDate"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-xs">Date</FormLabel>
                <FormControl>
                  <Input type="date" min={todayISO()} className="h-10" {...field} />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="pickupTime"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-xs">
                  {isPickup ? "Landing" : "Pickup"} time
                </FormLabel>
                <FormControl>
                  <Input type="time" className="h-10" {...field} />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="flightNumber"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-xs">
                  Flight{" "}
                  <span className="text-muted-foreground">(optional)</span>
                </FormLabel>
                <FormControl>
                  <Input className="h-10" placeholder="6E 2345" {...field} />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
        </div>

        <FareSummary
          estimate={estimate}
          emptyHint={
            isPickup
              ? "Choose an airport to see the flat fare. Add a flight number and we track delays free."
              : "Choose an airport to see the flat transfer fare."
          }
        />

        <Button
          type="submit"
          className="h-11 w-full bg-primary text-base font-semibold hover:bg-primary-hover"
        >
          Request this transfer
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          No payment now · Free cancellation up to 2 hours before pickup
        </p>
      </form>
    </Form>
  );
};
