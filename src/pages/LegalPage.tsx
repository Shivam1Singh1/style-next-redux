import { Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import type { LegalContent } from "@/lib/legal-content";

export const LegalPage = ({ content }: { content: LegalContent }) => (
  <div className="flex min-h-screen flex-col">
    <SiteHeader />

    <main className="flex-1 bg-background py-12 lg:py-16">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6">
        <Button variant="ghost" size="sm" asChild className="mb-6 -ml-2">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
        </Button>

        <h1 className="mb-3 text-3xl font-bold text-foreground lg:text-4xl">
          {content.title}
        </h1>
        <p className="mb-8 text-lg text-muted-foreground">{content.intro}</p>

        <Alert className="mb-10">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          <AlertTitle>Template content</AlertTitle>
          <AlertDescription>
            This policy is sample text written to match what the rest of the site
            states. Have it reviewed by a qualified lawyer before the site handles
            real bookings.
          </AlertDescription>
        </Alert>

        <div className="space-y-8">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-3 text-xl font-semibold text-foreground">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="mb-3 leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-3 space-y-2">
                  {section.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex gap-2.5 leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </main>

    <Footer />
  </div>
);
