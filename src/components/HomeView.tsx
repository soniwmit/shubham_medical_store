import { useState } from "react";
import { 
  ShieldCheck, UserCheck, CircleDollarSign, Zap, FileText, Heart, Home, 
  MessageSquareText, ChevronDown, Star, MapPin, Phone, Clock, ArrowRight,
  Tablet, Pill, Flame, Syringe, Thermometer, Dumbbell, Smile, Sparkles, 
  Baby, Hand, Accessibility, GlassWater, Award, Users, Tag, Plus, Check
} from "lucide-react";
import { 
  CHOOSE_US_DATA, CATEGORIES_DATA, TRUST_FACTORS, FAQS_DATA, TESTIMONIALS_DATA, BUSINESS_INFO 
} from "../data";
import MedicineSearch from "./MedicineSearch";
import { Medicine } from "../types";

// Import generated asset images safely
import heroBanner from "../assets/images/pharmacy_hero_banner_1783930817958.jpg";

interface HomeViewProps {
  setCurrentTab: (tab: string) => void;
  openOrderModal: () => void;
  onSelectMedicine: (med: Medicine) => void;
}

// Icon mapper for dynamic renders
const LucideIcon = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case "ShieldCheck": return <ShieldCheck className={className} />;
    case "UserCheck": return <UserCheck className={className} />;
    case "CircleDollarSign": return <CircleDollarSign className={className} />;
    case "Zap": return <Zap className={className} />;
    case "FileText": return <FileText className={className} />;
    case "Heart": return <Heart className={className} />;
    case "Home": return <Home className={className} />;
    case "MessageSquareText": return <MessageSquareText className={className} />;
    case "Tablet": return <Tablet className={className} />;
    case "Pills": return <Pill className={className} />;
    case "Flame": return <Flame className={className} />;
    case "Syringe": return <Syringe className={className} />;
    case "HeartPulse": return <Thermometer className={className} />;
    case "Dumbbell": return <Dumbbell className={className} />;
    case "Smile": return <Smile className={className} />;
    case "Sparkles": return <Sparkles className={className} />;
    case "Baby": return <Baby className={className} />;
    case "Hand": return <Hand className={className} />;
    case "Accessibility": return <Accessibility className={className} />;
    case "GlassWater": return <GlassWater className={className} />;
    case "Award": return <Award className={className} />;
    case "Users": return <Users className={className} />;
    case "Tag": return <Tag className={className} />;
    case "MapPin": return <MapPin className={className} />;
    default: return <Plus className={className} />;
  }
};

