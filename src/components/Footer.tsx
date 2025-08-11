import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <MapPin className="w-6 h-6" />
              <h3 className="text-xl font-bold">YatriCabs</h3>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              India's leading intercity and local taxi service provider. 
              Experience premium car rental services with transparent pricing 
              and professional drivers.
            </p>
            <div className="flex space-x-3">
              <Button size="icon" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/20">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/20">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/20">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/20">
                <Linkedin className="w-5 h-5" />
              </Button>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="space-y-2">
              {['About Us', 'Our Services', 'Book a Ride', 'Driver Partner', 'Support', 'Terms & Conditions'].map((link, index) => (
                <a key={index} href="#" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                  {link}
                </a>
              ))}
            </div>
          </div>
          
          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Our Services</h4>
            <div className="space-y-2">
              {['Outstation Cabs', 'Local Car Rental', 'Airport Transfer', 'One Way Cabs', 'Round Trip', 'Corporate Travel'].map((service, index) => (
                <a key={index} href="#" className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm">
                  {service}
                </a>
              ))}
            </div>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-foreground/60" />
                <span className="text-sm">+91 7860663399</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-foreground/60" />
                <span className="text-sm">support@yatricabs.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary-foreground/60 mt-0.5" />
                <span className="text-sm">India - Multiple City Operations</span>
              </div>
            </div>
          </div>
        </div>
        
        <Separator className="my-8 bg-primary-foreground/20" />
        
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-primary-foreground/80 text-sm">
            © 2024 YatriCabs. All rights reserved. | Built with Lovable
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Terms of Service</a>
            <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};