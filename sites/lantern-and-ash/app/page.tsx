"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  Star,
  Navigation,
  MapPin,
  Phone,
  Clock,
  ChefHat,
  Utensils,
  Truck,
  Calendar,
  MessageCircle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Quote,
  Award,
  ShieldCheck,
  Heart,
  X,
  Menu as MenuIcon,
  CheckCircle2,
  Flame,
  Droplets,
  Leaf,
  Sparkles,
} from "lucide-react";

// ============================================================
// SAMPLE DATA - fictional restaurant for a concept demo
// ============================================================
const BUSINESS = {
  name: "Lantern & Ash",
  category: "Chinese Restaurant",
  address: "Sample address, Riyadh, Saudi Arabia",
  phone: "+966 5X XXX XXXX",
  hours: "Open · Closes 1 AM",
  services: ["Dine-in", "Takeaway", "No-contact delivery"],
  features: ["Premium Location", "Social Dining", "Late Night Dining"],
  signatureDishes: [
    { name: "Xiao Long Bao", desc: "Handcrafted soup dumplings with rich, savory broth" },
    { name: "Crispy Duck", desc: "Golden-crispy skin with tender, flavorful meat" },
    { name: "Chicken Sweet & Sour", desc: "Classic balance of tangy and sweet perfection" },
  ],
  keywords: ["welcoming staff", "tasty", "friendly", "attentive", "quality", "presentation", "warm hospitality"],
  testimonials: [
    {
      name: "Guest name",
      rating: 5,
      text: "Sample review text. A guest's comment about the food and service would go here.",
      time: "Placeholder",
      sample: true,
    },
    {
      name: "Guest name",
      rating: 5,
      text: "Sample review text. A guest's comment about the atmosphere would go here.",
      time: "Placeholder",
      sample: true,
    },
  ],
  competitiveAdvantages: [
    "Friendly, attentive table service",
    "Central Riyadh location",
    "Late-night dining until 1 AM",
    "Attention to food presentation & quality",
    "Multiple service options: Dine-in, Takeaway & No-contact Delivery",
  ],
  faqs: [
    {
      q: "Where is Lantern & Ash located?",
      a: "This is a concept demo, so there is no real location. A live site would show the restaurant's address and opening hours here.",
    },
    {
      q: "Do you offer delivery or takeaway?",
      a: "Yes! We offer dine-in, takeaway, and no-contact delivery services. Enjoy our signature dishes from the comfort of your home or office in Riyadh.",
    },
    {
      q: "What are your most popular dishes?",
      a: "Our signature dishes are Xiao Long Bao (soup dumplings), Crispy Duck, and Chicken Sweet & Sour. Each dish is prepared with attention to authentic flavors and beautiful presentation.",
    },
    {
      q: "Do I need a reservation?",
      a: "Reservations are recommended, especially during peak dining hours. You can call us directly at +966 5X XXX XXXX or send a WhatsApp message to secure your table.",
    },
    {
      q: "Is the restaurant family-friendly?",
      a: "Absolutely. Our warm hospitality and attentive service make Lantern & Ash a welcoming destination for families, couples, and groups looking for quality Chinese cuisine in Riyadh.",
    },
  ],
};

// ============================================================
// ANIMATION VARIANTS
// ============================================================
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

// ============================================================
// COMPONENTS
// ============================================================

const SectionHeading = ({ subtitle, title, align = "center" }: { subtitle: string; title: string; align?: "left" | "center" }) => (
  <div className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : "text-left"}`}>
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-block text-amber-500 text-sm font-semibold tracking-[0.2em] uppercase mb-3"
    >
      {subtitle}
    </motion.span>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="text-3xl md:text-5xl font-bold text-white tracking-tight"
    >
      {title}
    </motion.h2>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className={`h-1 w-20 bg-gradient-to-r from-amber-500 to-red-600 rounded-full mt-6 ${align === "center" ? "mx-auto" : ""}`}
    />
  </div>
);

const CTAButton = ({
  children,
  variant = "primary",
  href,
  onClick,
  icon: Icon,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  href?: string;
  onClick?: () => void;
  icon?: React.ElementType;
}) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm md:text-base transition-all duration-300 tracking-wide";
  const variants = {
    primary: "bg-gradient-to-r from-red-700 to-red-900 text-white hover:shadow-lg hover:shadow-red-900/30 hover:-translate-y-0.5",
    secondary: "bg-amber-500 text-gray-900 hover:bg-amber-400 hover:-translate-y-0.5",
    outline: "border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm",
  };

  const className = `${baseStyles} ${variants[variant]}`;

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
        {Icon && <Icon className="w-4 h-4" />}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={className}>
      {children}
      {Icon && <Icon className="w-4 h-4" />}
    </button>
  );
};

const StarRating = ({ rating, size = "md" }: { rating: number; size?: "sm" | "md" | "lg" }) => {
  const sizeClasses = { sm: "w-4 h-4", md: "w-5 h-5", lg: "w-6 h-6" };
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${sizeClasses[size]} ${star <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-gray-600"}`}
        />
      ))}
    </div>
  );
};

const GlassCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 ${className}`}>
    {children}
  </div>
);

// ============================================================
// MAIN PAGE
// ============================================================
export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Demo only: contact buttons scroll to the location section instead of calling anyone.
  const whatsappLink = "#location";
  const telLink = "#location";

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-red-500/30 selection:text-red-200">
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] whitespace-nowrap rounded-full bg-red-900 px-4 py-2 text-xs font-medium text-white shadow-lg ring-1 ring-white/20">
        Concept demo, not a real business
      </div>


      {/* ============================================================
          NAVIGATION
      ============================================================ */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-gray-950/90 backdrop-blur-xl border-b border-white/5 shadow-2xl" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-red-700 to-red-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Lantern &amp; <span className="text-amber-500">Ash</span>
              </span>
            </a>

            <div className="hidden md:flex items-center gap-8">
              {["Menu", "About", "Reviews", "Location", "FAQ"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors tracking-wide"
                >
                  {item}
                </a>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <a
                href={telLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-all"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href={whatsappLink}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-600/20 border border-green-500/30 text-green-400 text-sm font-medium hover:bg-green-600/30 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            <button
              className="md:hidden p-2 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-gray-950/95 backdrop-blur-xl border-t border-white/5"
            >
              <div className="px-4 py-6 space-y-4">
                {["Menu", "About", "Reviews", "Location", "FAQ"].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-lg font-medium text-gray-300 hover:text-white py-2"
                  >
                    {item}
                  </a>
                ))}
                <div className="pt-4 flex flex-col gap-3">
                  <a href={telLink} className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/5 border border-white/10">
                    <Phone className="w-4 h-4" /> Call Now
                  </a>
                  <a href={whatsappLink} className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-green-600/20 border border-green-500/30 text-green-400">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ============================================================
          HERO SECTION
      ============================================================ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/90 via-gray-950/80 to-gray-950" />
          <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 to-transparent" />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-10 w-64 h-64 bg-red-600/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 left-10 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center lg:text-left"
            >
              {/* Trust Badge */}
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-sm font-medium text-gray-300">
                  Dim sum · Roast duck · Late dining
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeInUp}
                className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[0.95] mb-6"
              >
                Authentic{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-amber-400">
                  Chinese
                </span>
                <br />
                <span className="italic font-serif">Cuisine</span>
                <br />
                <span className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-400">in Riyadh</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                variants={fadeInUp}
                className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
              >
                Experience warm hospitality, meticulously crafted dishes, and an unforgettable dining atmosphere
                in the <strong className="text-white">heart of Riyadh</strong>. Where every plate tells a story
                of tradition and quality.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <CTAButton href={telLink} variant="primary" icon={Phone}>
                  Call to Reserve
                </CTAButton>
                <CTAButton href={whatsappLink} variant="outline" icon={MessageCircle}>
                  WhatsApp Booking
                </CTAButton>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div variants={fadeInUp} className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Open until 1 AM
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Riyadh
                </span>
                <span className="flex items-center gap-2">
                  <Truck className="w-4 h-4" /> Delivery Available
                </span>
              </motion.div>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="hidden lg:block relative"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-red-600/20 to-amber-500/20 rounded-3xl blur-2xl" />
                <div className="relative bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-3xl p-2 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&q=80"
                    alt="Premium Chinese dining experience"
                    className="w-full h-[500px] object-cover rounded-2xl"
                  />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-gray-950/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex items-center gap-4">
                      <div className="w-12 h-12 bg-red-900/50 rounded-full flex items-center justify-center">
                        <ChefHat className="w-6 h-6 text-red-400" />
                      </div>
                      <div>
                        <p className="text-white font-semibold">Signature Dishes</p>
                        <p className="text-sm text-gray-400">Xiao Long Bao · Crispy Duck · Sweet & Sour</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <ChevronDown className="w-6 h-6 text-white/30" />
        </motion.div>
      </section>

      {/* ============================================================
          SOCIAL PROOF BAR
      ============================================================ */}
      <section className="relative z-20 -mt-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-gray-900 to-gray-800 border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl backdrop-blur-xl"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold text-white mb-2">3</p>
                <p className="text-sm text-gray-400">Signature Dishes</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-white mb-2">7</p>
                <p className="text-sm text-gray-400">Days a Week</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-white mb-2">1 AM</p>
                <p className="text-sm text-gray-400">Late Night Dining</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-white mb-2">3</p>
                <p className="text-sm text-gray-400">Service Options</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================
          ABOUT SECTION
      ============================================================ */}
      <section id="about" className="py-24 md:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-30">
                  <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
                    <img
                      src="https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80"
                      alt="Chinese cuisine preparation"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 to-transparent" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
                    <img
                      src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80"
                      alt="Restaurant interior ambiance"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 to-transparent" />
                  </div>
                  <div className="relative rounded-2xl overflow-hidden aspect-square bg-gray-800 flex items-center justify-center">
                    <div className="text-center p-6">
                      <ChefHat className="w-10 h-10 text-amber-500 mx-auto" />
                      <p className="text-xs text-gray-400 mt-2">Made to order</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <SectionHeading subtitle="Our Story" title="Where Tradition Meets Riyadh" align="left" />
              <motion.p variants={fadeInUp} className="text-gray-400 text-lg leading-relaxed mb-6">
                In the heart of Riyadh, <strong className="text-white">Lantern &amp; Ash</strong> brings the soul of authentic Chinese
                cuisine to the city. Our name comes from <em className="text-amber-400">lantern light and wood-fire cooking</em>, the two things every table shares.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-gray-400 text-lg leading-relaxed mb-8">
                From the delicate folds of our <strong className="text-white">Xiao Long Bao</strong> to the golden crisp of our
                signature <strong className="text-white">Crispy Duck</strong>, every plate is a testament to meticulous
                craftsmanship. Our team looks after every table the same way,
                because hospitality is not just our service, it is our culture.
              </motion.p>

              <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4">
                {[
                  { icon: Heart, label: "Warm Hospitality" },
                  { icon: Award, label: "Premium Quality" },
                  { icon: ShieldCheck, label: "Fresh Ingredients" },
                  { icon: Sparkles, label: "Exquisite Presentation" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                    <item.icon className="w-5 h-5 text-amber-500" />
                    <span className="text-sm font-medium text-gray-300">{item.label}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SIGNATURE MENU SECTION
      ============================================================ */}
      <section id="menu" className="py-24 md:py-32 px-4 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Our Menu" title="Signature Dishes Loved by Riyadh" />

          <div className="grid md:grid-cols-3 gap-8">
            {BUSINESS.signatureDishes.map((dish, index) => (
              <motion.div
                key={dish.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="relative bg-gray-800 border border-white/5 rounded-2xl overflow-hidden hover:border-amber-500/30 transition-all duration-500">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={[
                        "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80",
                        "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=600&q=80",
                        "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=600&q=80",
                      ][index]}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                    <div className="absolute top-4 right-4 bg-amber-500/90 backdrop-blur-sm text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                      Signature
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{dish.desc}</p>
                    <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                      <Utensils className="w-4 h-4" />
                      <span>Chef's Recommendation</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Service Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {BUSINESS.services.map((service, i) => (
              <div
                key={service}
                className="flex items-center gap-4 p-6 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm"
              >
                <div className="w-12 h-12 rounded-full bg-red-900/30 flex items-center justify-center">
                  {[ChefHat, Truck, Navigation][i] && React.createElement([ChefHat, Truck, Navigation][i], { className: "w-5 h-5 text-red-400" })}
                </div>
                <div>
                  <p className="font-semibold text-white">{service}</p>
                  <p className="text-sm text-gray-400">Available Now</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================
          WHY CHOOSE US
      ============================================================ */}
      <section className="py-24 md:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Why Dine With Us" title="The Lantern & Ash Difference" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS.competitiveAdvantages.map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative p-8 rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-white/5 hover:border-amber-500/20 transition-all duration-500"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Sparkles className="w-12 h-12 text-amber-500" />
                </div>
                <div className="w-12 h-12 rounded-xl bg-red-900/30 flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-6 h-6 text-red-400" />
                </div>
                <p className="text-white font-semibold leading-relaxed">{advantage}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          TESTIMONIALS
      ============================================================ */}
      <section id="reviews" className="py-24 md:py-32 px-4 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Guest Reviews" title="How Reviews Would Appear" />

          <div className="grid md:grid-cols-2 gap-8">
            {BUSINESS.testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <GlassCard className="h-full relative">
                  <Quote className="w-10 h-10 text-red-600/20 absolute top-6 right-6" />
                  <div className="flex items-center gap-1 mb-4">
                    <StarRating rating={testimonial.rating} />
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-white font-bold">
                        {testimonial.name[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{testimonial.name}</p>
                        <p className="text-sm text-gray-500">{testimonial.time}</p>
                      </div>
                    </div>
                    {testimonial.sample && (
                      <span className="flex items-center gap-1 text-xs text-green-400 bg-green-900/20 px-3 py-1 rounded-full">
                        <ShieldCheck className="w-3 h-3" /> Sample
                      </span>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Review Keywords Cloud */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <p className="text-sm text-gray-500 uppercase tracking-widest mb-6">What we focus on</p>
            <div className="flex flex-wrap justify-center gap-3">
              {BUSINESS.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm hover:bg-white/10 hover:border-amber-500/30 transition-all cursor-default"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================
          GALLERY SECTION
      ============================================================ */}
      <section className="py-24 md:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Gallery" title="The Lantern & Ash Experience" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Food & Drink", img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80" },
              { label: "Interior Vibe", img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80" },
              { label: "Menu Highlights", img: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=600&q=80" },
              { label: "Social Dining", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
              >
                <img src={item.img} alt={item.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white font-semibold">{item.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          FAQ SECTION
      ============================================================ */}
      <section id="faq" className="py-24 md:py-32 px-4 bg-gray-900/50">
        <div className="max-w-3xl mx-auto">
          <SectionHeading subtitle="Common Questions" title="Everything You Need to Know" />

          <div className="space-y-4">
            {BUSINESS.faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div
                  className={`rounded-xl border transition-all duration-300 ${
                    activeFaq === index ? "bg-white/5 border-amber-500/20" : "bg-white/[0.02] border-white/5 hover:border-white/10"
                  }`}
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="font-semibold text-white pr-4">{faq.q}</span>
                    {activeFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-amber-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 shrink-0" />
                    )}
                  </button>
                  <AnimatePresence>
                    {activeFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-gray-400 leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          LOCATION SECTION
      ============================================================ */}
      <section id="location" className="overflow-x-clip py-24 md:py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Find Us" title="Visit Lantern & Ash" />

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <GlassCard className="h-full">
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-900/30 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">Address</h3>
                      <p className="text-gray-400">{BUSINESS.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-900/30 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">Hours</h3>
                      <p className="text-gray-400">{BUSINESS.hours}</p>
                      <p className="text-sm text-gray-500 mt-1">Late night dining available</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-900/30 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">Contact</h3>
                      <p className="text-gray-400">{BUSINESS.phone}</p>
                      <div className="flex gap-3 mt-3">
                        <a href={telLink} className="text-sm text-amber-500 hover:text-amber-400 flex items-center gap-1">
                          <Phone className="w-3 h-3" /> Call Now
                        </a>
                        <a href={whatsappLink} className="text-sm text-green-400 hover:text-green-300 flex items-center gap-1">
                          <MessageCircle className="w-3 h-3" /> WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden border border-white/10 bg-gray-800"
            >
              <div className="flex h-full min-h-[400px] flex-col items-center justify-center gap-3 px-6 text-center text-gray-400">
                <MapPin className="w-10 h-10 text-red-400" />
                The location map goes here
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================
          FINAL CTA
      ============================================================ */}
      <section className="py-24 md:py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 to-gray-950" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-red-600/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-8">
              <Flame className="w-4 h-4" />
              Reserve Your Table Tonight
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Ready for an{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-500">
                Unforgettable
              </span>{" "}
              Meal?
            </h2>

            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              Dim sum, roast duck and a table waiting for you. We are open until 1 AM.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <CTAButton href={telLink} variant="primary" icon={Phone}>
                Call to Reserve
              </CTAButton>
              <CTAButton href={whatsappLink} variant="secondary" icon={MessageCircle}>
                WhatsApp Booking
              </CTAButton>
            </div>

            <div className="flex items-center justify-center gap-8 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <Droplets className="w-4 h-4" /> Dine-in Available
              </span>
              <span className="flex items-center gap-2">
                <Truck className="w-4 h-4" /> Takeaway & Delivery
              </span>
              <span className="flex items-center gap-2">
                <Leaf className="w-4 h-4" /> Quality Assured
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================
          FOOTER
      ============================================================ */}
      <footer className="border-t border-white/5 py-12 px-4 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-red-700 to-red-900 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">L</span>
                </div>
                <span className="text-lg font-bold text-white">
                  Lantern &amp; <span className="text-amber-500">Ash</span>
                </span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Premium Chinese dining in the heart of Riyadh. Authentic flavors, warm hospitality, and an unforgettable
                experience.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <div className="space-y-2">
                {["Menu", "About", "Reviews", "Location", "FAQ"].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="block text-sm text-gray-500 hover:text-white transition-colors">
                    {item}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <div className="space-y-3 text-sm text-gray-500">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  {BUSINESS.address}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 shrink-0" />
                  {BUSINESS.phone}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 shrink-0" />
                  {BUSINESS.hours}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} Lantern & Ash. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">Concept demo by Hatem Mohamed</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
