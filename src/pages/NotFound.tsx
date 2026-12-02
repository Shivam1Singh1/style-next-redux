import { Link, useLocation } from "react-router-dom";
import { Home, Phone, Search } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { SUPPORT_PHONE, SUPPORT_PHONE_DISPLAY } from "@/lib/booking";

const suggestions = [
  { label: "Book a cab", to: "/#book" },
  { label: "Fares", to: "/#fares" },
  { label: "Routes we cover", to: "/#routes" },
  { label: "FAQ", to: "/#faq" },
];

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* Themed rather than hardcoded greys, so dark mode works here too. */}
      <main className="flex flex-1 items-center justify-center bg-background px-4 py-16">
        <div className="w-full max-w-md text-center">
          <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <Search className="h-7 w-7 text-muted-foreground" aria-hidden="true" />
          </span>

          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
            Error 404
          </p>
          <h1 className="mb-3 text-3xl font-bold text-foreground">
            We couldn&apos;t find that page
          </h1>
          <p className="mb-8 text-muted-foreground">
            There&apos;s nothing at{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-sm text-foreground">
              {pathname}
            </code>
            . It may have moved, or the link may be wrong.
          </p>

          <div className="mb-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild>
              <Link to="/">
                <Home className="mr-2 h-4 w-4" aria-hidden="true" />
                Back to home
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <a href={`tel:${SUPPORT_PHONE}`}>
                <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                {SUPPORT_PHONE_DISPLAY}
              </a>
            </Button>
          </div>

          <div className="border-t border-border pt-6">
            <p className="mb-3 text-sm text-muted-foreground">
              Were you looking for one of these?
            </p>
            <ul className="flex flex-wrap justify-center gap-2">
              {suggestions.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-flex rounded-full border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
