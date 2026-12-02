import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  CITIES,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
  SUPPORT_PHONE_DISPLAY,
} from "@/lib/booking";

/** Social links carry an accessible name — they were icon-only buttons before. */
const socials = [
  { Icon: Facebook, label: "YatriCabs on Facebook", href: "https://facebook.com/" },
  { Icon: Twitter, label: "YatriCabs on X", href: "https://x.com/" },
  { Icon: Instagram, label: "YatriCabs on Instagram", href: "https://instagram.com/" },
  { Icon: Linkedin, label: "YatriCabs on LinkedIn", href: "https://linkedin.com/" },
];

/** In-page anchors and real routes — no `href="#"` placeholders. */
const quickLinks = [
  { label: "Book a cab", to: "/#book" },
  { label: "Fares", to: "/#fares" },
  { label: "Routes we cover", to: "/#routes" },
  { label: "Why us", to: "/#why-us" },
  { label: "Reviews", to: "/#reviews" },
  { label: "FAQ", to: "/#faq" },
];

const serviceLinks = [
  { label: "One-way outstation cabs", to: "/#book" },
  { label: "Round-trip outstation", to: "/#book" },
  { label: "Local hourly rental", to: "/#book" },
  { label: "Airport transfers", to: "/#book" },
  { label: "Group and tempo travellers", to: "/#fares" },
  { label: "Become a driver partner", to: "/driver-partner" },
];

const legalLinks = [
  { label: "Terms of service", to: "/terms" },
  { label: "Privacy policy", to: "/privacy" },
  { label: "Cancellation & refunds", to: "/refunds" },
];

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/20 font-bold"
                aria-hidden="true"
              >
                YC
              </span>
              <span className="text-lg font-bold">YatriCabs</span>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-primary-foreground/80">
              Chauffeur-driven intercity and local taxis across {CITIES.length}{" "}
              cities in Uttar Pradesh. Published tariffs, GPS-measured billing, and
              no charge for the return leg you don&apos;t travel.
            </p>
            <ul className="flex gap-2">
              {socials.map(({ Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-primary-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-labelledby="footer-quick">
            <h2 id="footer-quick" className="mb-4 font-semibold">
              Quick links
            </h2>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="mb-4 font-semibold">
              Our services
            </h2>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="mb-4 font-semibold">Contact us</h2>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${SUPPORT_PHONE}`}
                  className="flex items-center gap-3 text-sm transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-primary-foreground/70"
                    aria-hidden="true"
                  />
                  {SUPPORT_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="flex items-center gap-3 text-sm transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-primary-foreground/70"
                    aria-hidden="true"
                  />
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-primary-foreground/80">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary-foreground/70"
                  aria-hidden="true"
                />
                <span>
                  Operating in {CITIES.map((c) => c.name).join(", ")}
                </span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-primary-foreground/70">
              Support lines are staffed 24 hours a day, every day.
            </p>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/20" />

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-primary-foreground/80">
            © {year} YatriCabs. All rights reserved.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
