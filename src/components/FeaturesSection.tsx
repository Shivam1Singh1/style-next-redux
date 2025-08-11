import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Car, Smartphone, DollarSign, MapPin, Users, Shield, Award } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "FAST RESPONSE TIME",
    description: "Experience The Best Car Rental Service With Driver For Local Or Outstation Trips. Enjoy Prompt Response Times And Seamless Car Hire Service, Ensuring You Get On The Road Quickly."
  },
  {
    icon: Car,
    title: "VAST FLEET",
    description: "We Offer A Wide Range Of Rental Cars Including Sedans, SUVs, MUVs, Premium Sedans, And Tempo Travellers To Meet All Your Car Hire Needs."
  },
  {
    icon: Smartphone,
    title: "EASY TO ORDER",
    description: "Easily Book A Cab Online Through Our User-Friendly Website, Mobile Application, Or By Calling Our Customer Support Team."
  },
  {
    icon: DollarSign,
    title: "GREAT TARIFFS",
    description: "Rent A Car At The Lowest Rates! Our Car Hire Tariffs Are Highly Competitive Compared To Other Operators. Book Online Cabs At The Best Prices With Yatri Car Rental."
  }
];

const whyChoose = [
  {
    icon: MapPin,
    title: "GPS BASED BILLING SYSTEM",
    description: "Since The GPS Data Captures The Actual Distance And Time Travelled, It Reduce The Chance Of Kilometer Tampering Or Discrepancies In Billing."
  },
  {
    icon: Users,
    title: "NOW AVAILABLE ROUTES ARE!",
    description: "Lucknow | Gorakhpur | Varanasi | Ayodhya | Allahabad | Bareilly"
  },
  {
    icon: Shield,
    title: "RETURN FARE, NOT FAIR!",
    description: "Why Pay For Return Journey When You Are Travelling Oneway? Now Get Discounted AC Taxi At Just Half Of The Round Trip Cost For Your One Way Travel."
  }
];

export const FeaturesSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            INDIA'S PREMIER INTERCITY AND LOCAL TAXI SERVICES
          </h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            At Yatri Cabs, We Pride Ourselves On Being A Top-Tier Online Oneway Cab Booking Service, 
            Delivering Reliable And Premium Intercity And Local Taxi Services. With Over A Decade Of Experience, 
            Instead Of Self-Drive Car Rental, We Have Become The Leading Driver-Driven One Way Car Rental Company In India, 
            Renowned For Our Extensive Coverage Across The Country.
          </p>
        </div>

        {/* Why Yatri Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
              WHY <span className="text-primary">YATRI</span> ?
            </h3>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Car Image Placeholder */}
            <div className="relative">
              <div className="bg-gradient-to-br from-accent to-accent/50 rounded-2xl p-8 h-80 flex items-center justify-center">
                <Car className="w-32 h-32 text-primary animate-float" />
              </div>
            </div>
            
            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 animate-slide-up" 
                     style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {whyChoose.map((item, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.2}s` }}>
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};