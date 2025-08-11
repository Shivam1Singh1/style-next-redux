import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Car, Users, Briefcase } from "lucide-react";

const carTypes = [
  {
    type: "AC Sedans",
    models: "Etios, Amaze, Dzire etc.",
    passengers: "4 Pax",
    ideal: "Comfortable trips with small families",
    fare: "Rs.11/KM",
    icon: Car,
    bgColor: "bg-green-50",
    borderColor: "border-green-200"
  },
  {
    type: "AC Hatchbacks", 
    models: "Wagon R, Celerio, Micra etc.",
    passengers: "4 Pax",
    ideal: "Budget trips over short distances",
    fare: "Rs.11/KM",
    icon: Car,
    bgColor: "bg-green-100",
    borderColor: "border-green-300"
  },
  {
    type: "AC SUV",
    models: "Ertiga, Xylo etc.",
    passengers: "6-7 Pax",
    ideal: "Premium trips with large families", 
    fare: "Rs.13/KM",
    icon: Users,
    bgColor: "bg-green-200",
    borderColor: "border-green-400"
  }
];

const benefits = [
  {
    icon: Car,
    title: "For Any Budget",
    description: "Choose From Hatchbacks, Sedans, Mini SUVs, Prime SUVs, And Multi Seater Tempo Travellers 12-Seater To 25-Seater To Find A Ride Within Your Budget And At Your Convenience With Our Car Rental And Cab Service Options."
  },
  {
    icon: Briefcase, 
    title: "For Any Distance",
    description: "Book Daily Rides With Multiple Stops Within The City Or Travel To Your Favourite Destination Across The Country With Our Oneway Or Round Trip Outstation Cab Service. Enjoy Seamless Cab Booking For All Your Travel Needs."
  },
  {
    icon: Users,
    title: "For Any Duration", 
    description: "Plan A Day Out With Our Hourly-Based Packages For Local City Tours Or Book Our Car Rental Services With A Driver For Long Or Multiple-Day Trips. Our Taxi Service Ensures Reliable Transportation Tailored To Your Car Hire Needs."
  }
];

export const PricingSection = () => {
  return (
    <section className="py-20 bg-accent/30">
      <div className="container mx-auto px-6">
        {/* Pricing Table */}
        <div className="mb-20">
          <div className="bg-card rounded-lg overflow-hidden shadow-lg animate-fade-in">
            {/* Header */}
            <div className="grid grid-cols-5 bg-primary text-primary-foreground">
              <div className="p-4 font-semibold">CAR TYPE</div>
              <div className="p-4 font-semibold">MODEL INCLUDES</div>
              <div className="p-4 font-semibold">PASSENGERS</div>
              <div className="p-4 font-semibold">IDEAL FOR</div>
              <div className="p-4 font-semibold">FARE</div>
            </div>
            
            {/* Rows */}
            {carTypes.map((car, index) => (
              <div key={index} className={`grid grid-cols-5 border-b ${car.bgColor} ${car.borderColor} border-l-4`}>
                <div className="p-4 font-medium text-foreground">{car.type}</div>
                <div className="p-4 text-muted-foreground">{car.models}</div>
                <div className="p-4 font-medium text-foreground">{car.passengers}</div>
                <div className="p-4 text-muted-foreground">{car.ideal}</div>
                <div className="p-4 font-semibold text-primary">{car.fare}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              WHY CHOOSE AC BUS OR AC TRAIN<br />
              FOR YOUR <span className="text-primary">ONE-WAY JOURNEY?</span>
            </h3>
            <p className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Our Oneway Car Rental Service Is Cheaper Than AC Bus And 2-Tier AC Train Ticket Fares. 
              It Reduces Your Travel Time, And You Travel In Your Own Private Space, Allowing You To Fully 
              Enjoy Your Journey. Our One Way Taxi Will Come To Your Doorstep And Take You To Your Desired 
              Destination. So, Book Your Cheapest One Way Cab From Lucknow To Gorakhpur Or Varanasi To Ayodhya 
              With Our Reliable Oneway Car Rental Service With Driver.
            </p>
          </div>
          
          {/* Illustration placeholder */}
          <div className="flex justify-center mb-12">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-12 w-full max-w-md">
              <div className="text-center">
                <Car className="w-24 h-24 text-primary mx-auto mb-4 animate-float" />
                <Badge variant="secondary" className="bg-primary text-primary-foreground">
                  Book Your Ride
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}>
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl text-foreground">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};