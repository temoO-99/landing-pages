"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  Star,
  MapPin,
  Clock,
  Phone,
  Globe,
  Share2,
  Heart,
  Navigation,
  ChevronDown,
  Coffee,
  Utensils,
  Wifi,
  Music,
  Sun,
  Moon,
  X,
  ChefHat,
  Droplets,
  Bean,
  CakeSlice,
  IceCreamCone,
  Sandwich,
  Award,
  CheckCircle2,
  Menu as MenuIcon,
  ExternalLink,
  MessageCircle
} from "lucide-react";

/* ──────────────────────────────────────────────────────────────
   Types & Interfaces
   ────────────────────────────────────────────────────────────── */

interface MenuItem {
  id: string;
  name: string;
  nameAr: string;
  price: number;
  category: "coffee" | "dessert" | "cold" | "food";
  description: string;
  popular?: boolean;
  tags?: string[];
}

interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  textAr?: string;
  photos?: number;
  helpful?: number;
  verified?: boolean;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}

/* ──────────────────────────────────────────────────────────────
   Data
   ────────────────────────────────────────────────────────────── */

const MENU_ITEMS: MenuItem[] = [
  { id: "m1", name: "V60 Pour Over", nameAr: "في٦٠", price: 95, category: "coffee", description: "Single-origin Ethiopian Yirgacheffe, hand-poured with precision. Notes of jasmine, bergamot, and bright citrus.", popular: true, tags: ["Single Origin", "Hand Crafted"] },
  { id: "m2", name: "Signature Cappuccino", nameAr: "كابتشينو", price: 75, category: "coffee", description: "Double ristretto with velvety microfoam, dusted with house-made cocoa. Our most loved classic.", popular: true, tags: ["Barista's Choice"] },
  { id: "m3", name: "Flat White", nameAr: "فلات وايت", price: 80, category: "coffee", description: "Silky steamed milk over a double ristretto. Stronger than a latte, smoother than a cortado.", tags: ["Creamy"] },
  { id: "m4", name: "Spanish Latte", nameAr: "لاتيه اسباني", price: 85, category: "coffee", description: "Condensed milk meets bold espresso — a sweet, creamy indulgence with Middle Eastern roots.", popular: true, tags: ["Sweet"] },
  { id: "m5", name: "Cold Brew", nameAr: "كولد برو", price: 90, category: "cold", description: "24-hour steeped in chilled mineral water. Smooth, low-acidity, with chocolate and caramel undertones.", tags: ["Refreshing"] },
  { id: "m6", name: "Iced Spanish Latte", nameAr: "ايسد لاتيه اسباني", price: 95, category: "cold", description: "Our signature Spanish latte served over hand-crushed ice with a float of cinnamon cream.", popular: true, tags: ["Summer Favorite"] },
  { id: "m7", name: "Rivane Frappe", nameAr: "فرابيه ريفان", price: 100, category: "cold", description: "Blended espresso, vanilla bean, and dark chocolate chips topped with whipped cream and espresso dust.", tags: ["Indulgent"] },
  { id: "m8", name: "Iced Matcha Latte", nameAr: "ايسد ماتشا لاتيه", price: 110, category: "cold", description: "Ceremonial-grade matcha whisked with oat milk and a touch of honey over ice.", tags: ["Green Tea"] },
  { id: "m9", name: "Tiramisu", nameAr: "تيراميسو", price: 120, category: "dessert", description: "Layers of espresso-soaked ladyfingers, mascarpone mousse, and Valrhona cocoa. Made fresh daily.", popular: true, tags: ["House Special"] },
  { id: "m10", name: "New York Cheesecake", nameAr: "تشيز كيك", price: 115, category: "dessert", description: "Creamy baked cheesecake on a buttery graham crust with seasonal berry compôte.", popular: true, tags: ["Best Seller"] },
  { id: "m11", name: "Chocolate Lava Cake", nameAr: "كيك الشوكولاتة", price: 130, category: "dessert", description: "Warm molten center with 70% dark chocolate, served with vanilla bean gelato.", tags: ["Warm"] },
  { id: "m12", name: "Butter Croissant", nameAr: "كرواسون", price: 55, category: "food", description: "Flaky, golden, and buttery — baked in-house every morning using French AOP butter.", popular: true, tags: ["Baked Fresh"] },
  { id: "m13", name: "Avocado Toast", nameAr: "توست الأفوكادو", price: 140, category: "food", description: "Sourdough with smashed avocado, poached egg, chili flakes, and microgreens.", tags: ["Healthy"] },
  { id: "m14", name: "Smoked Salmon Bagel", nameAr: "بيجل السالمون", price: 180, category: "food", description: "Everything bagel with cream cheese, Norwegian smoked salmon, capers, and dill.", tags: ["Premium"] },
  { id: "m15", name: "Breakfast Burrito", nameAr: "بوريتو الإفطار", price: 160, category: "food", description: "Scrambled eggs, chorizo, avocado, black beans, and chipotle crema in a warm tortilla.", tags: ["Hearty"] },
];

