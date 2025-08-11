import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Vikram Kulkarni",
    location: "Pune, Maharashtra", 
    rating: 5,
    text: "I used Yatri Cabs for my one-way trip from Lucknow to Varanasi, and I was genuinely surprised by how much I saved! The 50% off claim is for real, and it was significantly cheaper than taking a train. The car was clean, and the driver was professional. Highly recommend!"
  },
  {
    name: "Rajesh Kumawat",
    location: "Rajasthan, The Pink City",
    rating: 5, 
    text: "The GPS-based billing system is a game-changer. I always worried about inflated charges during intercity rides, but with Yatri Cabs, billing was transparent and real-time. It gave me complete peace of mind. Excellent service for my trip to Ayodhya!"
  },
  {
    name: "Anjali Mishra",
    location: "Gorakhpur, Uttar Pradesh",
    rating: 5,
    text: "Traveling with my family from Gorakhpur to Prayagraj was so comfortable with Yatri Car Rental. We chose an SUV, and it was spacious and well-maintained. The driver was courteous and knowledgeable about the route. It made our pilgrimage hassle-free and enjoyable!"
  },
  {
    name: "Siddharth Vaidya", 
    location: "Mumbai, Maharashtra",
    rating: 5,
    text: "As a frequent business traveler, finding a reliable one-way cab service that doesn't charge for return journey is crucial. Yatri Cabs delivers exactly that. Their 24/7 support and easy booking process through the app make my life so much simpler. They're my go-to for intercity travel now."
  }
];

export const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 underline decoration-green-300">
            Customer Testimonials
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-primary-foreground text-foreground hover:transform hover:scale-105 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}>
              <CardContent className="p-6">
                {/* Stars */}
                <div className="flex items-center justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                {/* Testimonial Text */}
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                {/* Author */}
                <div className="text-center">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};