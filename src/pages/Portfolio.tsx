import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { useState } from "react";
import SEO from "@/components/SEO";

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const categories = ["all", "web", "mobile", "design", "ecommerce"];

  const projects = [
    {
      title: "E-Commerce Platform",
      category: "ecommerce",
      description: "A fully-featured online store with payment integration and inventory management.",
      tech: ["React", "Node.js", "Stripe", "MongoDB"],
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&auto=format&fit=crop"
    },
    {
      title: "Healthcare Mobile App",
      category: "mobile",
      description: "Patient management system with appointment scheduling and telemedicine features.",
      tech: ["React Native", "Firebase", "WebRTC"],
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop"
    },
    {
      title: "Corporate Website Redesign",
      category: "web",
      description: "Modern, responsive website with improved UX and SEO optimization.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop"
    },
    {
      title: "Brand Identity Design",
      category: "design",
      description: "Complete brand identity including logo, color palette, and design system.",
      tech: ["Figma", "Adobe CC", "Design System"],
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop"
    },
    {
      title: "SaaS Dashboard",
      category: "web",
      description: "Analytics dashboard with real-time data visualization and reporting.",
      tech: ["Vue.js", "D3.js", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop"
    },
    {
      title: "Food Delivery App",
      category: "mobile",
      description: "On-demand food delivery platform with real-time tracking and payments.",
      tech: ["Flutter", "Google Maps", "PayPal API"],
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop"
    },
    {
      title: "Fashion E-Store",
      category: "ecommerce",
      description: "Luxury fashion e-commerce with AR try-on and personalized recommendations.",
      tech: ["React", "Three.js", "AWS", "Redis"],
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop"
    },
    {
      title: "Financial Dashboard UI",
      category: "design",
      description: "Modern UI/UX design for fintech application with complex data visualization.",
      tech: ["Figma", "Prototyping", "User Testing"],
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&auto=format&fit=crop"
    }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen pt-20">
      <SEO 
        title="Our Portfolio - Success Stories & Case Studies | WebDesino"
        description="View WebDesino's portfolio of successful web development, mobile app, and design projects. See how we've helped businesses transform their digital presence."
        keywords="portfolio, case studies, web development projects, mobile app projects, design showcase"
      />
      
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary-foreground">
            Our Portfolio
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto">
            Explore our successful projects and see how we've helped businesses achieve their goals
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-background border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 animate-fade-in">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setActiveFilter(category)}
                variant={activeFilter === category ? "default" : "outline"}
                className={`capitalize ${
                  activeFilter === category 
                    ? "hero-gradient text-primary-foreground" 
                    : "hover:border-primary"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button 
                      variant="secondary" 
                      className="shadow-lg"
                    >
                      <ExternalLink className="mr-2" /> View Project
                    </Button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 accent-gradient">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-accent-foreground">
            Let's Create Something Amazing Together
          </h2>
          <p className="text-xl text-accent-foreground/90 mb-8 max-w-2xl mx-auto">
            Ready to start your project? Get in touch and let's bring your vision to life.
          </p>
          <Button 
            size="lg" 
            className="bg-background text-foreground hover:bg-background/90 hover:scale-105 transition-all shadow-elegant px-8 py-6 text-lg"
          >
            Start Your Project
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