const REVIEWS: Review[] = [
  { id: "r1", author: "Guest name", avatar: "A", rating: 5, date: "Sample", text: "Sample review text. A guest's comment about the coffee would go here.", textAr: "نص تجريبي. يظهر هنا تعليق الضيف عن القهوة.", helpful: 12 },
  { id: "r2", author: "Guest name", avatar: "B", rating: 5, date: "Sample", text: "Sample review text. A guest's comment about the terrace would go here.", textAr: "نص تجريبي. يظهر هنا تعليق الضيف عن الشرفة.", helpful: 9 },
  { id: "r3", author: "Guest name", avatar: "C", rating: 4, date: "Sample", text: "Sample review text. A guest's comment about the desserts would go here.", textAr: "", helpful: 7 },
];

const FAQS: FAQItem[] = [
  { question: "What are your opening hours?", answer: "We're open daily from 7:00 AM to 2:00 AM. On public holidays like Revolution Day, hours may vary — check our Instagram for real-time updates." },
  { question: "Do you accept reservations?", answer: "Yes, we accept reservations for groups of 4 or more. For the Nile-view terrace, we recommend booking at least 24 hours in advance, especially on weekends." },
  { question: "Is there parking available?", answer: "Street parking is available along the Nile Corniche. We also offer kerbside pickup — simply call ahead and we'll bring your order to your car." },
  { question: "Do you have vegan and gluten-free options?", answer: "Absolutely. Our oat milk matcha latte, avocado toast, and several salads are fully vegan. We also offer gluten-free croissants on weekends." },
  { question: "Can I host a private event?", answer: "Yes! Our upper floor accommodates up to 40 guests for private gatherings, corporate events, or birthday celebrations. Contact us for custom catering packages." },
  { question: "Do you offer delivery?", answer: "Yes, we deliver across Cairo. You can also order directly through our website for 10% off." },
];

