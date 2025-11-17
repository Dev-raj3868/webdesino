import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Heart, Lightbulb, Users, Award, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import aboutTeam from "@/assets/about-team.jpg";

const About = () => {
  const values = [
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Client-Focused",
      description: "Your success is our success. We prioritize understanding and exceeding client expectations."
    },
    {
      icon: <Lightbulb className="w-12 h-12" />,
      title: "Innovation",
      description: "We embrace cutting-edge technologies and creative solutions to stay ahead."
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Collaboration",
      description: "We believe in transparent communication and working together as partners."
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: "Excellence",
      description: "We're committed to delivering high-quality work that makes a real impact."
    }
  ];

  const stats = [
    { number: "10+", label: "Years in Business" },
    { number: "500+", label: "Projects Completed" },
    { number: "200+", label: "Satisfied Clients" },
    { number: "50+", label: "Team Members" }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary-foreground">
            About WebDesino
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto">
            We're a passionate team of designers, developers, and digital strategists committed to creating exceptional digital experiences
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="animate-fade-in-left">
              <img 
                src={aboutTeam} 
                alt="WebDesino Team" 
                className="rounded-2xl shadow-elegant hover:shadow-hover transition-all duration-500"
              />
            </div>
            <div className="animate-fade-in-right space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-10 h-10 text-primary" />
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Mission</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To empower businesses with innovative digital solutions that drive growth, enhance user experiences, and create lasting value. We strive to be more than just a service provider – we aim to be a trusted partner in your digital transformation journey.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="w-10 h-10 text-accent" />
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Vision</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be the leading digital innovation partner, recognized for excellence in design, development, and strategic thinking. We envision a future where every business can leverage technology to achieve extraordinary results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="p-8 text-center hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-primary mb-4 flex justify-center group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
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

      {/* Team Members Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experienced leaders driving innovation and excellence in digital solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              { name: "Sarah Johnson", role: "CEO & Founder", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" },
              { name: "Michael Chen", role: "Lead Developer", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" },
              { name: "Emily Rodriguez", role: "UX/UI Designer", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" },
              { name: "David Kumar", role: "Marketing Director", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" },
            ].map((member, index) => (
              <Card key={index} className="group overflow-hidden hover:shadow-hover transition-all duration-500 hover:-translate-y-2 animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="relative overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Culture */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Join Our Growing Team
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              We're always looking for talented individuals who share our passion for innovation and excellence. If you're ready to make an impact and grow your career in a dynamic environment, we'd love to hear from you.
            </p>
            <Button 
              size="lg" 
              className="hero-gradient text-primary-foreground hover:shadow-hover transition-all hover:scale-105 px-8 py-6 text-lg"
              asChild
            >
              <Link to="/contact">Get In Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
