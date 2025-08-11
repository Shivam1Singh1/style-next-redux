import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Smartphone } from "lucide-react";

export const AppDownloadSection = () => {
  return (
    <section className="py-20 bg-accent/20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - App Download */}
          <div className="text-center lg:text-left animate-fade-in">
            <div className="mb-8">
              <div className="inline-flex items-center space-x-2 mb-4">
                <div className="w-16 h-24 bg-primary rounded-lg flex items-center justify-center">
                  <Smartphone className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="w-16 h-24 bg-primary/80 rounded-lg flex items-center justify-center ml-2">
                  <Smartphone className="w-8 h-8 text-primary-foreground" />
                </div>
              </div>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                GET YOUR<br />
                <span className="text-primary">YATRI CABS</span><br />
                APP NOW!
              </h2>
              
              <div className="mb-6">
                <p className="text-muted-foreground mb-2">USE CODE <span className="font-bold text-primary">WELCOMEYATRI</span> AND</p>
                <p className="text-muted-foreground">GET <span className="font-bold text-primary">FLAT 05% OFF*</span> ON YOUR FIRST</p>
                <p className="text-muted-foreground">INTERCITY RIDE</p>
              </div>
            </div>
            
            <div className="space-y-4 sm:space-y-0 sm:flex sm:space-x-4 justify-center lg:justify-start">
              <Button className="w-full sm:w-auto bg-black text-white hover:bg-gray-800">
                <Download className="w-5 h-5 mr-2" />
                GET IT ON Google Play
              </Button>
              <Button className="w-full sm:w-auto bg-black text-white hover:bg-gray-800">
                <Download className="w-5 h-5 mr-2" />
                Download on the App Store
              </Button>
            </div>
          </div>
          
          {/* Right - Driver Partner */}
          <div className="text-center animate-slide-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              BECOME A <span className="text-primary">DRIVER</span> PARTNER
            </h2>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Join <span className="text-primary font-semibold">Yatri Car Rental</span> And Attach Your Car To Our 
              Platform. Earn More By Serving Our Passengers 
              And Benefit From Our Extensive Customer Base.
            </p>
            
            <Button className="bg-primary hover:bg-primary-hover text-primary-foreground px-8 py-3">
              DOWNLOAD THE APP
            </Button>
          </div>
        </div>
        
        {/* Operational Cities */}
        <div className="mt-20 text-center animate-fade-in">
          <h3 className="text-2xl font-bold text-foreground mb-8">Operational Cities :</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['Lucknow', 'Ayodhya', 'Gorakhpur', 'Varanasi', 'Allahabad (Prayagraj)', 'Kanpur'].map((city, index) => (
              <Badge key={index} variant="outline" className="text-lg px-6 py-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                {city}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};