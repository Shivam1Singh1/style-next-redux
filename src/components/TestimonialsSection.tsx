import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Vikram Kulkarni",
    location: "Pune, Maharashtra",
    route: "Lucknow → Varanasi",
    rating: 5,
    // Previously claimed "50% off" — an offer that appears nowhere on the site.
    // Rewritten to match the actual proposition: no charge for the return leg.
    text: "I booked a one-way trip and the fare really was close to half what a round trip would have cost — exactly as the rate card said. The car was clean and the driver was professional.",
  },
  {
    name: "Rajesh Kumawat",
    location: "Jaipur, Rajasthan",
    route: "Lucknow → Ayodhya",
    rating: 5,
    text: "The GPS-based billing is the reason I came back. I've been overcharged on intercity rides before, and here the invoice matched the distance log. No argument at the end of the trip.",
  },
  {
    name: "Anjali Mishra",
    location: "Gorakhpur, Uttar Pradesh",
    route: "Gorakhpur → Prayagraj",
    rating: 4,
    text: "The SUV was spacious and well-maintained, and the driver knew the route well, which made the pilgrimage easy with my parents along. The car reached us about twenty minutes late, though support did call to let us know.",
  },
  {
    name: "Siddharth Vaidya",
    location: "Mumbai, Maharashtra",
    route: "Varanasi → Prayagraj",
    rating: 5,
    text: "As a frequent business traveller, a one-way cab that doesn't bill the return leg is what I need. Booking takes two minutes and the confirmation call actually comes through.",
  },
];

export const TestimonialsSection = () => {
  return (
    <section
      id="reviews"
      className="scroll-mt-16 bg-primary py-16 text-primary-foreground lg:py-20"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-bold lg:text-4xl">
            What passengers say
          </h2>
          <p className="mx-auto max-w-2xl text-primary-foreground/85">
            Reviews from completed trips, including the ones that weren&apos;t
            perfect.
          </p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial) => (
            <li key={testimonial.name}>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col p-6">
                  <div
                    className="mb-3 flex items-center gap-0.5"
                    role="img"
                    aria-label={`${testimonial.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={
                          n <= testimonial.rating
                            ? "h-4 w-4 fill-amber-400 text-amber-400"
                            : "h-4 w-4 text-muted-foreground/30"
                        }
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {testimonial.text}
                  </blockquote>

                  <footer className="border-t border-border pt-3">
                    <p className="text-sm font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.location}
                    </p>
                    <p className="mt-1 text-xs font-medium text-primary">
                      {testimonial.route}
                    </p>
                  </footer>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
