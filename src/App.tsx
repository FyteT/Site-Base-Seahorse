import { useEffect } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Compass,
  Map,
  MessageCircle,
  CameraIcon,
  Mail,
  Phone,
  MapPin,
  Globe,
  Users,
  Star,
  Shield,
  Camera,
} from "lucide-react";

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function Navbar() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <div
          data-testid="nav-logo"
          className="font-serif text-2xl font-bold tracking-tight text-primary flex items-center gap-2 cursor-pointer"
          onClick={() => scrollTo("hero")}
        >
          <Compass className="w-6 h-6" />
          Trips Agency
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
          <button
            data-testid="nav-services"
            onClick={() => scrollTo("services")}
            className="text-secondary hover:text-primary transition-colors"
          >
            Services
          </button>
          <button
            data-testid="nav-destinations"
            onClick={() => scrollTo("gallery")}
            className="text-secondary hover:text-primary transition-colors"
          >
            Destinations
          </button>
          <button
            data-testid="nav-contact"
            onClick={() => scrollTo("contacts")}
            className="bg-primary text-white px-5 py-2 rounded-full hover:bg-primary/90 transition-colors"
          >
            Get a Quote
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/images/photo-1.png"
          alt="Travel destination"
          className="w-full h-full object-cover scale-105 transform-gpu transition-transform duration-[20s] hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-20">
        <div className="reveal space-y-6">
          <span className="inline-block py-1 px-4 rounded-full bg-primary text-white text-sm font-semibold tracking-widest uppercase mb-4">
            Professional Travel Agency
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white font-bold leading-tight text-balance">
            Your journey,{" "}
            <span className="text-primary italic">crafted</span> to perfection.
          </h1>
          <p className="mt-8 text-lg md:text-xl text-white max-w-2xl mx-auto font-sans leading-relaxed">
            We design bespoke travel experiences for individuals, couples, and
            corporate groups. From exotic escapes to seamless business travel —
            every detail handled.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              data-testid="hero-cta-primary"
              size="lg"
              className="rounded-full px-8 h-14 text-base bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30 transition-all hover:scale-105"
              onClick={() =>
                document
                  .getElementById("contacts")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Plan My Trip
            </Button>
            <Button
              data-testid="hero-cta-secondary"
              size="lg"
              variant="outline"
              className="rounded-full px-8 h-14 text-base bg-white text-secondary hover:bg-white/90 transition-all hover:scale-105"
              onClick={() =>
                document
                  .getElementById("gallery")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Destinations
            </Button>
          </div>
        </div>
      </div>

    </section>
  );
}

