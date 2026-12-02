import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeftRight } from "lucide-react";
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
  estimateOutstation,
  getCarType,
  hasEnoughLeadTime,
  routeDistance,
  todayISO,
  tripDays,
} from "@/lib/booking";

const schema = z
  .object({
    tripType: z.enum(["oneway", "roundtrip"]),
    from: z.string().min(1, "Choose your pickup city"),
    to: z.string().min(1, "Choose your drop city"),
    carType: z.string().min(1, "Choose a car type"),
    pickupDate: z.string().min(1, "Choose a pickup date"),
    pickupTime: z.string().min(1, "Choose a pickup time"),
    returnDate: z.string().optional(),
  })
  .superRefine((v, ctx) => {
    const custom = (path: keyof typeof v, message: string) =>
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: [path], message });

    if (v.from && v.to) {
      if (v.from === v.to) {
        custom("to", "Pickup and drop cities must be different");
      } else if (routeDistance(v.from, v.to) === null) {
        custom("to", "We don't serve this route yet — call us and we'll try to help");
      }
    }

    if (v.pickupDate && v.pickupDate < todayISO()) {
      custom("pickupDate", "Pickup date can't be in the past");
    }

    if (!hasEnoughLeadTime(v.pickupDate, v.pickupTime)) {
      custom("pickupTime", `Book at least ${MIN_LEAD_TIME_HOURS} hours ahead`);
    }

    if (v.tripType === "roundtrip") {
      if (!v.returnDate) {
        custom("returnDate", "Choose a return date for a round trip");
      } else if (v.returnDate < v.pickupDate) {
        custom("returnDate", "Return date must be on or after the pickup date");
      }
    }
  });

type OutstationValues = z.infer<typeof schema>;

export const OutstationForm = ({ onQuote }: BookingFormProps) => {
  const form = useForm<OutstationValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      tripType: "oneway",
      from: "",
      to: "",
      carType: "sedan",
      pickupDate: todayISO(),
      pickupTime: defaultPickupTime(),
      returnDate: "",
    },
  });

  const values = form.watch();
  const isRoundTrip = values.tripType === "roundtrip";

  // Live estimate — the user sees a price before committing to anything.
  const estimate = useMemo(
    () =>
      estimateOutstation({
        from: values.from,
        to: values.to,
        carType: values.carType,
        tripType: values.tripType,
        pickupDate: values.pickupDate,
        returnDate: values.returnDate,
      }),
    [
      values.from,
      values.to,
      values.carType,
      values.tripType,
      values.pickupDate,
      values.returnDate,
    ],
  );

  const swapCities = () => {
    const { from, to } = form.getValues();
    form.setValue("from", to, { shouldValidate: !!to });
    form.setValue("to", from, { shouldValidate: !!from });
  };

  const onSubmit = (v: OutstationValues) => {
    const days =
      v.tripType === "roundtrip" && v.returnDate
        ? tripDays(v.pickupDate, v.returnDate)
        : 1;

    onQuote({
      service: v.tripType === "oneway" ? "One-way outstation" : "Round-trip outstation",
      rows: [
        { label: "Route", value: `${cityName(v.from)} → ${cityName(v.to)}` },
        { label: "Car", value: getCarType(v.carType).name },
        { label: "Pickup", value: `${v.pickupDate} at ${v.pickupTime}` },
        ...(v.tripType === "roundtrip"
          ? [
              { label: "Return", value: v.returnDate ?? "—" },
              { label: "Duration", value: `${days} day${days > 1 ? "s" : ""}` },
            ]
          : []),
      ],
      estimate,
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3" noValidate>
        {/* Trip type as a segmented control — one compact row instead of two. */}
        <FormField
          control={form.control}
          name="tripType"
          render={({ field }) => (
            <FormItem className="space-y-0">
              <FormLabel className="sr-only">Trip type</FormLabel>
              <FormControl>
                <RadioGroup
                  value={field.value}
                  onValueChange={field.onChange}
                  className="grid grid-cols-2 gap-2"
                >
                  {[
                    { id: "oneway", label: "One way" },
                    { id: "roundtrip", label: "Round trip" },
                  ].map((option) => (
                    <div key={option.id}>
                      <RadioGroupItem
                        value={option.id}
                        id={`trip-${option.id}`}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={`trip-${option.id}`}
                        className="flex h-9 cursor-pointer items-center justify-center rounded-md border border-input bg-card text-sm font-medium text-foreground transition-colors hover:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground"
                      >
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </FormControl>
            </FormItem>
          )}
        />

        {/* From / swap / To on one row — the swap button no longer costs a row. */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
          <FormField
            control={form.control}
            name="from"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-xs">From</FormLabel>
                <FormControl>
                  <CityCombobox
                    value={field.value}
                    onChange={(v) => {
                      field.onChange(v);
                      form.trigger("to");
                    }}
                    placeholder="Pickup city"
                    exclude={values.to ? [values.to] : []}
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={swapCities}
            aria-label="Swap pickup and drop cities"
            className="h-10 w-10 shrink-0 justify-self-center"
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <FormField
            control={form.control}
            name="to"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-xs">To</FormLabel>
                <FormControl>
                  <CityCombobox
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Drop city"
                    exclude={values.from ? [values.from] : []}
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
        </div>

        {/* Date, time and car class share a single row on wider cards. */}
        <div className="grid gap-2 sm:grid-cols-3">
          <FormField
            control={form.control}
            name="pickupDate"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-xs">Pickup date</FormLabel>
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
                <FormLabel className="text-xs">Pickup time</FormLabel>
                <FormControl>
                  <Input type="time" className="h-10" {...field} />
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

        {/* Return date only exists for round trips — no dead field to puzzle over. */}
        {isRoundTrip && (
          <FormField
            control={form.control}
            name="returnDate"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-xs">Return date</FormLabel>
                <FormControl>
                  <Input
                    type="date"
                    min={values.pickupDate || todayISO()}
                    className="h-10"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
        )}

        <FareSummary
          estimate={estimate}
          emptyHint="Pick your cities to see an itemised fare estimate before you book."
        />

        <Button
          type="submit"
          className="h-11 w-full bg-primary text-base font-semibold hover:bg-primary-hover"
        >
          Request this cab
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          No payment now · Free cancellation up to 2 hours before pickup
        </p>
      </form>
    </Form>
  );
};