const PHOTOS: PhotoItem[] = [
  { id: "p1", src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80", alt: "Coffee being poured into a ceramic cup", category: "Coffee" },
  { id: "p2", src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80", alt: "Modern cafe interior with warm lighting", category: "Vibe" },
  { id: "p3", src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80", alt: "Chocolate cake slice on a plate", category: "Food & Drink" },
  { id: "p4", src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80", alt: "Latte art in a white cup", category: "Coffee" },
  { id: "p5", src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=80", alt: "Cafe terrace with river view", category: "Vibe" },
  { id: "p6", src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80", alt: "Fresh croissant on a wooden board", category: "Food & Drink" },
];

const RATING_BREAKDOWN = [
  { stars: 5, count: 80, percentage: 67 },
  { stars: 4, count: 30, percentage: 25 },
  { stars: 3, count: 6, percentage: 5 },
  { stars: 2, count: 3, percentage: 1.5 },
  { stars: 1, count: 1, percentage: 0.9 },
];

const FEATURES = [
  { icon: Wifi, title: "Free High-Speed WiFi", desc: "Stay connected with blazing-fast fiber internet — perfect for remote work and digital nomads." },
  { icon: Sun, title: "Nile View Terrace", desc: "Breathtaking panoramic views of the Nile from our spacious outdoor seating area." },
  { icon: Music, title: "Curated Ambiance", desc: "Hand-picked jazz, lo-fi, and Arabic fusion playlists that evolve from morning calm to evening energy." },
  { icon: ChefHat, title: "In-House Bakery", desc: "Every croissant, cake, and pastry is baked fresh on-site by our French-trained pastry chef." },
  { icon: Droplets, title: "Specialty Brewing", desc: "V60, Chemex, AeroPress, and siphon brewing methods for the true coffee connoisseur." },
  { icon: Award, title: "Direct-Trade Beans", desc: "Direct-trade beans from Ethiopia, Colombia, and Guatemala — roasted weekly in small batches." },
];

/* ──────────────────────────────────────────────────────────────
   Animation Variants
   ────────────────────────────────────────────────────────────── */

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
} satisfies Variants;

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} satisfies Variants;

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
} satisfies Variants;

/* ──────────────────────────────────────────────────────────────
   Sub-Components
   ────────────────────────────────────────────────────────────── */

function SectionHeading({ title, subtitle, centered = true }: { title: string; subtitle?: string; centered?: boolean }) {
  return (
    <motion.div
      className={`mb-12 ${centered ? "text-center" : ""}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeInUp}
    >
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-stone-900 dark:text-stone-50 mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-stone-500 dark:text-stone-400 text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className={`h-1 w-16 bg-amber-600 rounded-full mt-4 ${centered ? "mx-auto" : ""}`} />
    </motion.div>
  );
}

function RatingStars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={star <= rating ? "fill-amber-500 text-amber-500" : "fill-stone-200 text-stone-200 dark:fill-stone-700 dark:text-stone-700"}
        />
      ))}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────
   Main Page Component
   ────────────────────────────────────────────────────────────── */

export default function RivaneCoffeePage() {
  const [activeMenuTab, setActiveMenuTab] = useState<"all" | "coffee" | "cold" | "dessert" | "food">("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  const filteredMenu = activeMenuTab === "all"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeMenuTab);

  const menuTabs = [
    { key: "all" as const, label: "All", icon: Utensils },
    { key: "coffee" as const, label: "Hot Coffee", icon: Coffee },
    { key: "cold" as const, label: "Cold Drinks", icon: IceCreamCone },
    { key: "dessert" as const, label: "Desserts", icon: CakeSlice },
    { key: "food" as const, label: "Food", icon: Sandwich },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen overflow-x-clip transition-colors duration-500 ${darkMode ? "dark bg-stone-950" : "bg-stone-50"}`}>
      {/* ── Navigation ── */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/70 dark:bg-stone-950/70 border-b border-stone-200/50 dark:border-stone-800/50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center">
                <Coffee className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
                Rivane<span className="text-amber-600">.</span>
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              {[
                { label: "Overview", id: "overview" },
                { label: "Menu", id: "menu" },
                { label: "Reviews", id: "reviews" },
                { label: "About", id: "about" },
                { label: "FAQ", id: "faq" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-amber-600 dark:hover:text-amber-500 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
              >
                {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-stone-600" />}
              </button>
              <button
                onClick={() => setSaved(!saved)}
                className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${saved ? "bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400" : "bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700"}`}
              >
                <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
                {saved ? "Saved" : "Save"}
              </button>
              <button
                className="md:hidden p-2 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-stone-200 dark:border-stone-800 bg-white/95 dark:bg-stone-950/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1">
                {[
                  { label: "Overview", id: "overview" },
                  { label: "Menu", id: "menu" },
                  { label: "Reviews", id: "reviews" },
                  { label: "About", id: "about" },
                  { label: "FAQ", id: "faq" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block w-full text-left px-4 py-3 rounded-xl text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors font-medium"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ── Hero Section ── */}
      <section ref={heroRef} className="relative h-screen min-h-[700px] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}>
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/40 via-stone-900/20 to-stone-900/80 z-10" />
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1920&q=80"
            alt="Rivane Coffee interior with Nile view"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="relative z-20 h-full flex flex-col justify-end pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-amber-500/90 text-white text-xs font-semibold backdrop-blur-sm">
                Open Now
              </span>
              <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-medium backdrop-blur-sm">
                Closes 2 AM
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight mb-4">
              Rivane Coffee
            </h1>
            <p className="text-xl md:text-2xl text-stone-200 max-w-2xl mb-8 font-light leading-relaxed">
              Where the Nile meets artisan craft. Specialty coffee, house-made pastries, and unforgettable moments on the Corniche.
            </p>

            <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-8">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2.5">
                <div className="flex">
                  {[1, 2, 3, 4].map((s) => (
                    <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                  <Star className="w-5 h-5 fill-amber-400/50 text-amber-400" />
                </div>
                <span className="text-white font-semibold text-lg">4.5</span>
                <span className="text-stone-300 text-sm">(sample rating)</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300">
                <MapPin className="w-5 h-5" />
                <span className="text-sm md:text-base">Sample address, Cairo</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300">
                <span className="text-sm md:text-base font-medium">E£200–400</span>
                <span className="text-stone-400 text-sm">per person</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => scrollToSection("menu")}
                className="px-8 py-3.5 bg-amber-600 hover:bg-amber-700 text-white rounded-2xl font-semibold text-sm transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-600/25 flex items-center gap-2"
              >
                <Utensils className="w-4 h-4" />
                View Menu
              </button>
              <button
                onClick={() => scrollToSection("reviews")}
                className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-semibold text-sm transition-all backdrop-blur-md border border-white/20 flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Read Reviews
              </button>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Cairo"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-semibold text-sm transition-all backdrop-blur-md border border-white/20 flex items-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                Directions
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-white/60" />
        </motion.div>
      </section>

      {/* ── Quick Info Bar ── */}
      <section id="overview" className="relative z-30 -mt-8 px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-7xl mx-auto bg-white dark:bg-stone-900 rounded-3xl shadow-xl shadow-stone-200/50 dark:shadow-black/30 border border-stone-100 dark:border-stone-800 p-6 md:p-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Clock, label: "Hours", value: "7 AM – 2 AM", sub: "Daily" },
              { icon: MapPin, label: "Location", value: "Cairo", sub: "Nile Corniche" },
              { icon: Phone, label: "Phone", value: "+20 1X XXXX XXXX", sub: "Call to reserve" },
              { icon: Globe, label: "Website", value: "example.com", sub: "Order online" },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3 group cursor-pointer"
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center group-hover:bg-amber-100 dark:group-hover:bg-amber-900/30 transition-colors">
                  <item.icon className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-stone-400 dark:text-stone-500 uppercase tracking-wider font-medium">{item.label}</p>
                  <p className="text-sm font-semibold text-stone-900 dark:text-stone-100 mt-0.5">{item.value}</p>
                  <p className="text-xs text-stone-500 dark:text-stone-500 mt-0.5">{item.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-stone-100 dark:border-stone-800 flex flex-wrap items-center gap-3">
            <span className="text-xs text-stone-500 dark:text-stone-500 uppercase tracking-wider font-medium">Services:</span>
            {["Dine-in", "Kerbside Pickup", "Outdoor Seating", "Free WiFi", "Wheelchair Accessible"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Features ── */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionHeading
          title="Why Rivane Stands Out"
          subtitle="More than just a coffee shop — a destination crafted for those who appreciate the art of living well."
        />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {FEATURES.map((feature, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="group p-6 md:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 hover:border-amber-200 dark:hover:border-amber-800/50 transition-all duration-500 hover:shadow-xl hover:shadow-amber-100/50 dark:hover:shadow-amber-900/10"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center mb-5 group-hover:bg-amber-100 dark:group-hover:bg-amber-900/30 group-hover:scale-110 transition-all duration-300">
                <feature.icon className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold text-stone-900 dark:text-stone-50 mb-2">{feature.title}</h3>
              <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Menu Section ── */}
      <section id="menu" className="py-20 md:py-28 bg-stone-100 dark:bg-stone-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Menu"
            subtitle="Hand-crafted with passion. Every cup tells a story of origin, roast, and ritual."
          />

          {/* Menu Tabs */}
          <motion.div
            className="flex flex-wrap justify-center gap-2 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {menuTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveMenuTab(tab.key)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeMenuTab === tab.key
                  ? "bg-amber-600 text-white shadow-lg shadow-amber-600/25"
                  : "bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-700"
                  }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </motion.div>

          {/* Menu Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredMenu.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative bg-white dark:bg-stone-900 rounded-2xl p-5 border border-stone-200 dark:border-stone-800 hover:border-amber-300 dark:hover:border-amber-700/50 transition-all duration-300 hover:shadow-lg"
                >
                  {item.popular && (
                    <div className="absolute -top-2 -right-2 px-3 py-1 bg-amber-500 text-white text-xs font-bold rounded-full shadow-md">
                      Popular
                    </div>
                  )}
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-stone-900 dark:text-stone-50 text-base">{item.name}</h3>
                      <p className="text-stone-400 dark:text-stone-500 text-sm mt-0.5 font-arabic">{item.nameAr}</p>
                    </div>
                    <span className="text-lg font-bold text-amber-600">E£{item.price}</span>
                  </div>
                  <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed mb-3">{item.description}</p>
                  {item.tags && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <motion.div
            className="text-center mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-stone-500 dark:text-stone-500 text-sm">
              Full menu available in-store. Seasonal specials rotate monthly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Photos Gallery ── */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionHeading
          title="The Rivane Experience"
          subtitle="A visual journey through our space, our craft, and the moments we create."
        />
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.id}
              variants={scaleIn}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ aspectRatio: i === 0 ? "16/10" : "4/3" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="px-2 py-1 rounded-md bg-white/20 backdrop-blur-md text-white text-xs font-medium">
                  {photo.category}
                </span>
                <p className="text-white text-sm font-medium mt-1">{photo.alt}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Reviews Section ── */}
      <section id="reviews" className="py-20 md:py-28 bg-stone-100 dark:bg-stone-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What Our Guests Say"
            subtitle="Placeholder text showing how guest reviews would look."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Rating Summary */}
            <motion.div
              className="lg:col-span-1 bg-white dark:bg-stone-900 rounded-3xl p-6 md:p-8 border border-stone-200 dark:border-stone-800"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-6">
                <div className="text-5xl font-bold text-stone-900 dark:text-stone-50 mb-2">4.5</div>
                <RatingStars rating={5} size={20} />
                <p className="text-stone-500 dark:text-stone-500 text-sm mt-2">sample rating</p>
              </div>
              <div className="space-y-2.5">
                {RATING_BREAKDOWN.map((r) => (
                  <div key={r.stars} className="flex items-center gap-3">
                    <span className="text-sm text-stone-500 dark:text-stone-500 w-3">{r.stars}</span>
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <div className="flex-1 h-2 bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-amber-500 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${r.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                      />
                    </div>
                    <span className="text-xs text-stone-400 dark:text-stone-500 w-8 text-right">{r.count}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-stone-100 dark:border-stone-800">
                <p className="text-xs text-stone-400 dark:text-stone-500 uppercase tracking-wider font-medium mb-3">Mentioned in reviews:</p>
                <div className="flex flex-wrap gap-2">
                  {["cheese cake", "v60", "nile view", "tiramisu", "spanish latte", "croissant"].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Review Cards */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {(showReviewModal ? REVIEWS : REVIEWS.slice(0, 3)).map((review, i) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white dark:bg-stone-900 rounded-2xl p-5 md:p-6 border border-stone-200 dark:border-stone-800 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-700 dark:text-amber-400 font-bold text-sm">
                          {review.avatar}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-stone-900 dark:text-stone-50 text-sm">{review.author}</span>
                            {review.verified && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <RatingStars rating={review.rating} size={12} />
                            <span className="text-xs text-stone-400 dark:text-stone-500">{review.date}</span>
                          </div>
                        </div>
                      </div>
                      {review.photos && review.photos > 0 && (
                        <span className="text-xs text-stone-400 dark:text-stone-500 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          {review.photos} photos
                        </span>
                      )}
                    </div>
                    <p className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed mb-2">
                      {review.text}
                    </p>
                    {review.textAr && (
                      <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed font-arabic mb-2 border-r-2 border-amber-300 pr-3">
                        {review.textAr}
                      </p>
                    )}
                    <div className="flex items-center gap-4 mt-3 pt-3 border-t border-stone-100 dark:border-stone-800">
                      <button className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-500 hover:text-amber-600 transition-colors">
                        <Heart className="w-3.5 h-3.5" />
                        Helpful ({review.helpful})
                      </button>
                      <button className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-500 hover:text-amber-600 transition-colors">
                        <Share2 className="w-3.5 h-3.5" />
                        Share
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {!showReviewModal && (
                <motion.div
                  className="text-center pt-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <button
                    onClick={() => setShowReviewModal(true)}
                    className="px-6 py-3 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 text-sm font-medium hover:bg-stone-50 dark:hover:bg-stone-800 transition-all flex items-center gap-2 mx-auto"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Show all reviews
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── About Section ── */}
      <section id="about" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-100 dark:bg-amber-900/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-amber-200/50 dark:bg-amber-800/20 rounded-full blur-3xl" />
              <img
                src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80"
                alt="Barista crafting pour over coffee"
                className="relative rounded-3xl shadow-2xl w-full object-cover"
                style={{ aspectRatio: "4/5" }}
              />
              <div className="absolute -bottom-6 -right-6 bg-white dark:bg-stone-900 rounded-2xl p-4 shadow-xl border border-stone-100 dark:border-stone-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center">
                    <Bean className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-stone-900 dark:text-stone-50">6+</p>
                    <p className="text-xs text-stone-500 dark:text-stone-500">Origin countries</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-amber-600 text-sm font-semibold uppercase tracking-wider">Our Story</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 dark:text-stone-50 mt-3 mb-6 leading-tight">
              Born on the Nile, <br />
              <span className="text-amber-600">Crafted with Soul</span>
            </h2>
            <div className="space-y-4 text-stone-600 dark:text-stone-300 leading-relaxed">
              <p>
                Rivane Coffee starts from a simple belief: that Cairo deserves a coffee experience as rich and layered as its own history. Perched on the edge of the Nile, we built a space where the ancient river meets modern craft.
              </p>
              <p>
                Our beans are sourced directly from family farms in Ethiopia, Colombia, Guatemala, and Yemen — roasted in small batches every week in our on-site roastery. From the precision of a V60 pour-over to the comfort of a Spanish latte, every cup is a conversation between origin and artistry.
              </p>
              <p>
                But Rivane is more than coffee. It is the golden hour light on the terrace, the smell of butter croissants at 7 AM, the sound of jazz drifting over the water. It is a barista remembering your usual order, and the way a perfect tiramisu can make an ordinary Tuesday feel like a celebration.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-stone-200 dark:border-stone-800">
              {[
                { value: "6", label: "Brewing Methods" },
                { value: "15+", label: "Menu Items" },
                { value: "2", label: "Terraces" },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-2xl md:text-3xl font-bold text-stone-900 dark:text-stone-50">{stat.value}</p>
                  <p className="text-sm text-stone-500 dark:text-stone-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section id="faq" className="py-20 md:py-28 bg-stone-100 dark:bg-stone-900/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Everything you need to know before your visit."
          />
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors"
                >
                  <span className="font-semibold text-stone-900 dark:text-stone-50 text-sm pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-stone-400 flex-shrink-0" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-5 text-stone-600 dark:text-stone-400 text-sm leading-relaxed border-t border-stone-100 dark:border-stone-800 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-stone-900 dark:bg-stone-800 p-8 md:p-16 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-amber-500 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-amber-700 rounded-full blur-[80px]" />
          </div>
          <div className="relative z-10">
            <Coffee className="w-12 h-12 text-amber-500 mx-auto mb-6" />
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Your Table by the Nile<br />is Waiting
            </h2>
            <p className="text-stone-400 text-lg max-w-xl mx-auto mb-8">
              Whether it is your first visit or your fiftieth, there is always a new flavor to discover and a new sunset to watch.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#overview"
                className="px-8 py-3.5 bg-amber-600 hover:bg-amber-700 text-white rounded-2xl font-semibold text-sm transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-600/25 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Call to Reserve
              </a>
              <a
                href="https://example.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-semibold text-sm transition-all backdrop-blur-md border border-white/20 flex items-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                Visit Website
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-stone-900 dark:bg-black text-stone-400 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center">
                  <Coffee className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white tracking-tight">
                  Rivane<span className="text-amber-500">.</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed mb-4">
                Specialty coffee on the Nile. Crafted with passion, served with warmth, enjoyed with a view.
              </p>
              <div className="flex gap-3">
                {[Globe, Phone, MessageCircle].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-xl bg-stone-800 hover:bg-amber-600 flex items-center justify-center transition-colors group"
                  >
                    <Icon className="w-4 h-4 text-stone-400 group-hover:text-white transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
              <ul className="space-y-2.5">
                {["Overview", "Menu", "Reviews", "About", "FAQ"].map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollToSection(link.toLowerCase())}
                      className="text-sm hover:text-amber-500 transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 text-amber-500 flex-shrink-0" />
                  <span>Sample address, Cairo</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm">
                  <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>+20 1X XXXX XXXX</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm">
                  <Globe className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>example.com</span>
                </li>
                <li className="flex items-center gap-2.5 text-sm">
                  <Clock className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span>Daily: 7 AM – 2 AM</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Popular Tags</h4>
              <div className="flex flex-wrap gap-2">
                {["Nile View", "V60", "Cheesecake", "Spanish Latte", "Croissant", "Tiramisu", "Specialty Coffee", "Outdoor Seating"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg bg-stone-800 text-xs hover:bg-stone-700 transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-stone-500">
              © 2026 Rivane Coffee. All rights reserved. Made with love on the Nile.
            </p>
            <div className="flex gap-6 text-xs text-stone-500">
              <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-amber-500 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-amber-500 transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}