export default function HomeView({ setCurrentTab, openOrderModal, onSelectMedicine }: HomeViewProps) {
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  return (
    <div className="font-sans">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center bg-slate-900 overflow-hidden py-16 text-left">
        {/* Background Image overlay with vignette */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBanner} 
            alt="Shubham Medical Store pharmacy environment" 
            className="w-full h-full object-cover opacity-35 scale-105 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
        </div>

        {/* Content container */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full text-white">
          <div className="max-w-2xl space-y-6">
            
            <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 rounded-full text-[10px] font-bold uppercase tracking-wider">
              Your Trusted Pharmacy in Belaganj
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.9] uppercase">
              SHUBHAM MEDICAL STORE <br />
              <span className="text-emerald-400 italic font-sans text-2xl sm:text-3xl lg:text-4xl tracking-normal mt-2 block font-normal lowercase">
                your trusted pharmacy in bela.
              </span>
            </h1>

            <p className="text-slate-300 text-sm leading-relaxed max-w-xl font-medium">
              Providing 100% genuine medicines, professional healthcare supplies, high-quality surgical items, baby care essentials, and daily hygiene products at honest, affordable prices.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-blue-500/25"
                style={{ minHeight: "44px" }}
              >
                <Phone className="h-4 w-4" />
                <span>Call: {BUSINESS_INFO.phone}</span>
              </a>

              <button 
                onClick={openOrderModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-emerald-500/25"
                style={{ minHeight: "44px" }}
              >
                <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                <span>WhatsApp Order</span>
              </button>

              <a 
                href="https://maps.google.com/?q=Shubham+Medical+Store+Belaganj+Bihar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 border-2 border-slate-800 text-slate-200 font-bold text-xs uppercase tracking-wider transition-all"
                style={{ minHeight: "44px" }}
              >
                <MapPin className="h-4 w-4 text-rose-500" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Mini Trust Stats */}
            <div className="grid grid-cols-3 gap-4 pt-10 border-t border-slate-800 max-w-lg text-left">
              <div>
                <p className="text-2xl font-black text-emerald-400">100%</p>
                <p className="text-xs text-slate-400">Genuine Stocks</p>
              </div>
              <div>
                <p className="text-2xl font-black text-emerald-400">8+ Yrs</p>
                <p className="text-xs text-slate-400">Serving Belaganj</p>
              </div>
              <div>
                <p className="text-2xl font-black text-emerald-400">10k+</p>
                <p className="text-xs text-slate-400">Happy Patients</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SEARCH INVENTORY UTILITY (High value feature) */}
      <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <MedicineSearch onSelectMedicine={onSelectMedicine} />
      </section>

      {/* 2. WHY CHOOSE US */}
      <section className="py-16 bg-white dark:bg-slate-900/40 text-center transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1.5 block">Core Strengths</span>
            <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">
              Why Choose Shubham Medical Store?
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xl mx-auto">
              Our patients' health and convenience are our highest priority. We go the extra mile to provide a high-trust pharmacy experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {CHOOSE_US_DATA.map((item) => (
              <div 
                key={item.id} 
                className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-emerald-500 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-4">
                    <LucideIcon name={item.icon} className="h-6 w-6" />
                  </div>
                  <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. FEATURED CATEGORIES */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950/60 text-center transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1.5 block">Store Departments</span>
            <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">
              Shop by Medicine Categories
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xl mx-auto">
              We stock an extensive inventory of therapeutics and healthcare goods to treat any condition quickly.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-left">
            {CATEGORIES_DATA.map((category) => (
              <div 
                key={category.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-150 dark:border-slate-800 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div className="p-2.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg">
                      <LucideIcon name={category.icon} className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-black text-blue-600 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-0.5 rounded border border-blue-100 dark:border-blue-900/30">
                      {category.count}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                    {category.name}
                  </h4>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1.5 leading-snug">
                    {category.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <button 
              onClick={() => setCurrentTab("services")}
              className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
            >
              <span>Explore detailed departments</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. WHY CUSTOMERS TRUST US */}
      <section className="py-16 bg-white dark:bg-slate-900/40 transition-colors duration-300 text-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto mb-12">
            <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1.5 block">Community Care</span>
            <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">
              Why Customers Trust Us
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Serving our community with maximum responsibility, hygiene, and ethical medical standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {TRUST_FACTORS.map((factor, index) => (
              <div 
                key={index}
                className="flex items-start space-x-4 p-5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 shrink-0">
                  <LucideIcon name={factor.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                    {factor.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {factor.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. WORKING PROCESS */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950/60 transition-colors duration-300 text-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto mb-12">
            <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1.5 block">Simple Process</span>
            <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">
              How to Get Your Medicines Fast
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              We make the ordering and pickup process completely effortless for rural and town patients.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {[
              { step: "01", title: "Visit Store / Share Pic", desc: "Walk into our store in Belaganj or upload your prescription via our online WhatsApp Form." },
              { step: "02", title: "Pharmacist Verification", desc: "Our certified druggist carefully reads, selects, and verifies batch codes and expiry dates." },
              { step: "03", title: "Double-Checked Packing", desc: "Medicines are safely labeled, temperature safeguarded, and neatly packaged for safety." },
              { step: "04", title: "Easy Payment & Pickup", desc: "Pay securely via Cash, PhonePe/UPI, Cards, and collect your packet with detailed dosing advice." }
            ].map((proc, index) => (
              <div key={index} className="relative p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                <span className="absolute right-4 top-4 font-display font-black text-3xl text-emerald-500/10 dark:text-emerald-400/10 leading-none">
                  {proc.step}
                </span>
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-2">
                  {proc.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                  {proc.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. CUSTOMER TESTIMONIALS */}
      <section id="testimonials" className="py-16 bg-white dark:bg-slate-900/40 transition-colors duration-300 text-center scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto mb-12">
            <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1.5 block">Patient Stories</span>
            <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">
              What Our Community Says
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Here are reviews from verified local patients and healthcare practitioners in Belaganj, Gaya.
            </p>
          </div>

          {/* Testimonial grid - minimum 6 reviews */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {TESTIMONIALS_DATA.map((rev) => (
              <div 
                key={rev.id}
                className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between hover:shadow-sm"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex text-amber-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-current" />
                    ))}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="flex items-center space-x-3 mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
                  <img 
                    src={rev.avatar} 
                    alt={rev.name} 
                    className="h-10 w-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="font-bold text-sm text-slate-900 dark:text-white leading-none">
                      {rev.name}
                    </h5>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {rev.role} &bull; {rev.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Google Reviews rating counter banner */}
          <div className="mt-10 max-w-lg mx-auto bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-150 dark:border-slate-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold">G</div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-900 dark:text-white">Google Reviews</p>
                <p className="text-[10px] text-slate-400">Verified Business Rating</p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center text-amber-400 font-bold text-sm gap-1">
                <Star className="h-4 w-4 fill-current" />
                <span>4.9 / 5.0</span>
              </div>
              <p className="text-[10px] text-slate-400">Based on 140+ responses</p>
            </div>
          </div>

        </div>
      </section>

      {/* 7. FAQ SECTION (10 FAQs) */}
      <section id="faq" className="py-16 bg-slate-50 dark:bg-slate-950/60 transition-colors duration-300 text-center scroll-mt-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10">
            <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1.5 block">Common Questions</span>
            <h3 className="font-display text-3xl sm:text-4xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">
              Pharmacy FAQs & Guidance
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Read quick answers to standard questions regarding prescriptions, medicines, baby segments, and ordering.
            </p>
          </div>

          <div className="space-y-3.5 text-left">
            {FAQS_DATA.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex justify-between items-center px-5 py-4 text-left font-display font-bold text-sm text-slate-800 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus:outline-none cursor-pointer"
                    style={{ minHeight: "44px" }}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-blue-600 dark:text-blue-400" : ""}`} />
                  </button>

                  <div 
                    className={`transition-all duration-300 overflow-hidden ${
                      isOpen ? "max-h-[300px] border-t border-slate-100 dark:border-slate-800" : "max-h-0"
                    }`}
                  >
                    <p className="p-5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50/50 dark:bg-slate-950/50">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 8. GOOGLE MAP SECTION */}
      <section className="relative h-[400px] w-full border-t border-b border-slate-200 dark:border-slate-800">
        {/* Fullwidth responsive Google Map block */}
        <iframe 
          title="Shubham Medical Store Google Map Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14454.498418042468!2d84.9667!3d24.9754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f3299719326eb1%3A0xda20cc07df3fbb37!2sBelaganj%2C%20Bihar%20804403!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full"
        ></iframe>

        {/* Floating location details box on map */}
        <div className="absolute bottom-6 left-6 z-10 max-w-sm bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl hidden md:block text-left">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-rose-100 text-rose-600 rounded-lg">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-bold font-display text-sm text-slate-950 dark:text-white">Shop Location</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                Shop No. 12, Shubham House, Men Road, near Kali Mandir, Belaganj, Bihar 804403, India
              </p>
              <div className="mt-3 flex gap-2">
                <a 
                  href="https://maps.google.com/?q=Shubham+Medical+Store+Belaganj+Bihar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-[11px] rounded transition-all"
                >
                  Open Navigation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONTACT CTA */}
      <section className="py-20 bg-blue-900 text-white text-center relative overflow-hidden">
        <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl"></div>
        <div className="absolute -left-16 -top-16 w-64 h-64 bg-blue-600/15 rounded-full blur-3xl"></div>
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 block mb-3">URGENT HEALTHCARE ASSISTANCE</span>
          <h3 className="font-display text-4xl sm:text-5xl font-black tracking-tighter uppercase leading-none mb-4">NEED MEDICINES URGENTLY?</h3>
          <p className="text-slate-200 text-sm max-w-xl mx-auto leading-relaxed">
            Order directly by calling our Belaganj hotline, or send your prescription photo via WhatsApp for immediate verification and fast preparation!
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a 
              href={`tel:${BUSINESS_INFO.phone}`}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-black px-8 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all shadow-xl shadow-blue-950/40"
              style={{ minHeight: "48px" }}
            >
              <Phone className="h-4.5 w-4.5 text-white" />
              <span>Call Store: {BUSINESS_INFO.phone}</span>
            </a>
            <button 
              onClick={openOrderModal}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black px-8 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all cursor-pointer shadow-xl shadow-emerald-950/40"
              style={{ minHeight: "48px" }}
            >
              <MessageSquareText className="h-4.5 w-4.5 text-white" />
              <span>Order on WhatsApp</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
