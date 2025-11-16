import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  return (
    <section className="relative hero-gradient min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/10 animate-float"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 10}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-8 md:py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="text-primary-foreground animate-fade-in-left">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-scale-in">
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-semibold">Award-Winning Agency</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Premium Digital Solutions That{" "}
              <span className="inline-block animate-pulse bg-gradient-to-r from-accent to-accent-foreground bg-clip-text text-transparent">
                Deliver Results
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
              Transform your business with innovative web design, development, and digital marketing services.
            </p>
            
            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground text-base md:text-lg px-6 md:px-8 py-5 md:py-6 shadow-hover transition-all hover:scale-105 hover:-translate-y-1 group"
                asChild
              >
                <Link to="/services">
                  Explore Services 
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-background/10 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-base md:text-lg px-6 md:px-8 py-5 md:py-6 transition-all hover:scale-105 hover:-translate-y-1 backdrop-blur-sm"
                asChild
              >
                <Link to="/portfolio">View Portfolio</Link>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 mt-8 pt-8 border-t border-white/20">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold">500+</div>
                <div className="text-sm opacity-80">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold">200+</div>
                <div className="text-sm opacity-80">Clients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold">10+</div>
                <div className="text-sm opacity-80">Years</div>
              </div>
            </div>
          </div>
          
          <div className="animate-fade-in-right relative">
            <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-20 blur-3xl rounded-full animate-pulse" />
            <img 
              src={heroImage} 
              alt="WebDesino - Leading Web Development Team in Delhi" 
              className="rounded-2xl shadow-elegant hover:shadow-hover transition-all duration-500 hover:scale-105 relative z-10"
            />
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
