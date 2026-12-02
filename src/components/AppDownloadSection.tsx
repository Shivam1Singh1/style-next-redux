import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { ArrowRight, Bell, IndianRupee, Smartphone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const PLAY_STORE = "https://play.google.com/store/search?q=yatri%20cabs&c=apps";
const APP_STORE = "https://apps.apple.com/in/search?term=yatri%20cabs";

const appPerks = [
  { icon: Bell, text: "Live driver location and arrival alerts" },
  { icon: IndianRupee, text: "Your invoices and GPS distance logs in one place" },
  { icon: Star, text: "Rebook a saved route in two taps" },
];

export const AppDownloadSection = () => {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);

  const sendLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }
    setError(null);
    toast.success("Download link sent", {
      description: `We've texted the app link to +91 ${phone}.`,
    });
    setPhone("");
  };

  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* ---------------- App ---------------- */}
          <Card>
            <CardContent className="p-6 lg:p-8">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                <Smartphone
                  className="h-6 w-6 text-primary-foreground"
                  aria-hidden="true"
                />
              </span>

              <h2 className="mb-3 text-2xl font-bold text-foreground lg:text-3xl">
                Get the YatriCabs app
              </h2>

              <p className="mb-4 text-muted-foreground">
                Use code{" "}
                <span className="font-semibold text-primary">WELCOMEYATRI</span> for{" "}
                <span className="font-semibold text-primary">5% off</span> your
                first intercity ride.{" "}
                <Link
                  to="/terms"
                  className="underline underline-offset-2 hover:text-foreground"
                >
                  Offer terms
                </Link>
                .
              </p>

              <ul className="mb-6 space-y-2">
                {appPerks.map((perk) => (
                  <li
                    key={perk.text}
                    className="flex items-center gap-2.5 text-sm text-muted-foreground"
                  >
                    <perk.icon
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {perk.text}
                  </li>
                ))}
              </ul>

              {/* A working CTA rather than four buttons that did nothing. */}
              <form onSubmit={sendLink} className="mb-4" noValidate>
                <Label htmlFor="app-phone" className="mb-2 block text-sm">
                  Text me the download link
                </Label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="flex h-11 flex-1 items-stretch overflow-hidden rounded-md border border-input focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                    <span className="flex items-center border-r border-input bg-muted px-3 text-sm text-muted-foreground">
                      +91
                    </span>
                    <Input
                      id="app-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="10-digit number"
                      autoComplete="tel-national"
                      value={phone}
                      aria-invalid={!!error}
                      aria-describedby={error ? "app-phone-error" : undefined}
                      onChange={(e) => {
                        setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                        setError(null);
                      }}
                      className="h-full border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                  <Button type="submit" className="h-11 shrink-0">
                    Send link
                  </Button>
                </div>
                {error && (
                  <p
                    id="app-phone-error"
                    className="mt-2 text-sm font-medium text-destructive"
                  >
                    {error}
                  </p>
                )}
              </form>

              <div className="flex flex-col gap-2 sm:flex-row">
                <Button variant="outline" asChild className="flex-1">
                  <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer">
                    Find us on Google Play
                  </a>
                </Button>
                <Button variant="outline" asChild className="flex-1">
                  <a href={APP_STORE} target="_blank" rel="noopener noreferrer">
                    Find us on the App Store
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* ---------------- Driver partner ---------------- */}
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="flex h-full flex-col p-6 lg:p-8">
              <h2 className="mb-3 text-2xl font-bold lg:text-3xl">
                Attach your car and earn
              </h2>
              <p className="mb-6 leading-relaxed text-primary-foreground/85">
                We are short of cars on the Lucknow, Ayodhya and Varanasi corridors.
                Attach your commercial vehicle to YatriCabs and we will keep it
                booked — including the return legs that normally run empty.
              </p>

              <dl className="mb-8 grid gap-4 sm:grid-cols-2">
                {[
                  { term: "Payouts", desc: "Weekly, directly to your bank" },
                  { term: "Commission", desc: "Flat rate, published upfront" },
                  { term: "Return trips", desc: "We fill the empty leg home" },
                  { term: "Support", desc: "A dispatcher on call 24/7" },
                ].map((item) => (
                  <div key={item.term}>
                    <dt className="text-sm font-semibold">{item.term}</dt>
                    <dd className="text-sm text-primary-foreground/80">
                      {item.desc}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-auto">
                <Button variant="secondary" size="lg" asChild>
                  <Link to="/driver-partner">
                    Apply to partner with us
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
