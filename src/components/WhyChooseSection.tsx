import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Car } from "lucide-react";

const leftFeatures = [
  "Instant Booking & Confirmation",
  "Confirmed Booking Immediately", 
  "No Return Fare For One-Way Trip",
  "Clean & Professional Cab Services",
  "Transparent Billing With GPS Based Billing System"
];

const rightFeatures = [
  "Pick-Up From Your House",
  "Dedicated Cab Just For You",
  "Drop To Your Desired Destination", 
  "Completed More Than 20,000+ Oneway Trips",
  "Multiple Payment Option Including Credit Card"
];

export const WhyChooseSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-8">
            WHY CHOOSE ONE WAY CAB?
          </h2>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Left Features */}
          <div className="space-y-4">
            {leftFeatures.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3 animate-slide-up" 
                   style={{ animationDelay: `${index * 0.1}s` }}>
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-foreground font-medium">{feature}</p>
              </div>
            ))}
          </div>
          
          {/* Center Illustration */}
          <div className="relative">
            <div className="bg-gradient-to-br from-accent to-accent/30 rounded-full p-12 mx-auto w-80 h-80 flex items-center justify-center">
              <div className="relative">
                <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center">
                  <Car className="w-16 h-16 text-primary animate-float" />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">🌱</span>
                </div>
                <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-orange-400 rounded-full"></div>
              </div>
            </div>
          </div>
          
          {/* Right Features */}
          <div className="space-y-4">
            {rightFeatures.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3 animate-slide-up" 
                   style={{ animationDelay: `${(index + leftFeatures.length) * 0.1}s` }}>
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-foreground font-medium">{feature}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Bottom Text */}
        <div className="text-center mt-16 animate-fade-in">
          <p className="text-2xl text-muted-foreground max-w-5xl mx-auto leading-relaxed">
            DISCOVER AFFORDABLE TRAVEL WITH OUR SEAMLESS <span className="text-primary font-semibold">INTERCITY CAR RENTAL</span> IN 
            INDIA – WHERE EXCELLENCE MEETS AFFORDABILITY WITH STANDARDIZED RATES IN 
            EVERY CITY. UNLEASH YOUR JOURNEY!
          </p>
        </div>
      </div>
    </section>
  );
};