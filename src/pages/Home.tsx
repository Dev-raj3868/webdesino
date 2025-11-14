import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Code, Smartphone, TrendingUp, Palette, Users, Award } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const Home = () => {
  const services = [
    {
      icon: <Code className="w-12 h-12" />,
      title: "Web Development",
      description: "Custom websites built with cutting-edge technologies for optimal performance."
    },
    {
      icon: <Smartphone className="w-12 h-12" />,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications that users love."
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Digital Marketing",
      description: "Data-driven strategies to grow your online presence and revenue."
    },
    {
      icon: <Palette className="w-12 h-12" />,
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
      {/* Hero Section */}
      <section className="relative hero-gradient min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="container mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-primary-foreground animate-fade-in-left">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Premium Digital Solutions That Deliver Results
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-90">
                Transform your business with innovative web design, development, and digital marketing services.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 shadow-hover transition-all hover:scale-105"
                  asChild
                >
                  <Link to="/services">
                    Explore Services <ArrowRight className="ml-2" />
                  </Link>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-background/10 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 py-6 transition-all hover:scale-105"
                  asChild
                >
                  <Link to="/portfolio">View Portfolio</Link>
                </Button>
              </div>
            </div>
            <div className="animate-fade-in-right">
              <img 
                src={heroImage} 
                alt="WebDesino Team" 
                className="rounded-2xl shadow-elegant hover:shadow-hover transition-all duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Our Core Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to your business needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in group cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="hero-gradient text-primary-foreground hover:shadow-hover transition-all hover:scale-105"
              asChild
            >
              <Link to="/services">
                View All Services <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 accent-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center text-accent-foreground animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl md:text-6xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-lg md:text-xl opacity-90">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Cards Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground animate-fade-in">
            Our Vision & Expertise
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "1", title: "Web Development", desc: "Building and maintaining websites with cutting-edge technologies, from static pages to complex web applications." },
              { num: "2", title: "Modern Technologies", desc: "Leveraging the latest frameworks and tools to create scalable, performant solutions for your business." },
              { num: "3", title: "Digital Experiences", desc: "Creating engaging digital experiences with deep understanding of user behavior and modern design principles." }
            ].map((item, index) => (
              <div 
                key={index}
                className="group relative bg-card border-2 border-primary/20 rounded-xl p-8 hover:border-primary transition-all duration-500 hover:-translate-y-2 hover:shadow-elegant animate-fade-in cursor-pointer overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute top-4 right-4 text-6xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                  {item.num}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground relative z-10">{item.title}</h3>
                <p className="text-muted-foreground relative z-10">{item.desc}</p>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Hover Section */}
      <section className="py-20 accent-gradient overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-accent-foreground animate-fade-in-left space-y-6">
              <h2 className="text-5xl md:text-6xl font-bold leading-tight">
                Join Our Growing Community
              </h2>
              <p className="text-xl opacity-90">
                Be part of 20,000+ specialists who trust WebDesino for their digital success.
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="bg-background text-foreground hover:bg-background/90 transition-all hover:scale-105">
                  Start Your Project
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-accent-foreground text-accent-foreground hover:bg-accent-foreground hover:text-accent transition-all hover:scale-105" asChild>
                  <Link to="/portfolio">See Our Work →</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-96 animate-fade-in-right">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-64">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 rounded-full bg-background/20 backdrop-blur-sm flex items-center justify-center border-2 border-accent-foreground/30">
                      <div className="text-center">
                        <div className="text-5xl font-bold text-accent-foreground">20k+</div>
                        <div className="text-sm text-accent-foreground/80">Specialists</div>
                      </div>
                    </div>
                  </div>
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-12 h-12 rounded-full animate-float"
                      style={{
                        background: `hsl(${i * 30}, 70%, 60%)`,
                        top: `${50 + 40 * Math.cos((i * 30 * Math.PI) / 180)}%`,
                        left: `${50 + 40 * Math.sin((i * 30 * Math.PI) / 180)}%`,
                        transform: 'translate(-50%, -50%)',
                        animationDelay: `${i * 0.1}s`,
                        animationDuration: '3s',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Our Success Stories
            </h2>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-primary to-accent rounded-full mb-8" />
          </div>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {["eCommerce", "Web Solutions", "Mobile Apps", "ERP/CRM", "Digital Marketing"].map((cat, i) => (
              <button
                key={i}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 ${
                  i === 0 ? 'bg-primary text-primary-foreground shadow-elegant' : 'bg-card text-foreground hover:bg-primary/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "The City of Lights", location: "Paris, France", desc: "Experience the timeless romance and grandeur of Paris.", growth: "74%" },
              { title: "Tranquility and Tradition", location: "Kyoto, Japan", desc: "Step into Japan's serene blend of nature, temples, and culture.", growth: "83%" },
              { title: "Aegean Elegance", location: "Santorini, Greece", desc: "Where whitewashed beauty meets deep blue horizons.", growth: "66%" },
              { title: "Adventure Meets Coast", location: "Cape Town, South Africa", desc: "A thrilling mix of mountain, ocean, and vibrant city life.", growth: "19%" }
            ].map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden group hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 group-hover:scale-110 transition-transform duration-500" />
                <div className="p-6 bg-primary text-primary-foreground">
                  <div className="text-sm mb-2 opacity-90">DESTINATION: {project.location}</div>
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="mb-4 opacity-90">{project.desc}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 bg-primary-foreground/30 rounded-full overflow-hidden">
                      <div className="h-full bg-primary-foreground rounded-full" style={{ width: project.growth }} />
                    </div>
                    <span className="text-sm font-bold">Growth: {project.growth}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Why Choose WebDesino?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                We combine creativity, technical expertise, and business strategy to deliver exceptional digital experiences.
              </p>
              <div className="space-y-6">
                {[
                  { icon: <Users />, title: "Expert Team", desc: "Seasoned professionals passionate about digital excellence" },
                  { icon: <Award />, title: "Proven Results", desc: "Track record of successful projects and satisfied clients" },
                  { icon: <TrendingUp />, title: "Growth Focus", desc: "Solutions designed to scale with your business" }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4 items-start group">
                    <div className="text-primary group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1 text-foreground">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="animate-fade-in-right">
              <Card className="p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-none shadow-elegant">
                <h3 className="text-3xl font-bold mb-6 text-foreground">
                  Ready to Start Your Project?
                </h3>
                <p className="text-lg text-muted-foreground mb-6">
                  Let's discuss how we can help transform your digital presence and achieve your business goals.
                </p>
                <Button 
                  size="lg" 
                  className="w-full hero-gradient text-primary-foreground hover:shadow-hover transition-all"
                  asChild
                >
                  <Link to="/contact">Get Free Consultation</Link>
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
