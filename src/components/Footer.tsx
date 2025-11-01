import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-white to-accent bg-clip-text text-transparent">
              SportZone
            </h3>
            <p className="text-primary-foreground/80">
              Your premier destination for sports and fitness excellence.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="#booking" className="hover:text-white transition-colors">Book a Court</a></li>
              <li><a href="#children" className="hover:text-white transition-colors">Children Activities</a></li>
              <li><a href="#adults" className="hover:text-white transition-colors">Adult Courses</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Membership</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+44 20 1234 5678</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@sportzone.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} />
                <span>123 Sports Lane, London</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2025 SportZone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