function Services() {
  const services = [
    {
      icon: Globe,
      title: "Custom Itineraries",
      description:
        "Fully tailored travel plans built around your schedule, interests, and budget. No two trips are alike.",
    },
    {
      icon: Users,
      title: "Group & Corporate Travel",
      description:
        "Effortless coordination for team retreats, incentive travel, and large group experiences worldwide.",
    },
    {
      icon: Star,
      title: "Luxury Experiences",
      description:
        "Private charters, boutique hotels, exclusive access, and white-glove service from start to finish.",
    },
    {
      icon: Shield,
      title: "Full Trip Protection",
      description:
        "Travel insurance, 24/7 support, and emergency assistance so you travel with complete peace of mind.",
    },
  ];

  return (
    <section id="services" className="py-32 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal mb-20 text-center">
          <span className="inline-block py-1 px-4 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-widest uppercase mb-4">
            What We Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-6">
            Travel services built around you
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            From the first inquiry to the flight home, we manage every detail so
            you focus on the experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              data-testid={`service-card-${i}`}
              className="reveal group bg-card border border-border rounded-2xl p-8 hover:border-primary/40 hover:shadow-lg transition-all duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-bold text-secondary mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const images = [
    {
      src: "/images/photo-2.png",
      alt: "Europe",
      span: "row-span-2 col-span-1 md:col-span-1",
    },
    {
      src: "/images/photo-3.png",
      alt: "Patagonia",
      span: "col-span-1 md:col-span-2",
    },
    {
      src: "/images/photo-4.png",
      alt: "Southwest USA",
      span: "row-span-2 col-span-1 md:col-span-1",
    },
    {
      src: "/images/photo-5.png",
      alt: "Southeast Asia",
      span: "col-span-1 md:col-span-1",
    },
    {
      src: "/images/photo-6.png",
      alt: "Tuscany",
      span: "col-span-1 md:col-span-2",
    },
    {
      src: "/images/photo-7.png",
      alt: "Africa",
      span: "row-span-2 col-span-1 md:col-span-1",
    },
    {
      src: "/images/photo-8.png",
      alt: "The Alps",
      span: "col-span-1 md:col-span-2",
    },
  ];

  return (
    <section id="gallery" className="py-32 bg-muted relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="reveal mb-20 flex flex-col items-center text-center">
          <span className="inline-block py-1 px-4 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-widest uppercase mb-4">
            Our Destinations
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-6">
            The world is our portfolio
          </h2>
          <p className="text-muted-foreground max-w-xl text-lg">
            We have organized trips to over 80 countries. Here is a glimpse of
            the destinations we know and love.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px]">
          {images.map((img, i) => (
            <div
              key={i}
              data-testid={`gallery-image-${i}`}
              className={`reveal overflow-hidden rounded-2xl relative group cursor-pointer ${img.span}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transform-gpu transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-white font-semibold text-sm tracking-wider uppercase">
                    {img.alt}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contacts() {
  return (
    <section
      id="contacts"
      className="py-32 bg-secondary text-secondary-foreground relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="reveal mb-16 text-center">
          <span className="inline-block py-1 px-4 rounded-full bg-primary text-white text-sm font-semibold tracking-widest uppercase mb-4">
            Contact Us
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Ready to start planning?
          </h2>
          <p className="text-white text-lg max-w-xl mx-auto">
            Our travel consultants are available Monday–Friday, 9am–6pm. Tell us
            where you want to go — we'll handle the rest.
          </p>
        </div>

        <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <div className="space-y-5">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "hello@tripsagency.com",
                  href: "mailto:hello@tripsagency.com",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+1 (800) 874-7746",
                  href: "tel:+18008747746",
                },
                {
                  icon: MapPin,
                  label: "Office",
                  value: "350 5th Avenue, New York, NY 10118",
                  href: "#",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  data-testid={`contact-${item.label.toLowerCase()}`}
                  href={item.href}
                  className="flex items-center gap-5 text-white hover:text-primary transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-white text-xs uppercase tracking-widest mb-0.5 opacity-60">
                      {item.label}
                    </p>
                    <p className="text-base font-medium">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex gap-3 pt-4">
              <a
                data-testid="social-instagram"
                href="#"
                className="w-11 h-11 rounded-xl border border-white flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all"
              >
                <Camera className="w-4 h-4" />
              </a>
              <a
                data-testid="social-MessageCircle"
                href="#"
                className="w-11 h-11 rounded-xl border border-white flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <h3 className="text-2xl font-serif font-bold text-secondary mb-2">
              Request a Quote
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              We'll get back to you within 24 hours.
            </p>
            <div className="space-y-4">
              <Input
                data-testid="contact-input-name"
                placeholder="Full Name"
                className="bg-muted border-border focus-visible:ring-primary h-12"
              />
              <Input
                data-testid="contact-input-email"
                placeholder="Business Email"
                type="email"
                className="bg-muted border-border focus-visible:ring-primary h-12"
              />
              <Input
                data-testid="contact-input-destination"
                placeholder="Destination (e.g. Japan, Italy, Safari)"
                className="bg-muted border-border focus-visible:ring-primary h-12"
              />
              <Textarea
                data-testid="contact-input-message"
                placeholder="Tell us about your trip — dates, group size, preferences..."
                className="bg-muted border-border focus-visible:ring-primary min-h-[110px] resize-none"
              />
              <Button
                data-testid="contact-submit"
                className="w-full h-12 text-base rounded-xl bg-secondary hover:bg-secondary/90 text-white"
              >
                Send Request
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-background py-12 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-serif text-xl font-bold text-primary flex items-center gap-2">
          <Compass className="w-5 h-5" /> Trips Agency
        </div>
        <p className="text-muted-foreground text-sm text-center">
          2026 Trips Agency. All rights reserved. Licensed travel consultants.
        </p>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  useReveal();

  return (
    <TooltipProvider>
      <div className="min-h-[100dvh] w-full bg-background font-sans overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Gallery />
          <Contacts />
        </main>
        <Footer />
      </div>
    </TooltipProvider>
  );
}

export default App;
