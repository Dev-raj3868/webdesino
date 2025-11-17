import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Code, Smartphone, TrendingUp, Palette, Users, Award } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Home = () => {
  const section1 = useScrollAnimation();
  const section2 = useScrollAnimation();
  const section3 = useScrollAnimation();
  const section4 = useScrollAnimation();
  const section5 = useScrollAnimation();
  const section6 = useScrollAnimation();
  const section7 = useScrollAnimation();
  const section8 = useScrollAnimation();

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

      {/* Trusted Brands Section */}
      <section 
        ref={section1.ref as React.RefObject<HTMLElement>}
        className={`py-16 bg-primary transition-all duration-1000 ${
          section1.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary-foreground animate-fade-in">
            Trusted by Leading Brands
          </h2>
          <div className="flex overflow-hidden">
            <div className="flex animate-scroll gap-12 items-center">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex-shrink-0 bg-background/10 backdrop-blur-sm rounded-xl p-6 w-48 h-32 flex items-center justify-center border border-primary-foreground/20 hover:border-primary-foreground/40 transition-all hover:scale-105">
                  <div className="w-full h-full bg-gradient-to-br from-accent/20 to-primary-foreground/20 rounded-lg" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Web Design Company Section */}
      <section 
        ref={section2.ref as React.RefObject<HTMLElement>}
        className={`py-20 bg-background transition-all duration-1000 ${
          section2.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <p className="text-primary font-semibold mb-2 uppercase tracking-wider">OPTIMIZE YOUR MARKETING</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Web Design And Development Company In Delhi
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At our <strong>web design and development company in Delhi</strong>, we focus on attracting new customers through responsive, user-friendly websites tailored to your audience. Our digital marketing strategies—SEO, social media, and targeted ads—drive traffic and convert visitors into loyal customers. By analyzing market trends and customer behavior, we craft personalized solutions that help grow your business and build lasting relationships.
              </p>
            </div>
            <div className="animate-fade-in-right">
              <div className="relative h-96 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-accent/30 to-primary/30 rounded-xl" />
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mt-20">
            <div className="order-2 lg:order-1 animate-fade-in-left">
              <div className="relative h-96 bg-gradient-to-br from-accent/10 to-primary/10 rounded-2xl p-8 flex items-center justify-center">
                <div className="w-full h-full bg-gradient-to-br from-primary/30 to-accent/30 rounded-xl" />
              </div>
            </div>
            <div className="order-1 lg:order-2 animate-fade-in-right">
              <p className="text-primary font-semibold mb-2 uppercase tracking-wider">DIGITAL MARKETING</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Web Development Company In Delhi
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                In today's digital age, having a strong online presence is key to reaching a wider audience and driving growth. As a top web development company in Delhi, we combine digital marketing and web solutions to boost brand visibility, engage customers, and increase conversions, helping you stay ahead in a competitive market.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose WebDesino Section */}
      <section 
        ref={section3.ref as React.RefObject<HTMLElement>}
        className={`py-20 bg-muted/30 transition-all duration-1000 ${
          section3.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Why Choose WebDesino as Your Web Development Company in Delhi?
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              At <strong>WebDesino</strong>, we deliver professional web development and digital marketing solutions that help businesses in Delhi NCR grow faster. With SEO-optimized websites, timely delivery, and award-winning strategies, we ensure your online presence stands out in a competitive market.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: "✓", 
                title: "Proven Results", 
                desc: "Trusted by businesses across Delhi NCR with measurable growth in traffic, leads, and sales.",
                link: "Learn more"
              },
              { 
                icon: "✓", 
                title: "Timely Delivery", 
                desc: "We respect deadlines and deliver fully tested, functional websites on time, every time.",
                link: "Get started today."
              },
              { 
                icon: "✓", 
                title: "Award Winning", 
                desc: "Recognized for professional work and high-quality digital solutions that set industry benchmarks.",
                link: "See why clients choose us."
              },
              { 
                icon: "✓", 
                title: "Highest Rankings in Delhi", 
                desc: "Our SEO-first approach ensures your business ranks on top of Google searches in Delhi NCR.",
                link: "Check our SEO services."
              },
              { 
                icon: "✓", 
                title: "SEO-Optimized Websites", 
                desc: "Every site we build is mobile-friendly, fast-loading, and built to perform on Google search.",
                link: "Explore our web design."
              },
              { 
                icon: "✓", 
                title: "24/7 Support", 
                desc: "Our dedicated team is available round the clock for maintenance, updates, and assistance.",
                link: "Contact us now."
              }
            ].map((item, index) => (
              <Card
                key={index}
                className="p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in group cursor-pointer border-primary/20 hover:border-primary"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl text-primary mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {item.desc}
                </p>
                <a href="#" className="text-primary font-semibold hover:underline">
                  {item.link}
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section 
        ref={section4.ref as React.RefObject<HTMLElement>}
        className={`py-20 bg-background transition-all duration-1000 ${
          section4.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Industries We Serve
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              At <strong>WebDesino</strong>, we deliver tailor-made websites and digital solutions for businesses across multiple industries. From real estate and ecommerce to healthcare, startups, and education, we build SEO-optimized websites that generate leads, boost sales, and build trust.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { emoji: "🏠", title: "Real Estate", desc: "High-performance real estate websites with property listings, lead forms, and SEO-ready structures.", link: "View Example – Land Sathi" },
              { emoji: "🎈", title: "Agencies & Startups", desc: "Conversion-focused websites for startups and agencies to build credibility and attract clients.", link: "View Example – Ambassador Perk" },
              { emoji: "🎓", title: "Education & Training", desc: "Online learning platforms and coaching institute websites with student-friendly navigation.", link: "View Example – ProSkills Hub" },
              { emoji: "🏥", title: "Healthcare & Clinics", desc: "Trusted healthcare websites for hospitals, clinics, and medical suppliers with appointment booking.", link: "View Example – Mentok Healthcare" },
              { emoji: "🛒", title: "Ecommerce & Retail", desc: "Ecommerce websites with integrated payments, modern UI, and optimized product catalogs.", link: "View Example – Buy Khari Baoli" },
              { emoji: "🚀", title: "Small Businesses", desc: "Affordable, professional websites for SMEs and local businesses to boost online presence.", link: "View Example – Book Buzzz" },
              { emoji: "💼", title: "Corporate & SaaS", desc: "Corporate and SaaS websites with clean UI, secure integrations, and lead generation systems.", link: "View Example – CS Hub" },
              { emoji: "👗", title: "Fashion & Lifestyle", desc: "Stylish, modern websites for fashion, lifestyle, and wellness brands with ecommerce features.", link: "View Example – Nourish Mantra" },
              { emoji: "💎", title: "Freelance & Talent Platforms", desc: "Dynamic platforms for talent acquisition, freelance gigs, and creative marketplaces.", link: "View Example – Site Karo" }
            ].map((industry, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in group cursor-pointer border-primary/10 hover:border-primary/30"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {industry.emoji}
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {industry.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {industry.desc}
                </p>
                <a href="#" className="text-primary font-semibold text-sm hover:underline">
                  {industry.link}
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section 
        ref={section5.ref as React.RefObject<HTMLElement>}
        className={`py-20 bg-muted/30 transition-all duration-1000 ${
          section5.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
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
      <section 
        ref={section6.ref as React.RefObject<HTMLElement>}
        className={`py-20 accent-gradient overflow-hidden transition-all duration-1000 ${
          section6.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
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

      {/* Portfolio & Case Studies */}
      <section 
        ref={section7.ref as React.RefObject<HTMLElement>}
        className={`py-20 bg-background transition-all duration-1000 ${
          section7.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Portfolio & Case Studies
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              At <strong>WebDesino</strong>, we help brands transform their online presence with proven website development and digital marketing strategies. Here are some real client success stories that highlight our expertise.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: "📚",
                title: "BookBuzzz",
                desc: "When BookBuzzz approached us, their website and marketplace sales were nearly zero. After just 3 months of SEO, marketing, and website optimization, they now generate ₹25,00,000+ monthly sales across website and marketplaces.",
                links: ["View Website →", "Read Case Study →"]
              },
              {
                icon: "🎯",
                title: "LuckyNutra",
                desc: "When LuckyNutra came to us, they had only ₹3,000/month sales on website and 0 on marketplaces. Within 2 months, with our SEO & performance marketing strategies, they now generate ₹10,00,000+ monthly sales.",
                links: ["View Website →", "Read Case Study →"]
              },
              {
                icon: "🌾",
                title: "BuyKhariBaoli",
                desc: "BuyKhariBaoli started with only ₹30,000/month sales from their website. After implementing our SEO campaigns and optimizing user experience, they now achieve ₹6,00,000/month in sales directly from the website.",
                links: ["View Website →", "Read Case Study →"]
              },
              {
                icon: "🎓",
                title: "Meritshot",
                desc: "Meritshot partnered with us for a focused SEO strategy. Within 2 months, we ranked their website on highly competitive global keywords such as \"Investment Banking Course\", driving significant worldwide visibility and student enrollments.",
                links: ["View Website →", "Read Case Study →"]
              }
            ].map((project, index) => (
              <Card
                key={index}
                className="p-8 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl mb-4">{project.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">{project.title}</h3>
                <p className="text-muted-foreground mb-6">{project.desc}</p>
                <div className="flex gap-4 flex-wrap">
                  {project.links.map((link, i) => (
                    <a key={i} href="#" className={`font-semibold hover:underline ${i === 0 ? 'text-primary' : 'text-accent'}`}>
                      {link}
                    </a>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Local SEO Section */}
      <section 
        ref={section8.ref as React.RefObject<HTMLElement>}
        className={`py-20 bg-muted/30 transition-all duration-1000 ${
          section8.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Your Local Web Development Company in Delhi NCR
            </h2>
            <p className="text-xl text-muted-foreground max-w-5xl mx-auto mb-8">
              At <strong>WebDesino</strong>, we are proud to be the trusted <strong>local web development and digital marketing company in Delhi NCR</strong>. We help businesses across <strong>Dwarka, Uttam Nagar, Bawana, Karol Bagh, Kalkaji, Govindpuri, Kamla Nagar, Shakti Nagar, Civil Lines, Rajouri Garden, Sabzi Mandi, and Krishan Vihar</strong> establish a strong digital presence.
            </p>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto mb-8">
              Whether you run a small shop, a clinic, a real estate agency, or an ecommerce brand, our <strong>SEO-optimized websites and marketing strategies</strong> ensure higher visibility, more leads, and improved conversions. We focus on <strong>Google Maps SEO</strong> and hyperlocal strategies so your business shows up when customers in your neighborhood search online.
            </p>
          </div>

          <div className="bg-card rounded-xl p-8 mb-8 shadow-lg">
            <p className="text-center text-muted-foreground mb-6">
              Explore our dedicated Google Business Profiles to see how we serve your area:
            </p>
            <ul className="space-y-3 max-w-2xl mx-auto">
              <li className="flex items-center gap-3">
                <span className="text-primary text-xl">📍</span>
                <a href="#" className="text-primary font-semibold hover:underline">Krishan Vihar & Nearby Areas</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary text-xl">📍</span>
                <a href="#" className="text-primary font-semibold hover:underline">Uttam Nagar & Nearby Areas</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary text-xl">📍</span>
                <a href="#" className="text-primary font-semibold hover:underline">Kamla Nagar & Nearby Areas</a>
              </li>
            </ul>
          </div>

          <p className="text-center text-muted-foreground mb-8">
            By combining <strong>modern design, technical expertise, and local SEO strategies</strong>, we ensure your business ranks higher in Delhi NCR searches and attracts the right customers from your neighborhood.
          </p>

          <div className="text-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all hover:scale-105">
              Get a Free Consultation →
            </Button>
          </div>
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Latest Blogs on Web Development in Delhi
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              Stay updated with insights from <strong>WebDesino</strong>. Our latest blogs focus on <strong>local web development in Delhi NCR</strong>, SEO strategies, and digital marketing growth. Explore how businesses in <strong>Moti Nagar, Janakpuri, Rajouri Garden</strong>, and beyond are transforming their online presence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Best Web Developer in Moti Nagar – Why Local Matters",
                desc: "Discover why hiring a local web developer in Moti Nagar helps businesses grow faster with SEO-friendly websites and personalized support."
              },
              {
                title: "Best Web Developer in Janakpuri Delhi",
                desc: "Learn how our web development services in Janakpuri Delhi are helping small businesses create modern, fast, and SEO-optimized websites."
              },
              {
                title: "Best Web Developer in Rajouri Garden Delhi",
                desc: "Find out how businesses in Rajouri Garden Delhi are boosting online sales with SEO-driven website design and digital marketing."
              }
            ].map((blog, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-xl font-bold mb-3 text-foreground">{blog.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm">{blog.desc}</p>
                <a href="#" className="text-primary font-semibold hover:underline">
                  Read More →
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Company Stats */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Trusted Web Development Company in Delhi NCR
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              At <strong>WebDesino</strong>, we are trusted by <strong>50+ clients across Delhi NCR</strong> for delivering modern websites, SEO strategies, and digital marketing solutions. Recognized by global leaders like <strong>Google, WordPress, Shopify, SEMRush</strong>, and <strong>DesignRush</strong>, we ensure every project is SEO-optimized, professional, and result-driven.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mb-12">
            {[
              { number: "50+", label: "Happy Clients" },
              { number: "100+", label: "Projects Delivered" },
              { number: "10+", label: "Global Certifications" }
            ].map((stat, index) => (
              <div key={index} className="text-center animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-8 flex-wrap">
            {[1, 2, 3, 4, 5].map((_, i) => (
              <div key={i} className="w-20 h-20 bg-background rounded-lg flex items-center justify-center shadow-md hover:shadow-lg transition-all hover:scale-110">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SaaS Process Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <p className="text-accent font-semibold mb-2 uppercase tracking-wider">OPTIMIZE YOUR MARKETING</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Take Control Of Your Business Processes With Our SaaS
            </h2>
            <p className="text-xl opacity-90 max-w-5xl mx-auto">
              Streamline your business operations with our tailored SaaS solutions. Our platforms offer seamless integration and user-friendly interfaces, allowing you to manage tasks and optimize workflows efficiently. With real-time insights, customizable features, and scalable options, our tools empower you to stay ahead in a competitive market. Focus on your core business while we handle the digital complexities, ensuring smooth and sustainable growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
            {[
              { num: "01", title: "Signup" },
              { num: "02", title: "Choose A Plan" },
              { num: "03", title: "Implementation" },
              { num: "04", title: "Final Result" }
            ].map((step, index) => (
              <Card
                key={index}
                className="p-8 bg-primary-foreground/10 backdrop-blur-sm border-2 border-primary-foreground/20 hover:border-primary-foreground/40 transition-all duration-300 hover:-translate-y-2 animate-fade-in group cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-6xl font-bold text-accent mb-4 group-hover:scale-110 transition-transform">
                  {step.num}
                </div>
                <h3 className="text-2xl font-bold text-primary-foreground">
                  {step.title}
                </h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Consultation CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Boost Your Online Growth with Free SEO Consultation
            </h2>
            <p className="text-xl opacity-90 max-w-4xl mx-auto mb-8">
              At <strong>WebDesino</strong>, we help businesses in Delhi NCR and across India achieve higher Google rankings, more leads, and better conversions. Book your free consultation or request a website audit today to discover how we can transform your digital presence.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 transition-all hover:scale-105">
              📞 Book Free 30-Minute SEO Consultation
            </Button>
            <Button size="lg" variant="outline" className="bg-background/10 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 py-6 transition-all hover:scale-105">
              🔧 Request a Free Website Audit
            </Button>
          </div>
        </div>
      </section>

      {/* SEO Audit Tool */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Free Website SEO Audit Tool
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
              Enter your website URL and we'll generate a quick SEO audit using <strong className="text-primary">Google PageSpeed Insights</strong>. Get insights on <strong>performance, mobile optimization, and SEO readiness</strong>.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="flex gap-4">
              <input 
                type="url" 
                placeholder="Enter your website URL" 
                className="flex-1 px-6 py-4 rounded-lg border-2 border-primary/20 focus:border-primary focus:outline-none text-lg"
              />
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 transition-all hover:scale-105">
                Run SEO Audit
              </Button>
            </div>
            <p className="text-center text-muted-foreground mt-6">
              Enter your website URL below and get an instant SEO analysis including <strong>speed, meta tags, mobile optimization, and ranking opportunities</strong>. This free SEO audit helps businesses across Delhi NCR & India identify growth opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Service Areas Map - Placeholder */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Service Areas Across Delhi NCR
            </h2>
            <p className="text-xl opacity-90 max-w-4xl mx-auto">
              At <strong>WebDesino</strong>, we proudly serve businesses in <strong>Uttam Nagar, Kamla Nagar, Krishan Vihar, Karol Bagh, Hauz Khas, and DLF Camellias</strong>. Click on the map pins or buttons below to explore our <strong>Google Business Profiles</strong> and see how we help businesses grow with SEO, websites, and digital marketing.
            </p>
          </div>

          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 mb-8 min-h-[400px] flex items-center justify-center border-2 border-primary-foreground/20">
            <p className="text-2xl text-center opacity-70">Interactive Map Placeholder</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {["Uttam Nagar", "Kamla Nagar", "Krishan Vihar", "Karol Bagh", "Hauz Khas", "DLF Camellias"].map((area, i) => (
              <Button 
                key={i}
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground transition-all hover:scale-105"
              >
                📍 {area}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Client Reviews */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              ⭐ Client Reviews – Web Development & SEO Services in Delhi NCR
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                stars: 5,
                text: "WebDesino developed our website and app with a clean, SEO-friendly design. We saw instant growth in web development in Delhi searches.",
                author: "Siddhi Agarwal"
              },
              {
                stars: 5,
                text: "Their local SEO services in Uttam Nagar boosted our calls and lead generation by 3x. Very professional and reliable team.",
                author: "Mansi Agarwal"
              },
              {
                stars: 5,
                text: "They fixed our technical SEO issues and rebuilt our site. Now we rank higher for SEO services in Karol Bagh and get more quality leads.",
                author: "Tanvi Mehta"
              },
              {
                stars: 5,
                text: "Our eCommerce store is performing 5x better after WebDesino's digital marketing in Delhi NCR. Excellent ROI and reporting.",
                author: "Hardisha Kaur"
              },
              {
                stars: 5,
                text: "We hired them for website development in Krishan Vihar and saw our monthly sales jump from 30k to over 6 lakhs. Amazing!",
                author: "Rajesh Sharma"
              },
              {
                stars: 5,
                text: "Our coaching institute's admissions doubled after WebDesino's education SEO strategies in Delhi. Highly recommended.",
                author: "Priya Malhotra"
              }
            ].map((review, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-accent text-2xl mb-3">
                  {"⭐".repeat(review.stars)}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{review.text}"</p>
                <p className="text-foreground font-semibold">— {review.author}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Rankings Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              🚀 Why WebDesino Ranks #1 for Web Development & SEO in Delhi NCR
            </h2>
            <p className="text-xl opacity-90 max-w-5xl mx-auto mb-8">
              At <strong>WebDesino</strong>, we are recognized as the <strong>leading web development and SEO company in Delhi NCR</strong>. Our unmatched combination of <strong>authority, proven client results, case studies, local SEO strategies, free tools, and resources</strong> ensures that our campaigns consistently dominate Google search results.
            </p>
            <p className="text-lg opacity-90 max-w-4xl mx-auto">
              This is why <strong>WebDesino</strong> ranks at the top for high-value keywords like <em>"Web Development in Delhi"</em> and also achieves visibility for <strong>local + service searches</strong> that bring real clients and measurable sales.
            </p>
          </div>

          <div className="mb-12 animate-fade-in">
            <h3 className="text-3xl font-bold text-center mb-8 text-accent">
              🏆 Keywords We Consistently Rank For:
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                "⭐ Web Developer in Uttam Nagar",
                "⭐ SEO Services in Kamla Nagar",
                "⭐ Digital Marketing in Karol Bagh",
                "⭐ Website Development in Krishan Vihar",
                "⭐ Ecommerce Development in Delhi NCR",
                "⭐ Local SEO Agency for Delhi Businesses"
              ].map((keyword, i) => (
                <div 
                  key={i}
                  className="bg-primary-foreground/10 backdrop-blur-sm border-2 border-primary-foreground/20 rounded-lg p-6 hover:border-primary-foreground/40 transition-all hover:-translate-y-1"
                >
                  <p className="text-lg font-semibold">{keyword}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center text-xl opacity-90 max-w-5xl mx-auto mb-8">
            These achievements are the result of our <strong>data-driven strategies and deep expertise</strong>. Businesses across Delhi NCR trust WebDesino because we don't just build <strong>beautiful websites</strong> — we deliver solutions that <strong>rank on Google, generate leads, and scale revenue</strong>.
          </p>

          <div className="text-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 transition-all hover:scale-105">
              📞 TALK TO DELHI'S #1 WEB DEVELOPMENT AGENCY
            </Button>
          </div>
        </div>
      </section>

      {/* Client Results Stats */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Our Client Results Speak for Themselves
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              At <strong>WebDesino</strong>, we've helped businesses across Delhi NCR generate <strong>₹6.3 Crore+ in combined online sales</strong> through SEO, web development, and digital marketing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { number: "₹6.3 Cr+", label: "Sales Generated for Clients" },
              { number: "100+", label: "Happy Clients" },
              { number: "100+", label: "Projects Completed" }
            ].map((stat, index) => (
              <div key={index} className="text-center animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Industries */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Strategic Solutions for Diverse Industries
            </h2>
            <p className="text-xl text-muted-foreground">
              Touching every possible industry to serve
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { emoji: "✈️", title: "Immigration" },
              { emoji: "🛒", title: "E-commerce" },
              { emoji: "💻", title: "IT & Software" },
              { emoji: "⚖️", title: "Legal & Compliance" },
              { emoji: "🏥", title: "Health & Wellness" },
              { emoji: "🏆", title: "NGO / Nonprofit" },
              { emoji: "🌱", title: "Agriculture / Agritech" },
              { emoji: "👕", title: "Fashion & Apparel" },
              { emoji: "💎", title: "Recruitment & HR" },
              { emoji: "✈️", title: "Travel / Hospitality" },
              { emoji: "🏠", title: "Real Estate & Property" },
              { emoji: "💰", title: "Finance & Fintech" },
              { emoji: "📊", title: "Business & Consulting" },
              { emoji: "🚚", title: "Logistics & Supply Chain" },
              { emoji: "📚", title: "EdTech / Education" },
              { emoji: "💼", title: "Portfolio / Investments" },
              { emoji: "🏨", title: "Hotels & Resorts" },
              { emoji: "☁️", title: "SaaS / Cloud" },
              { emoji: "📱", title: "Mobile Apps / Software Products" },
              { emoji: "📢", title: "Digital Marketing / Advertising" },
              { emoji: "🏗️", title: "Construction & Infrastructure" },
              { emoji: "⚙️", title: "Manufacturing / Industry" },
              { emoji: "🔋", title: "Energy & Utilities" },
              { emoji: "💊", title: "Pharma / Chemical" }
            ].map((industry, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 animate-fade-in group cursor-pointer text-center"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {industry.emoji}
                </div>
                <h3 className="text-sm font-bold text-foreground">
                  {industry.title}
                </h3>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="hero-gradient text-primary-foreground hover:shadow-hover transition-all hover:scale-105">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Find a team of digital marketers you can rely on. Every day, we build trust through communication, transparency, and results.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "01. What makes WebDesino the best web development company in Delhi NCR?",
                a: "WebDesino stands out for delivering SEO-friendly, fast-loading, and mobile-responsive websites tailored for businesses in Delhi NCR. With proven case studies and results-driven strategies, we ensure maximum ROI for our clients."
              },
              {
                q: "02. Do you provide local SEO services for areas like Uttam Nagar, Karol Bagh, Kamla Nagar, and Krishan Vihar?",
                a: "Yes, our local SEO packages are customized for businesses in Delhi NCR areas such as Uttam Nagar, Karol Bagh, Kamla Nagar, and Krishan Vihar. We help local shops, startups, and enterprises rank higher on Google Maps and local search."
              },
              {
                q: "03. How long does it take to see results from SEO with WebDesino?",
                a: "SEO is a long-term strategy. Most clients see visible improvements in keyword rankings and website traffic within 2–3 months, while significant ROI typically comes in 4–6 months with consistent efforts."
              }
            ].map((faq, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-elegant transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-lg font-bold text-foreground mb-3">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Meet Our Expert Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Talented professionals dedicated to bringing your digital vision to life
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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

      {/* Why Choose Us - Final CTA */}
      <section className="py-20 bg-muted/30">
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
