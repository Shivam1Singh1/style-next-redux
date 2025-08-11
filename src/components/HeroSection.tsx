import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, ArrowUpDown, Download, Phone } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export const HeroSection = () => {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary/90"></div>
      
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-6 lg:p-8">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-primary-foreground/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
            <MapPin className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-primary-foreground">YatriCabs</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <Badge variant="secondary" className="bg-primary-foreground/20 backdrop-blur-sm text-primary-foreground border-primary-foreground/30">
            <Phone className="w-4 h-4 mr-2" />
            24/7 Support
          </Badge>
          <Button variant="outline" size="sm" className="bg-primary-foreground/20 backdrop-blur-sm text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/30">
            <Download className="w-4 h-4 mr-2" />
            Download App
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Hero Text */}
        <div className="text-center lg:text-left animate-fade-in">
          <h2 className="text-5xl lg:text-7xl font-bold text-primary-foreground mb-6">
            INDIA'S <span className="text-green-300">LEADING</span>
            <br />
            <span className="text-green-300">ONE WAY INTERCITY</span>
            <br />
            CAB SERVICE PROVIDER
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Experience premium car rental services across India with transparent pricing, 
            professional drivers, and 24/7 support.
          </p>
        </div>

        {/* Booking Form */}
        <Card className="w-full max-w-lg mx-auto lg:mx-0 bg-card/95 backdrop-blur-sm shadow-xl animate-slide-up">
          <CardContent className="p-6">
            <Tabs defaultValue="outstation" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="outstation" className="text-xs">Outstation</TabsTrigger>
                <TabsTrigger value="local" className="text-xs">Local</TabsTrigger>
                <TabsTrigger value="airport" className="text-xs">Airport</TabsTrigger>
              </TabsList>
              
              <TabsContent value="outstation" className="space-y-4">
                {/* Trip Type */}
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="oneway" name="tripType" defaultChecked className="text-primary" />
                    <label htmlFor="oneway" className="text-sm">One Way</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="roundtrip" name="tripType" className="text-primary" />
                    <label htmlFor="roundtrip" className="text-sm">Round Trip</label>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="from" className="text-sm font-medium">FROM</Label>
                    <Input
                      id="from"
                      placeholder="Enter pickup location"
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2 relative">
                    <Label htmlFor="to" className="text-sm font-medium">TO</Label>
                    <Input
                      id="to"
                      placeholder="Enter destination"
                      className="h-12"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-3 top-9 h-6 w-6 p-0"
                    >
                      <ArrowUpDown className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pickupDate" className="text-sm font-medium">Pickup Date</Label>
                    <div className="relative">
                      <Input
                        id="pickupDate"
                        type="date"
                        className="h-12"
                      />
                      <Calendar className="absolute right-3 top-3 h-6 w-6 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="returnDate" className="text-sm font-medium">Return Date</Label>
                    <div className="relative">
                      <Input
                        id="returnDate"
                        type="date"
                        className="h-12"
                      />
                      <Calendar className="absolute right-3 top-3 h-6 w-6 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pickupTime" className="text-sm font-medium">Pickup Time</Label>
                  <div className="relative">
                    <Input
                      id="pickupTime"
                      type="time"
                      defaultValue="00:00"
                      className="h-12"
                    />
                    <Clock className="absolute right-3 top-3 h-6 w-6 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                <Button className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary-hover">
                  EXPLORE CABS
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Features */}
      <div className="absolute bottom-0 left-0 right-0 z-10 bg-primary-foreground/10 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center space-y-2">
              <h3 className="text-lg font-semibold text-primary-foreground">Transparent Billing</h3>
              <p className="text-sm text-primary-foreground/80">GPS Based Billing | No Km Tampering</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <h3 className="text-lg font-semibold text-primary-foreground">Download Now!</h3>
              <div className="flex space-x-2">
                <Badge variant="secondary" className="bg-primary-foreground/20 text-primary-foreground">Google Play</Badge>
                <Badge variant="secondary" className="bg-primary-foreground/20 text-primary-foreground">App Store</Badge>
              </div>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <h3 className="text-lg font-semibold text-primary-foreground">No return fare</h3>
              <p className="text-sm text-primary-foreground/80">Oneway Cab Fare | No Hidden Charges</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};