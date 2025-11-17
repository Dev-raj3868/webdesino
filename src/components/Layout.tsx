import { ReactNode } from "react";
import Navigation from "./Navigation";
import Chatbot from "./Chatbot";
import WhatsAppButton from "./WhatsAppButton";
import DarkModeToggle from "./DarkModeToggle";
import ScrollToTop from "./ScrollToTop";
import { Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">{children}</main>
      <WhatsAppButton />
      <Chatbot />
      <ScrollToTop />
      <DarkModeToggle />
      
      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                Web<span className="text-accent">Desino</span>
              </h3>
              <p className="opacity-80 mb-4">
                Transforming businesses through innovative digital solutions.
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-primary transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 opacity-80">
                <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
                <li><Link to="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link></li>
                <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <ul className="space-y-2 opacity-80">
                <li><Link to="/services" className="hover:text-primary transition-colors">Web Development</Link></li>
                <li><Link to="/services" className="hover:text-primary transition-colors">Mobile Apps</Link></li>
                <li><Link to="/services" className="hover:text-primary transition-colors">UI/UX Design</Link></li>
                <li><Link to="/services" className="hover:text-primary transition-colors">Digital Marketing</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-4">Contact</h4>
              <ul className="space-y-2 opacity-80">
                <li className="flex items-center gap-2">
                  <Mail size={16} />
                  info@webdesino.com
                </li>
                <li>+1 (555) 123-4567</li>
                <li>123 Digital Street<br />Tech City, TC 12345</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-background/20 pt-8 text-center opacity-80">
            <p>&copy; 2024 WebDesino. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
