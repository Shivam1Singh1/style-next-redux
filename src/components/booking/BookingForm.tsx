import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { OutstationForm } from "./OutstationForm";
import { LocalForm } from "./LocalForm";
import { AirportForm } from "./AirportForm";
import { PhoneInput } from "./PhoneInput";
import type { BookingQuote, BookingSummary } from "./types";
import {
  SUPPORT_PHONE,
  SUPPORT_PHONE_DISPLAY,
  bookingReference,
  formatINR,
} from "@/lib/booking";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
});

type ContactValues = z.infer<typeof contactSchema>;

/**
 * Booking is two steps: trip details in the card, contact details in a dialog.
 * Keeping name and phone out of the card is what lets it fit on screen without
 * scrolling — and it means nobody types their number before seeing a price.
 */
export const BookingForm = () => {
  const [quote, setQuote] = useState<BookingQuote | null>(null);
  const [confirmed, setConfirmed] = useState<BookingSummary | null>(null);

  const contactForm = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: { name: "", phone: "" },
  });

  const openContactStep = (next: BookingQuote) => {
    contactForm.reset({ name: "", phone: "" });
    setQuote(next);
  };

  const confirmBooking = (contact: ContactValues) => {
    if (!quote) return;
    const summary: BookingSummary = {
      service: quote.service,
      rows: quote.rows,
      estimate: quote.estimate,
      name: contact.name,
      phone: contact.phone,
      reference: bookingReference(),
    };
    setQuote(null);
    setConfirmed(summary);
    toast.success("Cab requested", {
      description: `Reference ${summary.reference}. We'll call you within 15 minutes to confirm.`,
    });
  };

  return (
    <>
      <Card className="w-full bg-card shadow-xl">
        <CardContent className="p-4">
          <Tabs defaultValue="outstation" className="w-full">
            <TabsList className="mb-4 grid w-full grid-cols-3">
              <TabsTrigger value="outstation">Outstation</TabsTrigger>
              <TabsTrigger value="local">Local</TabsTrigger>
              <TabsTrigger value="airport">Airport</TabsTrigger>
            </TabsList>

            <TabsContent value="outstation" className="mt-0">
              <OutstationForm onQuote={openContactStep} />
            </TabsContent>
            <TabsContent value="local" className="mt-0">
              <LocalForm onQuote={openContactStep} />
            </TabsContent>
            <TabsContent value="airport" className="mt-0">
              <AirportForm onQuote={openContactStep} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Step 2 — contact details */}
      <Dialog open={!!quote} onOpenChange={(open) => !open && setQuote(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Where should we call you?</DialogTitle>
            <DialogDescription>
              We confirm every booking by phone within 15 minutes. No payment and no
              card details are taken now.
            </DialogDescription>
          </DialogHeader>

          {quote && (
            <div className="rounded-md bg-muted/60 p-3 text-sm">
              <p className="font-medium text-foreground">{quote.service}</p>
              <p className="text-muted-foreground">{quote.rows[0]?.value}</p>
              {quote.estimate && (
                <p className="mt-1 font-semibold text-primary">
                  Estimated {formatINR(quote.estimate.total)}
                </p>
              )}
            </div>
          )}

          <Form {...contactForm}>
            <form
              onSubmit={contactForm.handleSubmit(confirmBooking)}
              className="space-y-3"
              noValidate
            >
              <FormField
                control={contactForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="text-xs">Your name</FormLabel>
                    <FormControl>
                      <Input
                        className="h-10"
                        placeholder="Full name"
                        autoComplete="name"
                        autoFocus
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />
              <FormField
                control={contactForm.control}
                name="phone"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="text-xs">Mobile number</FormLabel>
                    <FormControl>
                      <PhoneInput
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        name={field.name}
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <Button type="submit" className="h-11 w-full font-semibold">
                Confirm request
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Step 3 — confirmation */}
      <Dialog open={!!confirmed} onOpenChange={(open) => !open && setConfirmed(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <CheckCircle2 className="h-6 w-6 text-primary" aria-hidden="true" />
            </div>
            <DialogTitle>Cab requested</DialogTitle>
            <DialogDescription>
              Your request is in. Our team will call you within 15 minutes to
              confirm the driver and vehicle details.
            </DialogDescription>
          </DialogHeader>

          {confirmed && (
            <div className="space-y-4">
              <div className="rounded-lg bg-muted/60 p-3">
                <p className="text-xs text-muted-foreground">Booking reference</p>
                <p className="font-mono text-lg font-semibold text-foreground">
                  {confirmed.reference}
                </p>
              </div>

              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">Service</dt>
                  <dd className="text-right font-medium">{confirmed.service}</dd>
                </div>
                {confirmed.rows.map((row) => (
                  <div key={row.label} className="flex justify-between gap-3">
                    <dt className="shrink-0 text-muted-foreground">{row.label}</dt>
                    <dd className="text-right font-medium">{row.value}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-3">
                  <dt className="shrink-0 text-muted-foreground">Passenger</dt>
                  <dd className="text-right font-medium">
                    {confirmed.name} · +91 {confirmed.phone}
                  </dd>
                </div>
                {confirmed.estimate && (
                  <div className="flex justify-between gap-3 border-t border-border pt-2">
                    <dt className="font-semibold">Estimated total</dt>
                    <dd className="text-right font-bold text-primary">
                      {formatINR(confirmed.estimate.total)}
                    </dd>
                  </div>
                )}
              </dl>

              <p className="text-xs text-muted-foreground">
                This is a fare estimate, not a final invoice. Tolls, taxes and any
                charges listed as excluded are billed separately. You can cancel
                free of charge up to 2 hours before pickup.
              </p>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-2">
            <Button variant="outline" asChild>
              <a href={`tel:${SUPPORT_PHONE}`}>
                <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                Call {SUPPORT_PHONE_DISPLAY}
              </a>
            </Button>
            <Button onClick={() => setConfirmed(null)}>Done</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
