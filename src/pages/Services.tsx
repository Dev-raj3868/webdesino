import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, Smartphone, TrendingUp, Palette, Database, Shield, Cloud, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";

const Services = () => {
  const services = [
    {
      icon: <Code className="w-16 h-16" />,
      title: "Web Development",
      description: "Build powerful, scalable websites with modern technologies.",
      features: [
        "Custom Website Development",
        "E-commerce Solutions",
        "Content Management Systems",
        "Progressive Web Apps",
        "API Development & Integration"
      ]
    },
    {
      icon: <Smartphone className="w-16 h-16" />,
      title: "Mobile App Development",
      description: "Create engaging mobile experiences for iOS and Android.",
      features: [
        "Native iOS & Android Apps",
        "Cross-Platform Development",
        "App Store Optimization",
        "Push Notifications",
        "In-App Purchases"
      ]
    },
    {
      icon: <Palette className="w-16 h-16" />,
      title: "UI/UX Design",
      description: "Design beautiful, intuitive interfaces that users love.",
      features: [
        "User Research & Testing",
        "Wireframing & Prototyping",
        "Visual Design",
        "Design Systems",
        "Accessibility Compliance"
      ]
    },
    {
      icon: <TrendingUp className="w-16 h-16" />,
      title: "Digital Marketing",
      description: "Grow your business with data-driven marketing strategies.",
      features: [
        "SEO Optimization",
        "Social Media Marketing",
        "Content Marketing",
        "Email Campaigns",
        "Analytics & Reporting"
      ]
    },
    {
      icon: <Database className="w-16 h-16" />,
      title: "Backend Development",
      description: "Robust server-side solutions for your applications.",
      features: [
        "Database Design",
        "RESTful APIs",
        "Microservices Architecture",
        "Real-time Features",
        "Performance Optimization"
      ]
    },
    {
      icon: <Cloud className="w-16 h-16" />,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure for modern applications.",
      features: [
        "Cloud Migration",
        "AWS/Azure/GCP",
        "DevOps & CI/CD",
        "Container Orchestration",
        "Serverless Architecture"
      ]
    },
    {
      icon: <Shield className="w-16 h-16" />,
      title: "Security & Compliance",
      description: "Protect your digital assets with enterprise-grade security.",
      features: [
        "Security Audits",
        "Penetration Testing",
        "GDPR Compliance",
        "Data Encryption",
        "Secure Authentication"
      ]
    },
    {
      icon: <Zap className="w-16 h-16" />,
      title: "Consulting & Strategy",
      description: "Expert guidance for your digital transformation journey.",
      features: [
        "Technology Consulting",
        "Digital Strategy",
        "Project Management",
        "Training & Support",
        "Technical Documentation"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <SEO 
        title="Our Services - Web Development, Mobile Apps & Digital Marketing | WebDesino"
        description="Explore WebDesino's comprehensive digital services including web development, mobile app development, UI/UX design, digital marketing, and more. Transform your business with our expert solutions."
        keywords="web development services, mobile app development, UI/UX design, digital marketing, SEO services, cloud solutions, ecommerce development"
      />
      
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary-foreground">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto">
            Comprehensive digital solutions to transform your business and drive growth
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="text-primary mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-foreground">
                      <span className="text-accent mr-2">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full hero-gradient text-primary-foreground hover:shadow-hover transition-all"
                  asChild
                >
                  <Link to="/contact">Get Started</Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 accent-gradient">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-accent-foreground">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-accent-foreground/90 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create a custom solution for your business needs.
          </p>
          <Button 
            size="lg" 
            className="bg-background text-foreground hover:bg-background/90 hover:scale-105 transition-all shadow-elegant px-8 py-6 text-lg"
            asChild
          >
            <Link to="/contact">Schedule Free Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Services;
