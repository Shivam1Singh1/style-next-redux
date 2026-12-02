import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";
import { SUPPORT_PHONE, SUPPORT_PHONE_DISPLAY } from "@/lib/booking";

const NAV_LINKS = [
  { href: "#book", label: "Book a cab" },
  { href: "#fares", label: "Fares" },
  { href: "#why-us", label: "Why us" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
];

/**
 * Sticky header with in-page navigation. The page used to have no nav at all,
 * so reaching the pricing table meant scrolling eight screens.
 */
export const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300",
        scrolled
          ? "border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
          : "bg-primary text-primary-foreground",
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg font-bold",
              scrolled
                ? "bg-primary text-primary-foreground"
                : "bg-primary-foreground/20 text-primary-foreground",
            )}
            aria-hidden="true"
          >
            YC
          </span>
          <span className="text-lg font-bold">YatriCabs</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                scrolled
                  ? "text-muted-foreground hover:bg-accent hover:text-foreground"
                  : "text-primary-foreground/90 hover:bg-primary-foreground/15 hover:text-primary-foreground",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Button
            variant={scrolled ? "outline" : "secondary"}
            size="sm"
            asChild
            className={cn(
              "hidden sm:inline-flex",
              !scrolled &&
                "border-primary-foreground/30 bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25",
            )}
          >
            <a href={`tel:${SUPPORT_PHONE}`}>
              <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
              {SUPPORT_PHONE_DISPLAY}
            </a>
          </Button>

          <ThemeToggle
            className={cn(
              !scrolled &&
                "text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground",
            )}
          />

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "lg:hidden",
                  !scrolled &&
                    "text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground",
                )}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px]">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <a
                      href={link.href}
                      className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link
                    to="/driver-partner"
                    className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    Become a driver partner
                  </Link>
                </SheetClose>
              </nav>
              <div className="mt-6 border-t border-border pt-6">
                <Button asChild className="w-full">
                  <a href={`tel:${SUPPORT_PHONE}`}>
                    <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                    Call {SUPPORT_PHONE_DISPLAY}
                  </a>
                </Button>
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  Support available 24/7
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
