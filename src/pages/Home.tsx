import SEO from "@/components/SEO";
import HeroSection from "@/components/home/HeroSection";
import TrustedBrandsSection from "@/components/home/TrustedBrandsSection";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Code, Smartphone, TrendingUp, Palette, Users, Award, Eye, Target, Lightbulb, Star, MapPin, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const services = [
    {
      icon: <Code className="w-8 md:w-12 h-8 md:h-12" />,
      title: "Web Development",
      description: "Custom websites built with cutting-edge technologies for optimal performance."
    },
    {
      icon: <Smartphone className="w-8 md:w-12 h-8 md:h-12" />,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications that users love."
    },
    {
      icon: <TrendingUp className="w-8 md:w-12 h-8 md:h-12" />,
      title: "Digital Marketing",
      description: "Data-driven strategies to grow your online presence and revenue."
    },
    {
      icon: <Palette className="w-8 md:w-12 h-8 md:h-12" />,
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces that enhance user experience."
    }
  ];

  const stats = [
    { number: "500+", label: "Projects Completed" },
    { number: "200+", label: "Happy Clients" },
    { number: "50+", label: "Team Members" },
    { number: "10+", label: "Years Experience" }
  ];

  return (
    <div className="min-h-screen">
      <SEO />
      
      <HeroSection />
      
      <TrustedBrandsSection />

      {/* Web Design Section */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-foreground">
              Web Design And Development Company In Delhi
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              We are a premier web design and development company in Delhi, specializing in creating stunning, 
              responsive websites that drive business growth. Our expert team combines creativity with technical 
              excellence to deliver digital solutions that exceed expectations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="p-6 md:p-8 text-center hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 group animate-scale-in cursor-pointer border-2 border-transparent hover:border-primary/20"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-primary mb-4 md:mb-6 inline-block group-hover:scale-110 transition-transform group-hover:rotate-6">
                  {service.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 md:mb-16 text-foreground animate-fade-in">
            Why Choose WebDesino
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: <Eye className="w-10 h-10 md:w-12 md:h-12" />, title: "Vision", desc: "Clear roadmap to digital success" },
              { icon: <Target className="w-10 h-10 md:w-12 md:h-12" />, title: "Mission", desc: "Deliver excellence in every project" },
              { icon: <Lightbulb className="w-10 h-10 md:w-12 md:h-12" />, title: "Innovation", desc: "Cutting-edge solutions" },
              { icon: <Users className="w-10 h-10 md:w-12 md:h-12" />, title: "Expert Team", desc: "Skilled professionals" },
              { icon: <Award className="w-10 h-10 md:w-12 md:h-12" />, title: "Quality", desc: "Premium results guaranteed" },
              { icon: <Star className="w-10 h-10 md:w-12 md:h-12" />, title: "Support", desc: "24/7 dedicated assistance" }
            ].map((item, index) => (
              <Card
                key={index}
                className="p-6 md:p-8 hover:shadow-hover transition-all duration-500 hover:-translate-y-2 group animate-fade-in border-2 border-transparent hover:border-primary/20"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-primary mb-4 md:mb-6 group-hover:scale-110 transition-transform inline-block">
                  {item.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-20 hero-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center text-primary-foreground animate-scale-in hover:scale-110 transition-transform group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 md:mb-4 group-hover:animate-pulse">
                  {stat.number}
                </div>
                <p className="text-base md:text-lg opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 md:mb-16 text-foreground animate-fade-in">
            Industries We Serve
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {["E-commerce", "Healthcare", "Education", "Real Estate", "Finance", "Technology", "Hospitality", "Manufacturing", "Retail", "Logistics"].map((industry, index) => (
              <Card
                key={index}
                className="p-4 md:p-6 text-center hover:shadow-elegant transition-all hover:-translate-y-1 group animate-fade-in cursor-pointer border-2 border-transparent hover:border-primary/20"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <p className="font-semibold text-sm md:text-base text-foreground group-hover:text-primary transition-colors">
                  {industry}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 md:mb-16 text-foreground animate-fade-in">
            Service Areas Across Delhi NCR
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {["Delhi", "Noida", "Gurgaon", "Faridabad", "Ghaziabad", "Greater Noida", "Dwarka", "Rohini"].map((area, index) => (
              <div
                key={index}
                className="flex items-center gap-2 p-3 md:p-4 bg-card rounded-lg hover:shadow-elegant transition-all hover:-translate-y-1 group animate-fade-in cursor-pointer border border-transparent hover:border-primary/20"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <MapPin className="w-4 h-4 md:w-5 md:h-5 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-sm md:text-base text-foreground group-hover:text-primary transition-colors font-medium">
                  {area}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 accent-gradient">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-accent-foreground animate-fade-in">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-lg md:text-xl mb-8 md:mb-10 text-accent-foreground/90 max-w-2xl mx-auto animate-fade-in">
            Let's discuss your project and create something amazing together
          </p>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-base md:text-lg px-8 md:px-12 py-5 md:py-6 shadow-elegant hover:shadow-hover transition-all hover:scale-105 animate-scale-in group"
            asChild
          >
            <Link to="/contact">
              Get Started Today 
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
