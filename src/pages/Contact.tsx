import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import SEO from "@/components/SEO";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      content: "info@webdesino.com",
      link: "mailto:info@webdesino.com"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      content: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location",
      content: "123 Digital Street, Tech City, TC 12345",
      link: "#"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <SEO 
        title="Contact Us - Get In Touch with WebDesino | Delhi NCR"
        description="Contact WebDesino for web development, mobile apps, and digital marketing services. Let's discuss your project and bring your vision to life."
        keywords="contact WebDesino, get in touch, web development inquiry, project consultation"
      />
      
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary-foreground">
            Get In Touch
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto">
            Have a project in mind? Let's discuss how we can help bring your vision to life
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-fade-in-left">
              <Card className="p-8 shadow-elegant hover:shadow-hover transition-all duration-500">
                <h2 className="text-3xl font-bold mb-6 text-foreground">
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="mt-2 transition-all focus:scale-[1.02]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="mt-2 transition-all focus:scale-[1.02]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 123-4567"
                      className="mt-2 transition-all focus:scale-[1.02]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Project Inquiry"
                      className="mt-2 transition-all focus:scale-[1.02]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your project..."
                      className="mt-2 min-h-[150px] transition-all focus:scale-[1.02]"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    size="lg"
                    className="w-full hero-gradient text-primary-foreground hover:shadow-hover transition-all hover:scale-105"
                  >
                    Send Message <Send className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6 animate-fade-in-right">
              <h2 className="text-3xl font-bold mb-8 text-foreground">
                Contact Information
              </h2>
              {contactInfo.map((info, index) => (
                <Card 
                  key={index}
                  className="p-6 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                >
                  <a href={info.link} className="flex items-start gap-4">
                    <div className="text-primary group-hover:scale-110 transition-transform">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                        {info.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {info.content}
                      </p>
                    </div>
                  </a>
                </Card>
              ))}
              
              <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-none shadow-elegant">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Business Hours
                </h3>
                <div className="space-y-2 text-muted-foreground">
                  <p><strong className="text-foreground">Monday - Friday:</strong> 9:00 AM - 6:00 PM</p>
                  <p><strong className="text-foreground">Saturday:</strong> 10:00 AM - 4:00 PM</p>
                  <p><strong className="text-foreground">Sunday:</strong> Closed</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground animate-fade-in">
            Find Us Here
          </h2>
          <Card className="overflow-hidden shadow-elegant animate-scale-in hover:shadow-hover transition-all duration-500">
            <div className="h-[500px] w-full relative">
              <MapContainer 
                center={[40.7128, -74.0060] as [number, number]} 
                zoom={13} 
                scrollWheelZoom={false}
                style={{ height: '100%', width: '100%', zIndex: 0 }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[40.7128, -74.0060] as [number, number]}>
                  <Popup>
                    <div className="text-center p-2">
                      <h3 className="font-bold text-lg mb-1">WebDesino</h3>
                      <p className="text-sm">123 Digital Street</p>
                      <p className="text-sm">Tech City, TC 12345</p>
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Contact;
