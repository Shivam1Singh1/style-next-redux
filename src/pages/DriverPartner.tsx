import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { CityCombobox } from "@/components/CityCombobox";
import { CarTypeSelect } from "@/components/booking/CarTypeSelect";
import { PhoneInput } from "@/components/booking/PhoneInput";
import { SUPPORT_PHONE, SUPPORT_PHONE_DISPLAY } from "@/lib/booking";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  city: z.string().min(1, "Choose your base city"),
  carType: z.string().min(1, "Choose your vehicle class"),
  vehicleModel: z.string().trim().min(2, "Enter the make and model"),
  registration: z
    .string()
    .trim()
    .regex(
      /^[A-Za-z]{2}\s?\d{1,2}\s?[A-Za-z]{0,3}\s?\d{1,4}$/,
      "Enter a registration like UP 32 AB 1234",
    ),
  experience: z
    .string()
    .trim()
    .regex(/^\d{1,2}$/, "Enter years of experience as a number"),
});

type Values = z.infer<typeof schema>;

const benefits = [
  {
    title: "We fill your empty return legs",
    detail:
      "The reason one-way fares work is that we pair trips in both directions. That pairing is what keeps your car earning on the way home instead of running empty.",
  },
  {
    title: "Weekly payouts, flat commission",
    detail:
      "Paid directly to your bank account every week. Our commission is a flat published rate — it does not change with demand or route.",
  },
  {
    title: "A dispatcher on call, 24/7",
    detail:
      "If a passenger is late, a road is shut, or the car has a problem mid-trip, you call one number and a person picks up.",
  },
  {
    title: "You keep your own schedule",
    detail:
      "Mark yourself unavailable whenever you need to. There is no minimum trip quota and no penalty for turning down a booking.",
  },
];

const requirements = [
  "A commercial (yellow-plate) registration and a valid all-India tourist permit",
  "Current commercial insurance, fitness certificate and PUC",
  "A driver with a commercial licence and at least 2 years of intercity experience",
  "Police verification — we will arrange this if you don't have it",
  "A vehicle no more than 8 years old, air-conditioned and in sound condition",
];

export const DriverPartner = () => {
  const [applied, setApplied] = useState(false);

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      phone: "",
      city: "",
      carType: "sedan",
      vehicleModel: "",
      registration: "",
      experience: "",
    },
  });

  const onSubmit = (v: Values) => {
    setApplied(true);
    toast.success("Application received", {
      description: `Thanks ${v.name.split(" ")[0]} — our partner team will call you within two working days.`,
    });
    form.reset();
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Intro */}
        <section className="bg-primary py-12 text-primary-foreground lg:py-16">
          <div className="container mx-auto px-4 sm:px-6">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="mb-6 -ml-2 text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
            >
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                Back to home
              </Link>
            </Button>
            <h1 className="mb-4 max-w-2xl text-3xl font-bold lg:text-5xl">
              Attach your car to YatriCabs
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
              We are short of vehicles on the Lucknow, Ayodhya and Varanasi
              corridors. If you own a commercial car and want it booked more of the
              time — including the return trips that usually run empty — this is
              what partnering looks like.
            </p>
          </div>
        </section>

        {/* Benefits + requirements */}
        <section className="bg-background py-14 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
              <div>
                <h2 className="mb-6 text-2xl font-bold text-foreground">
                  What you get
                </h2>
                <ul className="space-y-5">
                  {benefits.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="mb-6 text-2xl font-bold text-foreground">
                  What we need from you
                </h2>
                <Card>
                  <CardContent className="p-6">
                    <ul className="space-y-3">
                      {requirements.map((req) => (
                        <li
                          key={req}
                          className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
                      Missing one of these? Apply anyway and tell us on the call —
                      several are things we can help you sort out.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Application form */}
        <section className="bg-accent/20 py-14 lg:py-16">
          <div className="container mx-auto max-w-2xl px-4 sm:px-6">
            <div className="mb-8 text-center">
              <h2 className="mb-3 text-2xl font-bold text-foreground lg:text-3xl">
                Apply to partner with us
              </h2>
              <p className="text-muted-foreground">
                Six fields. Our partner team calls you within two working days —
                no documents needed at this stage.
              </p>
            </div>

            <Card>
              <CardContent className="p-6">
                {applied ? (
                  <div className="py-6 text-center">
                    <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                      <CheckCircle2
                        className="h-7 w-7 text-primary"
                        aria-hidden="true"
                      />
                    </span>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      Application received
                    </h3>
                    <p className="mx-auto mb-6 max-w-md text-sm text-muted-foreground">
                      Our partner team will call you within two working days to walk
                      through the paperwork and get your car on the platform.
                    </p>
                    <div className="flex flex-col justify-center gap-3 sm:flex-row">
                      <Button variant="outline" asChild>
                        <a href={`tel:${SUPPORT_PHONE}`}>
                          Call us on {SUPPORT_PHONE_DISPLAY}
                        </a>
                      </Button>
                      <Button variant="ghost" onClick={() => setApplied(false)}>
                        Submit another vehicle
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-4"
                      noValidate
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Your name</FormLabel>
                              <FormControl>
                                <Input
                                  className="h-12"
                                  placeholder="Full name"
                                  autoComplete="name"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Mobile number</FormLabel>
                              <FormControl>
                                <PhoneInput
                                  className="h-12"
                                  value={field.value}
                                  onChange={field.onChange}
                                  onBlur={field.onBlur}
                                  name={field.name}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Base city</FormLabel>
                            <FormControl>
                              <CityCombobox
                                value={field.value}
                                onChange={field.onChange}
                                placeholder="Where is your car based?"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="carType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Vehicle class</FormLabel>
                              <FormControl>
                                <CarTypeSelect
                                  value={field.value}
                                  onChange={field.onChange}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="vehicleModel"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Make and model</FormLabel>
                              <FormControl>
                                <Input
                                  className="h-12"
                                  placeholder="e.g. Maruti Dzire"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="registration"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Registration number</FormLabel>
                              <FormControl>
                                <Input
                                  className="h-12 uppercase"
                                  placeholder="UP 32 AB 1234"
                                  {...field}
                                />
                              </FormControl>
                              <FormDescription className="text-xs">
                                Commercial (yellow-plate) registration.
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="experience"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Years driving intercity</FormLabel>
                              <FormControl>
                                <Input
                                  className="h-12"
                                  inputMode="numeric"
                                  maxLength={2}
                                  placeholder="e.g. 5"
                                  {...field}
                                  onChange={(e) =>
                                    field.onChange(
                                      e.target.value.replace(/\D/g, "").slice(0, 2),
                                    )
                                  }
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="h-12 w-full bg-primary text-base font-semibold hover:bg-primary-hover"
                      >
                        Submit application
                      </Button>

                      <p className="text-center text-xs text-muted-foreground">
                        We use these details only to call you back about partnering.
                        No documents are needed yet.
                      </p>
                    </form>
                  </Form>
                )}
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DriverPartner;
