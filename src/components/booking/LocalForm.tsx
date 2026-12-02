import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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
  LOCAL_PACKAGES,
  MIN_LEAD_TIME_HOURS,
  cityName,
  defaultPickupTime,
  estimateLocal,
  getCarType,
  hasEnoughLeadTime,
  todayISO,
} from "@/lib/booking";

const schema = z
  .object({
    city: z.string().min(1, "Choose your city"),
    packageId: z.string().min(1, "Choose a package"),
    carType: z.string().min(1, "Choose a car type"),
    pickupAddress: z
      .string()
      .trim()
      .min(8, "Add a locality and landmark so the driver can find you"),
    pickupDate: z.string().min(1, "Choose a pickup date"),
    pickupTime: z.string().min(1, "Choose a pickup time"),
  })
  .superRefine((v, ctx) => {
    if (v.pickupDate && v.pickupDate < todayISO()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["pickupDate"],
        message: "Pickup date can't be in the past",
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

type LocalValues = z.infer<typeof schema>;

export const LocalForm = ({ onQuote }: BookingFormProps) => {
  const form = useForm<LocalValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      city: "",
      packageId: "8h80",
      carType: "sedan",
      pickupAddress: "",
      pickupDate: todayISO(),
      pickupTime: defaultPickupTime(),
    },
  });

  const values = form.watch();

  const estimate = useMemo(
    () =>
      estimateLocal({
        city: values.city,
        carType: values.carType,
        packageId: values.packageId,
      }),
    [values.city, values.carType, values.packageId],
  );

  const onSubmit = (v: LocalValues) => {
    const pkg = LOCAL_PACKAGES.find((p) => p.id === v.packageId);
    onQuote({
      service: "Local hourly rental",
      rows: [
        { label: "City", value: cityName(v.city) },
        { label: "Package", value: pkg?.label ?? v.packageId },
        { label: "Car", value: getCarType(v.carType).name },
        { label: "Pickup", value: v.pickupAddress },
        { label: "When", value: `${v.pickupDate} at ${v.pickupTime}` },
      ],
      estimate,
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3" noValidate>
        <FormField
          control={form.control}
          name="packageId"
          render={({ field }) => (
            <FormItem className="space-y-0">
              <FormLabel className="sr-only">Package</FormLabel>
              <FormControl>
                <RadioGroup
                  value={field.value}
                  onValueChange={field.onChange}
                  className="grid grid-cols-3 gap-2"
                >
                  {LOCAL_PACKAGES.map((pkg) => (
                    <div key={pkg.id}>
                      <RadioGroupItem
                        value={pkg.id}
                        id={`pkg-${pkg.id}`}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={`pkg-${pkg.id}`}
                        className="flex h-9 cursor-pointer items-center justify-center rounded-md border border-input bg-card px-1 text-center text-xs font-medium text-foreground transition-colors hover:bg-accent peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground"
                      >
                        {pkg.hours} hr / {pkg.km} km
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
                <FormLabel className="text-xs">City</FormLabel>
                <FormControl>
                  <CityCombobox
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select city"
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
          name="pickupAddress"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel className="text-xs">Pickup address</FormLabel>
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

        <div className="grid gap-2 sm:grid-cols-2">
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
        </div>

        <FareSummary
          estimate={estimate}
          emptyHint="Choose a city to see the package price and the extra-km rates."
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
