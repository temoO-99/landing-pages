"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Coffee,
  Star,
  MapPin,
  Clock,
  Phone,
  Globe,
  Share2,
  Heart,
  ShoppingBag,
  X,
  Plus,
  Minus,
  Search,
  ChevronDown,
  ChevronUp,
  Check,
  Sparkles,
  ThumbsUp,
  MessageCircle,
  Languages,
  Calendar,
  ArrowRight,
  Navigation,
  Award,
  Flame,
  ShieldCheck,
  Send,
  Info,
  SlidersHorizontal,
  UtensilsCrossed,
  Layers,
  ExternalLink,
  Copy,
  UserCheck
} from 'lucide-react';

// --- DATA TYPES ---
interface MenuItem {
  id: string;
  name: string;
  category: 'lattes' | 'v60' | 'bakery' | 'sandwiches' | 'coldbrew';
  price: number;
  popular?: boolean;
  rating?: number;
  reviewsCount?: number;
  description: string;
  notes?: string[];
  image: string;
  tags: string[];
}

interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  milk: string;
  sweetness: string;
  temperature: string;
  extraShot: boolean;
  specialInstructions?: string;
}

interface Review {
  id: string;
  author: string;
  role: string;
  reviewsCount: number;
  photosCount: number;
  date: string;
  rating: number;
  comment: string;
  commentAr?: string;
  itemOrdered?: string;
  likes: number;
  ownerResponse?: {
    date: string;
    text: string;
  };
}

interface PhotoItem {
  id: string;
  url: string;
  title: string;
  category: 'vibe' | 'coffee' | 'food' | 'menu' | 'owner';
  date?: string;
}

// --- SAMPLE DATA ---
const MENU_ITEMS: MenuItem[] = [
  {
    id: 'salted-caramel-latte',
    name: 'Salted Caramel Latte',
    category: 'lattes',
    price: 115,
    popular: true,
    rating: 4.9,
    reviewsCount: 142,
    description: 'Our top-tier signature drink. Double ristretto folded with slow-cooked artisanal salted caramel and silky textured milk.',
    notes: ['Salted Butterscotch', 'Espresso Cream', 'Golden Caramel'],
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800',
    tags: ['Popular', 'Signature', 'Sweet & Smooth']
  },
  {
    id: 'spanish-latte',
    name: 'Spanish Latte',
    category: 'lattes',
    price: 120,
    popular: true,
    rating: 4.9,
    reviewsCount: 168,
    description: 'Rich espresso layered over velvety condensed milk and micro-foamed whole milk. Exceptionally smooth and satisfying.',
    notes: ['Condensed Milk', 'Rich Cocoa', 'Toasted Hazelnut'],
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800',
    tags: ['Popular', 'Customer Favorite', 'Silky']
  },
  {
    id: 'iced-spanish-latte',
    name: 'Iced Spanish Latte',
    category: 'lattes',
    price: 125,
    popular: true,
    rating: 4.8,
    reviewsCount: 110,
    description: 'The cool counterpart to our signature Spanish Latte. Served over clear slow-frozen ice cubes for pure indulgence.',
    notes: ['Chilled Caramel', 'Double Shot', 'Creamy Finish'],
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&q=80&w=800',
    tags: ['Iced Favorite', 'Refreshing']
  },
  {
    id: 'single-origin-ethiopia',
    name: 'Single Origin Ethiopia (V60)',
    category: 'v60',
    price: 140,
    popular: true,
    rating: 5.0,
    reviewsCount: 76,
    description: 'Hand-poured V60 specialty drip. High-altitude Yirgacheffe harvest featuring delicate floral jasmine and vibrant bergamot notes.',
    notes: ['Jasmine Floral', 'Peach Blossom', 'Citrus Brightness'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
    tags: ['V60 Hand Pour', 'Fruity & Light', 'Direct Trade']
  },
  {
    id: 'brazil-classic',
    name: 'Brazil Classic Pour-Over',
    category: 'v60',
    price: 130,
    popular: false,
    rating: 4.7,
    reviewsCount: 52,
    description: 'Deep, comforting classic cup from Minas Gerais. Full-bodied with low acidity and rich notes of dark chocolate and roasted pecan.',
    notes: ['Dark Cocoa', 'Roasted Pecan', 'Brown Sugar'],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800',
    tags: ['Nutty & Chocolaty', 'Smooth Finish']
  },
  {
    id: 'turkey-jam-sandwich',
    name: 'Turkey Jam Sandwich',
    category: 'sandwiches',
    price: 155,
    popular: true,
    rating: 4.9,
    reviewsCount: 89,
    description: 'Artisanal smoked turkey slice, triple-cream brie cheese, homemade sour cherry jam, and wild arugula pressed on golden sourdough.',
    notes: ['Smoked Turkey', 'Artisan Jam', 'Toasted Sourdough'],
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800',
    tags: ['Popular Food', 'Gourmet', 'Crispy']
  },
  {
    id: 'turkey-sandwich',
    name: 'Turkey & Gruyere Sandwich',
    category: 'sandwiches',
    price: 145,
    popular: false,
    rating: 4.6,
    reviewsCount: 41,
    description: 'Premium roasted turkey, aged Swiss Gruyere cheese, grainy Dijon spread, and fresh butter lettuce on rustic baguette.',
    notes: ['Roasted Turkey', 'Aged Cheese', 'Dijon Butter'],
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800',
    tags: ['Fresh Baked', 'Savory']
  },
  {
    id: 'almond-croissant',
    name: 'Almond Croissant',
    category: 'bakery',
    price: 90,
    popular: true,
    rating: 4.8,
    reviewsCount: 95,
    description: 'Baked fresh every morning. 84-layer French butter croissant filled with almond frangipane cream and topped with toasted almonds.',
    notes: ['French Butter', 'Almond Frangipane', 'Flaky Layers'],
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800',
    tags: ['Fresh Morning Bake', 'Flaky']
  },
  {
    id: 'zaatar-croissant',
    name: 'Zaatar & Olive Oil Croissant',
    category: 'bakery',
    price: 80,
    popular: false,
    rating: 4.7,
    reviewsCount: 38,
    description: 'Traditional wild Palestinian zaatar herb blend baked right into flaky, buttery croissant dough.',
    notes: ['Wild Zaatar', 'Extra Virgin Olive Oil', 'Savory Butter'],
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    tags: ['Savory Pastry', 'Herbal']
  },
  {
    id: 'macchiato',
    name: 'Artisanal Macchiato',
    category: 'lattes',
    price: 75,
    popular: false,
    rating: 4.8,
    reviewsCount: 30,
    description: 'Intense double ristretto marked gently with a spoon of velvety microfoam. Pure espresso strength.',
    notes: ['Double Ristretto', 'Dense Microfoam'],
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=800',
    tags: ['Classic Espresso', 'Bold']
  },
  {
    id: 'cold-brew',
    name: '18-Hour Slow Steeped Cold Brew',
    category: 'coldbrew',
    price: 105,
    popular: false,
    rating: 4.8,
    reviewsCount: 64,
    description: 'Steeped for 18 hours in cold purified water. Zero bitterness, high naturally sweet cocoa finish.',
    notes: ['Dark Chocolate', 'Molasses', 'Low Acidity'],
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800',
    tags: ['Cold Brewed', 'Ultra Smooth']
  },
  {
    id: 'matcha-latte',
    name: 'Ceremonial Uji Matcha Latte',
    category: 'lattes',
    price: 135,
    popular: true,
    rating: 4.9,
    reviewsCount: 118,
    description: 'First-harvest ceremonial grade matcha from Kyoto whisked traditionally with warm oat milk or whole milk.',
    notes: ['Umami Smooth', 'Sweet Grass', 'Silky Texture'],
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=800',
    tags: ['Matcha Hit', 'Kyoto Origin']
  }
];

const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1', author: 'Guest A', role: 'Sample review', reviewsCount: 0, photosCount: 0, date: 'Sample', rating: 5,
    comment: "Sample review text. A guest's comment about the salted caramel latte would go here.",
    itemOrdered: 'Iced Salted Caramel Latte', likes: 9,
    ownerResponse: { date: 'Sample', text: 'Sample reply from the owner.' },
  },
  {
    id: 'rev-2', author: 'Guest B', role: 'Sample review', reviewsCount: 0, photosCount: 0, date: 'Sample', rating: 5,
    comment: "Sample review text. A guest's comment about the Spanish latte would go here.",
    itemOrdered: 'Spanish Latte', likes: 8,
  },
  {
    id: 'rev-3', author: 'Guest C', role: 'Sample review', reviewsCount: 0, photosCount: 0, date: 'Sample', rating: 5,
    comment: "Sample review text. A guest's comment about the V60 single origin would go here.",
    itemOrdered: 'Ethiopian V60', likes: 7,
    ownerResponse: { date: 'Sample', text: 'Sample reply from the owner.' },
  },
  {
    id: 'rev-4', author: 'Guest D', role: 'Sample review', reviewsCount: 0, photosCount: 0, date: 'Sample', rating: 5,
    comment: "Sample review text. A guest's comment about the matcha latte would go here.",
    itemOrdered: 'Matcha Latte', likes: 6,
  },
];

const PHOTO_GALLERY: PhotoItem[] = [
  { id: 'p1', url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1000', title: 'Industrial Gold Interior', category: 'vibe' },
  { id: 'p2', url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1000', title: 'Artisanal V60 Extraction', category: 'coffee' },
  { id: 'p3', url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=1000', title: 'Signature Salted Caramel Latte', category: 'coffee' },
  { id: 'p4', url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=1000', title: 'Gourmet Turkey Jam Sandwich', category: 'food' },
  { id: 'p5', url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1000', title: 'Fresh Baked Almond Croissant', category: 'food' },
  { id: 'p6', url: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&q=80&w=1000', title: 'Iced Spanish Latte Refreshment', category: 'coffee' },
  { id: 'p7', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1000', title: 'Cairo Espresso Bar', category: 'vibe' },
  { id: 'p8', url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1000', title: 'Single Origin Bean Showcase', category: 'owner' }
];

// Popular Times Traffic Mock (Friday profile matching prompt)
const POPULAR_TIMES = [
  { hour: '6 AM', busy: 15, label: 'Quiet morning start' },
  { hour: '8 AM', busy: 45, label: 'Morning rush' },
  { hour: '10 AM', busy: 65, label: 'Coffee break crowd' },
  { hour: '12 PM', busy: 50, label: 'Lunch hour' },
  { hour: '2 PM', busy: 75, label: 'Afternoon crowd' },
  { hour: '3 PM', busy: 98, label: 'Peak activity (Usually as busy as it gets)' },
  { hour: '5 PM', busy: 85, label: 'Late afternoon hangout' },
  { hour: '7 PM', busy: 90, label: 'Evening lounge vibes' },
  { hour: '9 PM', busy: 70, label: 'Night time coffee lovers' },
  { hour: '11 PM', busy: 30, label: 'Wind-down hour before 12 AM close' }
];

export default function App() {
  // Navigation & UI States
  const [activeSection, setActiveSection] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedListing, setSavedListing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Menu Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Cart & Order State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('takeaway');
  const [tableNumber, setTableNumber] = useState('T-04');
  const [pickupTime, setPickupTime] = useState('15 mins');
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  // Item Customization Modal
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [custMilk, setCustMilk] = useState('Whole Milk');
  const [custSweetness, setCustSweetness] = useState('Regular (100%)');
  const [custTemp, setCustTemp] = useState('Hot');
  const [custExtraShot, setCustExtraShot] = useState(false);
  const [custNotes, setCustNotes] = useState('');

  // Reviews Filter & Modal
  const [reviewFilterTag, setReviewFilterTag] = useState<string>('all');
  const [reviewsList, setReviewsList] = useState<Review[]>(INITIAL_REVIEWS);
  const [isAddReviewOpen, setIsAddReviewOpen] = useState(false);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewItem, setNewReviewItem] = useState('Iced Salted Caramel Latte');

  // Photo Lightbox
  const [activePhotoCategory, setActivePhotoCategory] = useState<string>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoItem | null>(null);

  // Table Booking Modal
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingName, setBookingName] = useState('');
  const [bookingGuests, setBookingGuests] = useState('2 Guests');
  const [bookingDate, setBookingDate] = useState('Today');
  const [bookingTime, setBookingTime] = useState('7:00 PM');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // FAQ Expand state
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  // Show toast helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Cart Calculations
  const cartSubtotal = useMemo(() => {
    return cart.reduce((total, item) => {
      let itemPrice = item.menuItem.price;
      if (item.extraShot) itemPrice += 20;
      return total + itemPrice * item.quantity;
    }, 0);
  }, [cart]);

  const vatAmount = Math.round(cartSubtotal * 0.14);
  const discountAmount = Math.round(cartSubtotal * (discountPercent / 100));
  const cartTotal = cartSubtotal + vatAmount - discountAmount;

  // Filtered Menu Items
  const filteredMenuItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesTag = !selectedTag || item.tags.includes(selectedTag);
      return matchesCategory && matchesSearch && matchesTag;
    });
  }, [selectedCategory, searchQuery, selectedTag]);

  // Filtered Reviews
  const filteredReviews = useMemo(() => {
    if (reviewFilterTag === 'all') return reviewsList;
    return reviewsList.filter((r) =>
      r.comment.toLowerCase().includes(reviewFilterTag.toLowerCase()) ||
      (r.itemOrdered && r.itemOrdered.toLowerCase().includes(reviewFilterTag.toLowerCase()))
    );
  }, [reviewsList, reviewFilterTag]);

  // Add Item to Cart
  const handleAddToCart = (item: MenuItem) => {
    setCustomizingItem(item);
    setCustMilk('Whole Milk');
    setCustSweetness('Regular (100%)');
    setCustTemp(item.category === 'coldbrew' ? 'Iced' : 'Hot');
    setCustExtraShot(false);
    setCustNotes('');
  };

  const confirmAddToCart = () => {
    if (!customizingItem) return;
    const newItem: CartItem = {
      menuItem: customizingItem,
      quantity: 1,
      milk: custMilk,
      sweetness: custSweetness,
      temperature: custTemp,
      extraShot: custExtraShot,
      specialInstructions: custNotes
    };

    setCart((prev) => [...prev, newItem]);
    setCustomizingItem(null);
    setIsCartOpen(true);
    showToast(`Added ${customizingItem.name} to your order! ☕️`);
  };

  const updateCartQuantity = (index: number, delta: number) => {
    setCart((prev) => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index].quantity = newQty;
      }
      return updated;
    });
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'EMBER10' || promoCode.trim().toUpperCase() === 'CAIRO10') {
      setDiscountPercent(10);
      showToast('🎉 Promo code applied! 10% discount subtracted.');
    } else {
      showToast('❌ Invalid promo code. Try EMBER10');
    }
  };

  const handleCheckout = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
    setCart([]);
    setIsCartOpen(false);
    showToast('✨ Order placed successfully! Our baristas are crafting your coffee.');
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewComment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      author: newReviewAuthor,
      role: 'Added in this demo',
      reviewsCount: 1,
      photosCount: 0,
      date: 'Just now',
      rating: newReviewRating,
      comment: newReviewComment,
      itemOrdered: newReviewItem,
      likes: 0
    };

    setReviewsList((prev) => [newRev, ...prev]);
    setIsAddReviewOpen(false);
    setNewReviewAuthor('');
    setNewReviewComment('');
    showToast('🌟 Thank you for your review! It has been posted.');
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0d0b0a] text-[#e5e2e1] selection:bg-[#d4af37] selection:text-[#100d0b] relative font-sans">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[100] glass-panel-gold px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 border border-[#d4af37]/40 text-[#fffaf0]"
          >
            <Sparkles className="w-5 h-5 text-[#d4af37] animate-pulse" />
            <span className="text-sm font-medium">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP NAVIGATION BAR */}
      <nav className="fixed top-0 w-full z-50 bg-[#0d0b0a]/85 backdrop-blur-md border-b border-[#d4af37]/15 h-20 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] to-[#3d2b1f] p-[1px]">
              <div className="w-full h-full bg-[#0d0b0a] rounded-full flex items-center justify-center group-hover:bg-[#3d2b1f]/50 transition-colors">
                <Coffee className="w-5 h-5 text-[#d4af37]" />
              </div>
            </div>
            <div className="flex flex-col whitespace-nowrap">
              <span className="font-serif-luxury text-2xl font-bold tracking-tight text-[#d4af37]">
                Ninth Ember
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#d0c5af]/70 font-semibold -mt-1">
                Coffee Roasters
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden xl:flex items-center gap-6 whitespace-nowrap">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'menu', label: 'Menu & Order' },
              { id: 'boutique', label: 'Boutique' },
              { id: 'reviews', label: 'Reviews' },
              { id: 'popular-times', label: 'Popular Times' },
              { id: 'directions', label: 'Location' }
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setActiveSection(link.id)}
                className={`text-xs uppercase tracking-[0.15em] font-semibold transition-colors duration-200 relative py-2 ${activeSection === link.id ? 'text-[#d4af37]' : 'text-[#e5e2e1]/80 hover:text-[#d4af37]'
                  }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d4af37]"
                  />
                )}
              </a>
            ))}
          </div>

          {/* Action CTAs & Cart Trigger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-[#1c1b1b] border border-[#d4af37]/20 text-[#d4af37] hover:bg-[#3d2b1f]/40 transition-colors cursor-pointer"
              title="View Order Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#d4af37] text-[#100d0b] font-bold text-[11px] w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsBookingOpen(true)}
              className="hidden sm:inline-flex whitespace-nowrap items-center gap-2 border border-[#d4af37]/50 text-[#d4af37] hover:bg-[#d4af37]/10 px-5 py-2.5 rounded-sm text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              Book Table
            </button>

            <a
              href="#menu"
              className="hidden sm:block whitespace-nowrap bg-[#d4af37] hover:bg-[#f2ca50] text-[#100d0b] px-6 py-2.5 rounded-sm text-xs font-bold tracking-wider uppercase transition-all transform active:scale-95 shadow-lg shadow-[#d4af37]/20"
            >
              Order Online
            </a>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-[#e5e2e1] hover:text-[#d4af37]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <SlidersHorizontal className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden bg-[#100d0b] border-b border-[#d4af37]/20 px-6 py-6 flex flex-col gap-4"
            >
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'menu', label: 'Menu & Highlights' },
                { id: 'boutique', label: 'Boutique Sanctuary' },
                { id: 'reviews', label: 'Reviews & Community' },
                { id: 'popular-times', label: 'Popular Times' },
                { id: 'directions', label: 'Location & Hours' }
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => {
                    setActiveSection(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className="text-sm uppercase tracking-widest font-medium text-[#e5e2e1] hover:text-[#d4af37] py-2 border-b border-[#2a2a2a]"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => {
                    setIsBookingOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 border border-[#d4af37] text-[#d4af37] py-3 text-center text-xs font-bold uppercase tracking-wider rounded-sm"
                >
                  Book Table
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section id="overview" className="relative pt-28 pb-20 lg:pt-36 lg:pb-32 overflow-hidden flex items-center min-h-[90vh]">
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center brightness-[0.32] scale-105 transition-transform duration-1000"
            style={{
              backgroundImage:
                `url('https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=2000')`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b0a] via-[#0d0b0a]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0b0a] via-transparent to-[#0d0b0a]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Main Banner */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 space-y-6"
            >
              {/* Rating badge */}
              <div className="inline-flex flex-wrap items-center gap-3 glass-panel px-4 py-2 rounded-full border border-[#d4af37]/30 text-xs">
                <span className="flex items-center gap-1 text-[#f2ca50] font-bold">
                  <Star className="w-4 h-4 fill-[#f2ca50]" />
                  4.5
                </span>
                <span className="text-[#d0c5af]">(sample rating)</span>
                <span className="text-[#4d4635]">•</span>
                <span className="text-[#d0c5af]">E£1–200 per person</span>
                <span className="text-[#4d4635]">•</span>
                <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Open · Closes 12 AM
                </span>
              </div>

              {/* Display Headline */}
              <h1 className="font-serif-luxury text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] text-[#fffaf0]">
                The Art of the Roast,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f2ca50] to-[#dec1af]">
                  The Soul of the Bean.
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-lg text-[#d0c5af] leading-relaxed max-w-2xl font-normal">
                Directly sourcing the world’s top 1% harvest cherries from high-altitude Ethiopian micro-lots and Brazilian estates. Precision roasted daily in Cairo.
              </p>

              {/* CTA Action Bar */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#menu"
                  className="bg-[#d4af37] hover:bg-[#f2ca50] text-[#100d0b] px-8 py-4 rounded-sm font-bold text-sm uppercase tracking-widest shadow-xl shadow-[#d4af37]/20 flex items-center gap-3 transition-transform hover:-translate-y-0.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Order Online Now
                </a>

                <a
                  href="#directions"
                  className="glass-panel hover:bg-[#3d2b1f]/40 text-[#fffaf0] border border-[#d4af37]/40 px-6 py-4 rounded-sm font-semibold text-sm uppercase tracking-wider flex items-center gap-2 transition-all"
                >
                  <Navigation className="w-4 h-4 text-[#d4af37]" />
                  Directions
                </a>

                <a
                  href="#location"
                  className="p-4 glass-panel rounded-sm text-[#d4af37] hover:border-[#d4af37] transition-all"
                  title="Call Ninth Ember: +20 1X XXXX XXXX"
                >
                  <Phone className="w-5 h-5" />
                </a>

                <button
                  onClick={() => {
                    setSavedListing(!savedListing);
                    showToast(savedListing ? 'Removed from saved places' : 'Saved to your favorite coffee spots! ❤️');
                  }}
                  className={`p-4 glass-panel rounded-sm transition-all ${savedListing ? 'text-rose-500 border-rose-500/50' : 'text-[#d0c5af] hover:text-[#d4af37]'
                    }`}
                  title="Save Listing"
                >
                  <Heart className={`w-5 h-5 ${savedListing ? 'fill-rose-500' : ''}`} />
                </button>
              </div>

              {/* Service Highlights */}
              <div className="flex items-center gap-6 pt-6 border-t border-[#3d2b1f]/50 text-xs text-[#d0c5af]">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#d4af37]" /> Dine-in Experience
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#d4af37]" /> Express Takeaway
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#d4af37]" /> Outdoor Seating
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Quick Info Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="glass-panel p-8 rounded-lg border border-[#d4af37]/30 shadow-2xl relative overflow-hidden space-y-6">
                <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#d4af37]/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif-luxury text-2xl font-bold text-[#fffaf0]">
                      Ninth Ember Boutique
                    </h3>
                    <p className="text-xs text-[#d0c5af] flex items-center gap-1.5 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                      Sample address, Cairo
                    </p>
                  </div>
                  <span className="bg-[#3d2b1f] text-[#d4af37] text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-[#d4af37]/20">
                    Roastery & Cafe
                  </span>
                </div>

                <div className="space-y-4 text-sm text-[#e5e2e1]/90 divide-y divide-[#3d2b1f]/50">
                  <div className="pt-3 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[#d0c5af]">
                      <Clock className="w-4 h-4 text-[#d4af37]" />
                      Operating Hours
                    </span>
                    <span className="font-semibold text-[#fffaf0]">Open · Closes 12 AM</span>
                  </div>

                  <div className="pt-3 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[#d0c5af]">
                      <Phone className="w-4 h-4 text-[#d4af37]" />
                      Direct Phone
                    </span>
                    <a href="#location" className="font-semibold text-[#d4af37] hover:underline">
                      +20 1X XXXX XXXX
                    </a>
                  </div>

                  <div className="pt-3 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[#d0c5af]">
                      <Globe className="w-4 h-4 text-[#d4af37]" />
                      Official Website
                    </span>
                    <a
                      href="#overview"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#d4af37] flex items-center gap-1 hover:underline"
                    >
                      example.com
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="pt-3 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[#d0c5af]">
                      <Navigation className="w-4 h-4 text-[#d4af37]" />
                      Plus Code
                    </span>
                    <span className="font-mono text-xs text-[#fffaf0] bg-[#1c1b1b] px-2 py-1 rounded">
                      Sample code
                    </span>
                  </div>
                </div>

                {/* Quick Order Tabs */}
                <div className="bg-[#100d0b] p-4 rounded border border-[#3d2b1f] space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#d0c5af] font-medium">Order Fulfillment Mode:</span>
                    <span className="text-[#d4af37] font-bold uppercase tracking-wider">Fast Track</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setOrderType('dine-in')}
                      className={`py-2 text-xs font-semibold rounded transition-all ${orderType === 'dine-in'
                          ? 'bg-[#d4af37] text-[#100d0b]'
                          : 'bg-[#1c1b1b] text-[#d0c5af] hover:text-[#fffaf0]'
                        }`}
                    >
                      Dine-in Service
                    </button>
                    <button
                      onClick={() => setOrderType('takeaway')}
                      className={`py-2 text-xs font-semibold rounded transition-all ${orderType === 'takeaway'
                          ? 'bg-[#d4af37] text-[#100d0b]'
                          : 'bg-[#1c1b1b] text-[#d0c5af] hover:text-[#fffaf0]'
                        }`}
                    >
                      Takeaway Express
                    </button>
                  </div>
                </div>

                {/* Recent Visitor Post Highlight */}
                <div className="bg-[#1c1b1b]/80 p-3.5 rounded border-l-2 border-[#d4af37] flex items-center gap-3">
                  <div className="text-xl">☕️</div>
                  <div className="text-xs">
                    <p className="text-[#fffaf0] font-semibold">"Morning coffee with turkey jam sandwich"</p>
                    <p className="text-[#d0c5af]/70 text-[10px]">Updates by visitors · 2 weeks ago</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* POPULAR TIMES GRAPH SECTION */}
      <section id="popular-times" className="py-16 bg-[#100d0b] border-y border-[#3d2b1f]/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[#d4af37] text-xs font-bold uppercase tracking-[0.2em] block mb-2">
                Live Visitor Density
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#fffaf0]">
                Popular Times & Peak Hours
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#d0c5af]">
              <span className="w-3 h-3 rounded-full bg-[#d4af37]" />
              <span>Fridays Traffic Curve (Peak 3 PM - 7 PM)</span>
            </div>
          </div>

          <div className="glass-panel p-8 rounded-lg border border-[#d4af37]/20">
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-3 items-end h-48 pt-6">
              {POPULAR_TIMES.map((time, idx) => {
                const isPeak = time.busy >= 90;
                return (
                  <div key={idx} className="flex flex-col items-center gap-2 group relative h-full justify-end">
                    {/* Hover Tooltip */}
                    <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity bg-[#1c1b1b] text-[#fffaf0] border border-[#d4af37] text-[10px] py-1.5 px-3 rounded shadow-xl whitespace-nowrap pointer-events-none z-20">
                      <p className="font-bold text-[#d4af37]">{time.hour}</p>
                      <p>{time.label}</p>
                    </div>

                    {/* Bar */}
                    <div className="w-full bg-[#2a2a2a] rounded-t overflow-hidden h-full flex items-end">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${time.busy}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: idx * 0.05 }}
                        className={`w-full rounded-t transition-all ${isPeak
                            ? 'bg-gradient-to-t from-[#d4af37] to-[#f2ca50] shadow-lg shadow-[#d4af37]/30'
                            : 'bg-[#3d2b1f] group-hover:bg-[#d4af37]/60'
                          }`}
                      />
                    </div>

                    <span className="text-[10px] text-[#d0c5af] font-medium whitespace-nowrap">
                      {time.hour}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MENU & HIGHLIGHTS SECTION */}
      <section id="menu" className="py-24 bg-[#0d0b0a] relative">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#d4af37] text-xs font-bold uppercase tracking-[0.2em]">
              Crafted Fresh Daily
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#fffaf0]">
              Menu & Boutique Highlights
            </h2>
            <p className="text-[#d0c5af] text-sm sm:text-base">
              From our famous top-tier Iced Salted Caramel Latte to authentic Ethiopian V60 pour-overs and fresh turkey jam sourdough sandwiches.
            </p>
          </div>

          {/* Search & Category Tabs Bar */}
          <div className="glass-panel p-4 rounded-lg mb-12 flex flex-col md:flex-row gap-4 items-center justify-between border border-[#d4af37]/20">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#d0c5af]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search lattes, croissants, V60..."
                className="w-full pl-10 pr-4 py-2 bg-[#100d0b] border border-[#3d2b1f] rounded text-sm text-[#fffaf0] placeholder-[#d0c5af]/50 focus:outline-none focus:border-[#d4af37]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#d0c5af] hover:text-[#fffaf0]"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
              {[
                { id: 'all', label: 'All Items' },
                { id: 'lattes', label: 'Signature Lattes' },
                { id: 'v60', label: 'V60 Pour-Over' },
                { id: 'sandwiches', label: 'Artisan Sandwiches' },
                { id: 'bakery', label: 'Bakery & Croissants' },
                { id: 'coldbrew', label: 'Cold Brew' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSelectedTag(null);
                  }}
                  className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${selectedCategory === cat.id
                      ? 'bg-[#d4af37] text-[#100d0b] shadow-md shadow-[#d4af37]/20'
                      : 'bg-[#1c1b1b] text-[#d0c5af] hover:bg-[#3d2b1f]/50 hover:text-[#fffaf0]'
                    }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Filter Tags */}
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 text-xs">
            <span className="text-[#d0c5af] font-semibold mr-2">Filter Notes:</span>
            {['Popular', 'Fruity & Light', 'Nutty & Chocolaty', 'Sweet & Smooth', 'Gourmet'].map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`px-3 py-1 rounded-full border transition-all whitespace-nowrap ${selectedTag === tag
                    ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#d4af37]'
                    : 'bg-[#100d0b] border-[#3d2b1f] text-[#d0c5af] hover:border-[#d4af37]/50'
                  }`}
              >
                #{tag}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          {filteredMenuItems.length === 0 ? (
            <div className="text-center py-20 glass-panel rounded-lg">
              <Coffee className="w-12 h-12 text-[#d4af37] mx-auto mb-4 opacity-50" />
              <h3 className="font-serif-luxury text-2xl font-bold text-[#fffaf0]">No items match your search</h3>
              <p className="text-xs text-[#d0c5af] mt-2">Try clearing your filters or search for 'Salted Caramel' or 'Turkey'.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedTag(null);
                }}
                className="mt-4 px-4 py-2 bg-[#d4af37] text-[#100d0b] rounded text-xs font-bold uppercase"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredMenuItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="glass-panel rounded-lg overflow-hidden border border-[#d4af37]/20 flex flex-col justify-between group hover:border-[#d4af37]/60 transition-all hover:shadow-2xl hover:shadow-[#d4af37]/10"
                >
                  <div>
                    {/* Item Image Header */}
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#100d0b] via-transparent to-transparent" />

                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {item.popular && (
                          <span className="bg-[#d4af37] text-[#100d0b] font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded shadow-md">
                            ★ Popular
                          </span>
                        )}
                        {item.tags[0] && (
                          <span className="bg-[#100d0b]/80 backdrop-blur-md text-[#fffaf0] border border-[#d4af37]/30 text-[10px] font-medium px-2.5 py-1 rounded">
                            {item.tags[0]}
                          </span>
                        )}
                      </div>

                      {/* Price Tag */}
                      <div className="absolute bottom-3 right-3 bg-[#100d0b]/90 border border-[#d4af37]/40 px-3 py-1 rounded text-right">
                        <span className="text-xs text-[#d0c5af]">E£</span>{' '}
                        <span className="font-serif-luxury text-xl font-bold text-[#d4af37]">{item.price}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-3">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-serif-luxury text-2xl font-bold text-[#fffaf0] group-hover:text-[#d4af37] transition-colors">
                          {item.name}
                        </h3>
                      </div>

                      <p className="text-xs text-[#d0c5af] leading-relaxed line-clamp-3">
                        {item.description}
                      </p>

                      {/* Tasting / Ingredient Notes */}
                      {item.notes && item.notes.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {item.notes.map((note, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] text-[#dec1af] bg-[#3d2b1f]/40 px-2 py-0.5 rounded border border-[#3d2b1f]"
                            >
                              • {note}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Add to Cart CTA */}
                  <div className="p-6 pt-0">
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="w-full py-3 bg-[#1c1b1b] hover:bg-[#d4af37] text-[#d4af37] hover:text-[#100d0b] border border-[#d4af37]/40 hover:border-[#d4af37] rounded text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Add to Order
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BOUTIQUE EXPERIENCE SECTION */}
      <section id="boutique" className="py-24 bg-[#100d0b] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Description */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <span className="text-[#d4af37] text-xs font-bold uppercase tracking-[0.2em] block mb-3">
                  Cairo Sanctuary
                </span>
                <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#fffaf0]">
                  Architectural Elegance Meets Precision Roasting
                </h2>
              </div>

              <p className="text-base text-[#d0c5af] leading-relaxed">
                Designed as a minimalist retreat in the city, our boutique roastery combines raw industrial concrete aesthetics, warm brass fixtures, and specialized Giesen roasting technology.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-2">
                <div className="glass-panel p-5 rounded border border-[#d4af37]/20">
                  <Flame className="w-6 h-6 text-[#d4af37] mb-2" />
                  <h4 className="font-serif-luxury text-lg font-bold text-[#fffaf0]">Giesen Profile Roasts</h4>
                  <p className="text-xs text-[#d0c5af] mt-1">Surgical heat curve logging for every single bean batch.</p>
                </div>

                <div className="glass-panel p-5 rounded border border-[#d4af37]/20">
                  <Award className="w-6 h-6 text-[#d4af37] mb-2" />
                  <h4 className="font-serif-luxury text-lg font-bold text-[#fffaf0]">World Class Baristas</h4>
                  <p className="text-xs text-[#d0c5af] mt-1">Mastery in V60 extraction and latte microfoam art.</p>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="bg-[#d4af37] text-[#100d0b] px-8 py-3.5 rounded text-xs font-bold uppercase tracking-widest hover:bg-[#f2ca50] transition-all cursor-pointer"
                >
                  Reserve Coffee Tasting
                </button>
              </div>
            </div>

            {/* Right Photo Gallery Grid */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div
                  onClick={() => setLightboxPhoto(PHOTO_GALLERY[0])}
                  className="relative h-64 rounded-lg overflow-hidden cursor-pointer group glass-panel border border-[#d4af37]/20"
                >
                  <img
                    src={PHOTO_GALLERY[0].url}
                    alt="Interior Vibe"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#100d0b] via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 left-3 text-xs font-semibold text-[#fffaf0]">
                    Industrial Gold Interior
                  </span>
                </div>

                <div
                  onClick={() => setLightboxPhoto(PHOTO_GALLERY[1])}
                  className="relative h-44 rounded-lg overflow-hidden cursor-pointer group glass-panel border border-[#d4af37]/20"
                >
                  <img
                    src={PHOTO_GALLERY[1].url}
                    alt="V60 Pour Over"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#100d0b] via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 left-3 text-xs font-semibold text-[#fffaf0]">
                    Precision V60 Pour-Over
                  </span>
                </div>
              </div>

              <div className="space-y-4 pt-6">
                <div
                  onClick={() => setLightboxPhoto(PHOTO_GALLERY[3])}
                  className="relative h-44 rounded-lg overflow-hidden cursor-pointer group glass-panel border border-[#d4af37]/20"
                >
                  <img
                    src={PHOTO_GALLERY[3].url}
                    alt="Turkey Jam Sandwich"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#100d0b] via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 left-3 text-xs font-semibold text-[#fffaf0]">
                    Gourmet Turkey Jam Sourdough
                  </span>
                </div>

                <div
                  onClick={() => setLightboxPhoto(PHOTO_GALLERY[2])}
                  className="relative h-64 rounded-lg overflow-hidden cursor-pointer group glass-panel border border-[#d4af37]/20"
                >
                  <img
                    src={PHOTO_GALLERY[2].url}
                    alt="Salted Caramel"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#100d0b] via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-3 left-3 text-xs font-semibold text-[#fffaf0]">
                    Signature Salted Caramel
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS & COMMUNITY SECTION */}
      <section id="reviews" className="py-24 bg-[#0d0b0a] border-t border-[#3d2b1f]/30">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Banner */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-3">
              <span className="text-[#d4af37] text-xs font-bold uppercase tracking-[0.2em]">
                Community Verdict
              </span>
              <h2 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#fffaf0]">
                Voices of the Boutique
              </h2>
              <p className="text-[#d0c5af] text-sm max-w-xl">
                Placeholder text showing how guest reviews would look.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="glass-panel px-6 py-4 rounded-lg border border-[#d4af37]/30 text-center">
                <div className="flex items-center justify-center gap-1 text-[#f2ca50] mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-[#f2ca50]" />
                  ))}
                </div>
                <span className="font-serif-luxury text-3xl font-bold text-[#fffaf0]">4.5</span>
                <span className="text-xs text-[#d0c5af] block mt-0.5">Sample rating</span>
              </div>

              <button
                onClick={() => setIsAddReviewOpen(true)}
                className="bg-[#d4af37] hover:bg-[#f2ca50] text-[#100d0b] px-6 py-4 rounded font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#d4af37]/10 cursor-pointer"
              >
                Write a Review
              </button>
            </div>
          </div>

          {/* Review Filter Tags (Prompt specific mentions) */}
          <div className="flex flex-wrap items-center gap-2 mb-10 pb-2">
            <span className="text-xs text-[#d0c5af] font-semibold mr-2">Mentioned in Reviews:</span>
            {[
              { id: 'all', label: 'All Reviews' },
              { id: 'spanish latte', label: 'spanish latte' },
              { id: 'matcha', label: 'matcha' },
              { id: 'salted caramel', label: 'salted caramel' },
              { id: 'single origin coffee', label: 'single origin coffee' },
              { id: 'v60', label: 'V60 Pour Over' },
              { id: 'turkey', label: 'turkey sandwich' }
            ].map((tag) => (
              <button
                key={tag.id}
                onClick={() => setReviewFilterTag(tag.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${reviewFilterTag === tag.id
                    ? 'bg-[#d4af37] text-[#100d0b] font-bold'
                    : 'bg-[#1c1b1b] text-[#d0c5af] border border-[#3d2b1f] hover:border-[#d4af37]/50'
                  }`}
              >
                {tag.label}
              </button>
            ))}
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredReviews.map((rev) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-panel p-8 rounded-lg border border-[#d4af37]/20 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  {/* Author Header */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#d4af37] to-[#3d2b1f] text-[#100d0b] font-bold flex items-center justify-center font-serif-luxury text-xl">
                        {rev.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-[#fffaf0] text-base">{rev.author}</h4>
                        <p className="text-xs text-[#d0c5af]/80">{rev.role}</p>
                      </div>
                    </div>
                    <span className="text-xs text-[#d0c5af]/60">{rev.date}</span>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-[#f2ca50]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#f2ca50]" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-sm text-[#e5e2e1] leading-relaxed italic">
                    "{rev.comment}"
                  </p>

                  {/* Arabic Translation if present */}
                  {rev.commentAr && (
                    <div className="bg-[#100d0b]/80 p-3 rounded border border-[#3d2b1f] text-xs text-[#d0c5af] space-y-1">
                      <div className="flex items-center gap-1 text-[#d4af37] font-semibold text-[10px] uppercase">
                        <Languages className="w-3 h-3" /> Translation
                      </div>
                      <p>{rev.commentAr}</p>
                    </div>
                  )}

                  {rev.itemOrdered && (
                    <div className="inline-block text-[11px] bg-[#3d2b1f]/40 border border-[#3d2b1f] text-[#d4af37] px-3 py-1 rounded">
                      Ordered: {rev.itemOrdered}
                    </div>
                  )}
                </div>

                {/* Owner Response Box */}
                {rev.ownerResponse && (
                  <div className="mt-4 pt-4 border-t border-[#3d2b1f] bg-[#1c1b1b]/60 p-4 rounded-md space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#d4af37] font-bold">
                      <span className="flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4" /> Response from Ninth Ember Owner
                      </span>
                      <span className="text-[10px] text-[#d0c5af]/60">{rev.ownerResponse.date}</span>
                    </div>
                    <p className="text-xs text-[#d0c5af] leading-relaxed">
                      "{rev.ownerResponse.text}"
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BREW GUIDE & FAQ ACCORDION */}
      <section className="py-20 bg-[#100d0b] border-t border-[#3d2b1f]/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12 space-y-2">
            <span className="text-[#d4af37] text-xs font-bold uppercase tracking-[0.2em]">
              The Roaster's Knowledge
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#fffaf0]">
              The Brew Guide & FAQ
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'What makes Single Origin Ethiopia V60 special?',
                a: 'Our Yirgacheffe harvest is grown at 2,000 meters above sea level in rich volcanic soil. Hand-poured via V60, it highlights subtle peach, wild jasmine, and citrus notes that espresso extraction can mute.'
              },
              {
                q: 'Do you offer custom whole bean bags for home espresso machines?',
                a: 'Yes! All our beans are available in 250g and 1kg sealed foil bags with one-way degassing valves. We can grind them specifically for espresso, V60, French press, or Aeropress.'
              },
              {
                q: 'What is the signature taste of your Iced Salted Caramel Latte?',
                a: 'We hand-craft our caramel syrup in-house daily using real butter and sea salt, blending it with our double ristretto to maintain a perfect balance between sweet caramel and bold espresso.'
              },
              {
                q: 'Where is your Cairo branch located?',
                a: 'We are located in Cairo (sample address). We operate daily from 7:00 AM until 12:00 AM midnight.'
              }
            ].map((faq, idx) => (
              <div key={idx} className="glass-panel rounded-lg border border-[#d4af37]/20 overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full p-6 text-left font-serif-luxury text-xl font-bold text-[#fffaf0] flex justify-between items-center hover:text-[#d4af37] transition-colors"
                >
                  <span>{faq.q}</span>
                  {expandedFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-[#d4af37]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#d0c5af]" />
                  )}
                </button>
                <AnimatePresence>
                  {expandedFaq === idx && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6 text-xs sm:text-sm text-[#d0c5af] leading-relaxed border-t border-[#3d2b1f]/40 pt-4"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION, DIRECTIONS & MAP SECTION */}
      <section id="directions" className="py-24 bg-[#0d0b0a] border-t border-[#3d2b1f]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Address Info */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[#d4af37] text-xs font-bold uppercase tracking-[0.2em]">
                Visit Us in Person
              </span>
              <h2 className="font-serif-luxury text-4xl font-bold text-[#fffaf0]">
                Find Ninth Ember Cairo
              </h2>
              <p className="text-sm text-[#d0c5af] leading-relaxed">
                Conveniently located in Cairo. Featuring indoor climate-controlled seating and an outdoor patio lounge.
              </p>

              <div className="space-y-4 pt-2">
                <div className="glass-panel p-4 rounded flex items-start gap-3 border border-[#d4af37]/20">
                  <MapPin className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-[#fffaf0] text-sm">Full Address</h5>
                    <p className="text-xs text-[#d0c5af] mt-0.5">Sample address, Cairo, Egypt</p>
                    <p className="text-[10px] text-[#d4af37] mt-1 font-mono">Sample code</p>
                  </div>
                </div>

                <div className="glass-panel p-4 rounded flex items-start gap-3 border border-[#d4af37]/20">
                  <Clock className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-[#fffaf0] text-sm">Daily Operating Schedule</h5>
                    <p className="text-xs text-[#d0c5af] mt-0.5">Open 7 days a week · 7:00 AM – 12:00 AM Midnight</p>
                  </div>
                </div>

                <div className="glass-panel p-4 rounded flex items-start gap-3 border border-[#d4af37]/20">
                  <Phone className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-[#fffaf0] text-sm">Customer Support & Inquiries</h5>
                    <a href="#location" className="text-xs text-[#d4af37] hover:underline mt-0.5 block">
                      +20 1X XXXX XXXX
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Cairo"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-[#d4af37] hover:bg-[#f2ca50] text-[#100d0b] py-3.5 rounded text-xs font-bold uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2"
                >
                  <Navigation className="w-4 h-4" />
                  Open Google Maps
                </a>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText('Ninth Ember Coffee Roasters, Sample address, Cairo');
                    showToast('📍 Address copied to clipboard!');
                  }}
                  className="px-4 border border-[#d4af37]/40 text-[#d4af37] hover:bg-[#d4af37]/10 rounded text-xs font-bold"
                  title="Copy Address"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Map Visual Card */}
            <div className="lg:col-span-7 glass-panel p-3 rounded-lg border border-[#d4af37]/30 h-[420px] relative overflow-hidden group">
              <iframe
                title="Ninth Ember Map Location"
                src="https://maps.google.com/maps?q=30.0444,31.2357&z=11&output=embed"
                className="w-full h-full rounded border-0 grayscale invert opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                loading="lazy"
              />
              <div className="absolute bottom-6 left-6 glass-panel-gold px-4 py-2 rounded text-xs font-semibold text-[#fffaf0] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#d4af37]" />
                Ninth Ember Roasters · Cairo
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER & NEWSLETTER */}
      <footer className="bg-[#100d0b] border-t border-[#3d2b1f] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {/* Newsletter Box */}
          <div className="glass-panel p-8 sm:p-12 rounded-lg border border-[#d4af37]/30 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center lg:text-left">
              <h3 className="font-serif-luxury text-3xl font-bold text-[#fffaf0]">
                Join the Fortune Coffee Club
              </h3>
              <p className="text-xs text-[#d0c5af]">
                Subscribe for private invitations to microlot cuppings and 10% off your first online coffee bean order.
              </p>
            </div>

            <div className="flex w-full lg:w-auto max-w-md gap-2">
              <input
                type="email"
                placeholder="Enter your email address"
                className="bg-[#0d0b0a] border border-[#3d2b1f] px-4 py-3 rounded text-xs text-[#fffaf0] focus:outline-none focus:border-[#d4af37] flex-1"
              />
              <button
                onClick={() => showToast('✨ Welcome to the Fortune Club!')}
                className="bg-[#d4af37] text-[#100d0b] px-6 py-3 rounded text-xs font-bold uppercase tracking-wider hover:bg-[#f2ca50] transition-all cursor-pointer whitespace-nowrap"
              >
                Subscribe
              </button>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-xs text-[#d0c5af]">
            <div className="space-y-4">
              <span className="font-serif-luxury text-2xl font-bold text-[#d4af37] block">
                Ninth Ember
              </span>
              <p className="leading-relaxed">
                Elevating Egyptian coffee culture through direct trade micro-lots, precise profile roasting, and signature lattes.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-[#fffaf0] uppercase tracking-wider text-xs">Quick Links</h5>
              <ul className="space-y-2">
                <li><a href="#overview" className="hover:text-[#d4af37]">Overview</a></li>
                <li><a href="#menu" className="hover:text-[#d4af37]">Menu & Ordering</a></li>
                <li><a href="#boutique" className="hover:text-[#d4af37]">Cairo Sanctuary</a></li>
                <li><a href="#reviews" className="hover:text-[#d4af37]">Guest Reviews</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-[#fffaf0] uppercase tracking-wider text-xs">Contact & Hours</h5>
              <p>📍 Sample address, Cairo, Egypt</p>
              <p>📞 +20 1X XXXX XXXX</p>
              <p>⏰ Mon - Sun: 7:00 AM – 12:00 AM</p>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-[#fffaf0] uppercase tracking-wider text-xs">Services</h5>
              <p>• Dine-in Coffee Bar</p>
              <p>• Express Takeaway</p>
              <p>• Wholesale Roasted Beans</p>
              <p>• Barista Masterclasses</p>
            </div>
          </div>

          <div className="pt-8 border-t border-[#3d2b1f]/40 flex flex-col sm:flex-row justify-between items-center text-[11px] text-[#d0c5af]/60 gap-4">
            <p>© {new Date().getFullYear()} Ninth Ember Coffee Roasters. All rights reserved.</p>
            <p>Cairo · E£1–200</p>
          </div>
        </div>
      </footer>

      {/* --- MODALS & DRAWERS --- */}

      {/* ITEM CUSTOMIZATION MODAL */}
      <AnimatePresence>
        {customizingItem && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#0d0b0a]/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-panel w-full max-w-lg rounded-lg border border-[#d4af37]/40 p-6 space-y-6 shadow-2xl relative"
            >
              <button
                onClick={() => setCustomizingItem(null)}
                className="absolute top-4 right-4 text-[#d0c5af] hover:text-[#fffaf0]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex gap-4 items-center">
                <img
                  src={customizingItem.image}
                  alt={customizingItem.name}
                  className="w-20 h-20 rounded object-cover border border-[#d4af37]/30"
                />
                <div>
                  <h3 className="font-serif-luxury text-2xl font-bold text-[#fffaf0]">
                    {customizingItem.name}
                  </h3>
                  <p className="text-sm font-bold text-[#d4af37]">E£ {customizingItem.price}</p>
                </div>
              </div>

              {/* Options */}
              {customizingItem.category === 'lattes' && (
                <div className="space-y-4 text-xs">
                  <div>
                    <label className="text-[#d0c5af] font-semibold block mb-1.5">Temperature</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Hot', 'Iced'].map((t) => (
                        <button
                          key={t}
                          onClick={() => setCustTemp(t)}
                          className={`py-2 rounded border transition-all ${custTemp === t
                              ? 'bg-[#d4af37] text-[#100d0b] font-bold border-[#d4af37]'
                              : 'bg-[#100d0b] text-[#d0c5af] border-[#3d2b1f]'
                            }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[#d0c5af] font-semibold block mb-1.5">Milk Option</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Whole Milk', 'Oat Milk (+E£15)', 'Almond Milk (+E£15)'].map((m) => (
                        <button
                          key={m}
                          onClick={() => setCustMilk(m)}
                          className={`py-2 px-1 rounded text-[11px] border transition-all ${custMilk === m
                              ? 'bg-[#d4af37] text-[#100d0b] font-bold border-[#d4af37]'
                              : 'bg-[#100d0b] text-[#d0c5af] border-[#3d2b1f]'
                            }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[#d0c5af] font-semibold block mb-1.5">Sweetness</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Less Sweet (50%)', 'Regular (100%)', 'Extra Sweet'].map((s) => (
                        <button
                          key={s}
                          onClick={() => setCustSweetness(s)}
                          className={`py-2 rounded text-[11px] border transition-all ${custSweetness === s
                              ? 'bg-[#d4af37] text-[#100d0b] font-bold border-[#d4af37]'
                              : 'bg-[#100d0b] text-[#d0c5af] border-[#3d2b1f]'
                            }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <label className="flex items-center gap-2 cursor-pointer text-[#fffaf0]">
                      <input
                        type="checkbox"
                        checked={custExtraShot}
                        onChange={(e) => setCustExtraShot(e.target.checked)}
                        className="accent-[#d4af37] w-4 h-4"
                      />
                      Add Extra Ristretto Espresso Shot (+E£20)
                    </label>
                  </div>
                </div>
              )}

              {/* Special Instructions */}
              <div>
                <label className="text-[#d0c5af] text-xs font-semibold block mb-1.5">
                  Barista Notes / Special Instructions
                </label>
                <input
                  type="text"
                  value={custNotes}
                  onChange={(e) => setCustNotes(e.target.value)}
                  placeholder="e.g. Extra hot, separate ice cup..."
                  className="w-full px-3 py-2 bg-[#100d0b] border border-[#3d2b1f] rounded text-xs text-[#fffaf0] focus:border-[#d4af37]"
                />
              </div>

              <button
                onClick={confirmAddToCart}
                className="w-full py-3.5 bg-[#d4af37] text-[#100d0b] font-bold rounded uppercase tracking-wider text-xs hover:bg-[#f2ca50] transition-all cursor-pointer"
              >
                Confirm & Add to Order
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SHOPPING CART DRAWER */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-[90] flex justify-end bg-[#0d0b0a]/70 backdrop-blur-sm">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-md bg-[#100d0b] border-l border-[#d4af37]/30 h-full p-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#3d2b1f] pb-4">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#d4af37]" />
                    <h3 className="font-serif-luxury text-2xl font-bold text-[#fffaf0]">Your Order</h3>
                  </div>
                  <button onClick={() => setIsCartOpen(false)} className="text-[#d0c5af] hover:text-[#fffaf0]">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Dine-in vs Takeaway selector */}
                <div className="bg-[#1c1b1b] p-3 rounded border border-[#3d2b1f] flex gap-2">
                  <button
                    onClick={() => setOrderType('dine-in')}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded ${orderType === 'dine-in' ? 'bg-[#d4af37] text-[#100d0b]' : 'text-[#d0c5af]'
                      }`}
                  >
                    Dine-in (Table)
                  </button>
                  <button
                    onClick={() => setOrderType('takeaway')}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded ${orderType === 'takeaway' ? 'bg-[#d4af37] text-[#100d0b]' : 'text-[#d0c5af]'
                      }`}
                  >
                    Takeaway Express
                  </button>
                </div>

                {orderType === 'dine-in' ? (
                  <div className="flex items-center justify-between text-xs text-[#d0c5af] bg-[#100d0b] p-2.5 rounded border border-[#3d2b1f]">
                    <span>Table Designation:</span>
                    <input
                      type="text"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="bg-[#1c1b1b] px-2 py-1 rounded text-center font-bold text-[#d4af37] w-20 border border-[#3d2b1f]"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-xs text-[#d0c5af] bg-[#100d0b] p-2.5 rounded border border-[#3d2b1f]">
                    <span>Estimated Pickup Time:</span>
                    <select
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="bg-[#1c1b1b] px-2 py-1 rounded font-bold text-[#d4af37] border border-[#3d2b1f]"
                    >
                      <option>10 mins</option>
                      <option>15 mins</option>
                      <option>20 mins</option>
                      <option>30 mins</option>
                    </select>
                  </div>
                )}

                {/* Cart Items List */}
                {cart.length === 0 ? (
                  <div className="text-center py-16 text-[#d0c5af] space-y-3">
                    <Coffee className="w-12 h-12 text-[#d4af37]/40 mx-auto" />
                    <p className="text-sm">Your order is currently empty.</p>
                    <p className="text-xs text-[#d0c5af]/60">Select items from our menu to start.</p>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                    {cart.map((item, idx) => (
                      <div
                        key={idx}
                        className="glass-panel p-3.5 rounded border border-[#3d2b1f] flex justify-between gap-3 text-xs"
                      >
                        <div className="space-y-1">
                          <p className="font-bold text-[#fffaf0]">{item.menuItem.name}</p>
                          <p className="text-[10px] text-[#d0c5af]">
                            {item.milk} • {item.sweetness} {item.extraShot ? '• +Extra Shot' : ''}
                          </p>
                          <p className="font-semibold text-[#d4af37]">
                            E£ {item.menuItem.price + (item.extraShot ? 20 : 0)} x {item.quantity}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateCartQuantity(idx, -1)}
                            className="w-6 h-6 rounded bg-[#1c1b1b] flex items-center justify-center text-[#d0c5af] hover:text-[#fffaf0]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-bold text-[#fffaf0]">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(idx, 1)}
                            className="w-6 h-6 rounded bg-[#1c1b1b] flex items-center justify-center text-[#d0c5af] hover:text-[#fffaf0]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Summary Footer */}
              {cart.length > 0 && (
                <div className="border-t border-[#3d2b1f] pt-4 space-y-4">
                  {/* Promo Input */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo Code (e.g. EMBER10)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 bg-[#100d0b] border border-[#3d2b1f] px-3 py-2 rounded text-xs text-[#fffaf0] focus:border-[#d4af37]"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="px-3 py-2 bg-[#3d2b1f] hover:bg-[#d4af37] text-[#d4af37] hover:text-[#100d0b] rounded text-xs font-bold transition-all"
                    >
                      Apply
                    </button>
                  </div>

                  <div className="space-y-2 text-xs text-[#d0c5af]">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-[#fffaf0]">E£ {cartSubtotal}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Discount ({discountPercent}%)</span>
                        <span>- E£ {discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>VAT (14%)</span>
                      <span className="text-[#fffaf0]">E£ {vatAmount}</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-[#d4af37] pt-2 border-t border-[#3d2b1f]">
                      <span>Total Amount</span>
                      <span>E£ {cartTotal}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full py-4 bg-[#d4af37] hover:bg-[#f2ca50] text-[#100d0b] font-bold text-xs uppercase tracking-widest rounded shadow-xl transition-all cursor-pointer"
                  >
                    Submit Order to Barista
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* TABLE BOOKING MODAL */}
      <AnimatePresence>
        {isBookingOpen && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#0d0b0a]/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-panel w-full max-w-md rounded-lg border border-[#d4af37]/40 p-6 space-y-6 shadow-2xl relative"
            >
              <button
                onClick={() => setIsBookingOpen(false)}
                className="absolute top-4 right-4 text-[#d0c5af] hover:text-[#fffaf0]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <h3 className="font-serif-luxury text-2xl font-bold text-[#fffaf0]">
                  Reserve Table / Tasting
                </h3>
                <p className="text-xs text-[#d0c5af]">
                  Cairo Boutique Branch
                </p>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="text-[#d0c5af] block mb-1 font-semibold">Your Full Name</label>
                  <input
                    type="text"
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3 py-2 bg-[#100d0b] border border-[#3d2b1f] rounded text-[#fffaf0] focus:border-[#d4af37]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[#d0c5af] block mb-1 font-semibold">Party Size</label>
                    <select
                      value={bookingGuests}
                      onChange={(e) => setBookingGuests(e.target.value)}
                      className="w-full px-3 py-2 bg-[#100d0b] border border-[#3d2b1f] rounded text-[#fffaf0]"
                    >
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>4 Guests</option>
                      <option>6+ Guests (Lounge)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[#d0c5af] block mb-1 font-semibold">Time Slot</label>
                    <select
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full px-3 py-2 bg-[#100d0b] border border-[#3d2b1f] rounded text-[#fffaf0]"
                    >
                      <option>6:00 PM</option>
                      <option>7:00 PM</option>
                      <option>8:30 PM</option>
                      <option>10:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  confetti({ particleCount: 80, spread: 60 });
                  setIsBookingOpen(false);
                  showToast('🎉 Table reservation confirmed! We look forward to hosting you.');
                }}
                className="w-full py-3.5 bg-[#d4af37] text-[#100d0b] font-bold rounded text-xs uppercase tracking-wider hover:bg-[#f2ca50] transition-all cursor-pointer"
              >
                Confirm Reservation
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* WRITE A REVIEW MODAL */}
      <AnimatePresence>
        {isAddReviewOpen && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#0d0b0a]/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-panel w-full max-w-md rounded-lg border border-[#d4af37]/40 p-6 space-y-6 shadow-2xl relative"
            >
              <button
                onClick={() => setIsAddReviewOpen(false)}
                className="absolute top-4 right-4 text-[#d0c5af] hover:text-[#fffaf0]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <h3 className="font-serif-luxury text-2xl font-bold text-[#fffaf0]">
                  Write a Guest Review
                </h3>
                <p className="text-xs text-[#d0c5af]">
                  Share your Ninth Ember experience with the Cairo community.
                </p>
              </div>

              <form onSubmit={handleAddReview} className="space-y-4 text-xs">
                <div>
                  <label className="text-[#d0c5af] block mb-1 font-semibold">Your Name</label>
                  <input
                    type="text"
                    required
                    value={newReviewAuthor}
                    onChange={(e) => setNewReviewAuthor(e.target.value)}
                    placeholder="e.g. Karim S."
                    className="w-full px-3 py-2 bg-[#100d0b] border border-[#3d2b1f] rounded text-[#fffaf0] focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="text-[#d0c5af] block mb-1 font-semibold">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewReviewRating(star)}
                        className={`p-2 rounded ${newReviewRating >= star ? 'text-[#f2ca50]' : 'text-[#3d2b1f]'
                          }`}
                      >
                        <Star className="w-6 h-6 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[#d0c5af] block mb-1 font-semibold">Favorite Drink / Food Item</label>
                  <input
                    type="text"
                    value={newReviewItem}
                    onChange={(e) => setNewReviewItem(e.target.value)}
                    placeholder="e.g. Iced Salted Caramel Latte"
                    className="w-full px-3 py-2 bg-[#100d0b] border border-[#3d2b1f] rounded text-[#fffaf0] focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="text-[#d0c5af] block mb-1 font-semibold">Review Comments</label>
                  <textarea
                    required
                    rows={4}
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    placeholder="Write about the coffee flavor, barista service, or atmosphere..."
                    className="w-full px-3 py-2 bg-[#100d0b] border border-[#3d2b1f] rounded text-[#fffaf0] focus:border-[#d4af37]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#d4af37] text-[#100d0b] font-bold rounded text-xs uppercase tracking-wider hover:bg-[#f2ca50] transition-all cursor-pointer"
                >
                  Post Review
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PHOTO LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxPhoto && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0d0b0a]/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-4xl w-full bg-[#100d0b] rounded-lg overflow-hidden border border-[#d4af37]/40 shadow-2xl"
            >
              <button
                onClick={() => setLightboxPhoto(null)}
                className="absolute top-4 right-4 z-10 bg-[#100d0b]/80 p-2 rounded-full text-[#fffaf0] hover:text-[#d4af37]"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative max-h-[80vh] overflow-hidden">
                <img
                  src={lightboxPhoto.url}
                  alt={lightboxPhoto.title}
                  className="w-full h-full object-contain max-h-[75vh]"
                />
              </div>

              <div className="p-4 bg-[#100d0b] border-t border-[#3d2b1f] flex justify-between items-center text-xs">
                <span className="font-serif-luxury text-xl font-bold text-[#fffaf0]">
                  {lightboxPhoto.title}
                </span>
                <span className="text-[#d4af37] uppercase tracking-wider font-semibold">
                  Ninth Ember Cairo
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
