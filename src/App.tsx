import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SEO from "./components/SEO";
import HomeView from "./components/HomeView";
import AboutView from "./components/AboutView";
import ServicesView from "./components/ServicesView";
import GalleryView from "./components/GalleryView";
import ContactView from "./components/ContactView";
import WhatsAppOrderForm from "./components/WhatsAppOrderForm";
import { BUSINESS_INFO } from "./data";
import { Medicine } from "./types";
import { useTracker } from "./hooks/useTracker";
import { 
  Phone, MessageSquare, ChevronUp, Clock, MapPin, 
  Shield, Check, FileText, AlertTriangle 
} from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");

  // Global tracker hook for analytics and session tracking
  useTracker(currentTab);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const local = localStorage.getItem("shubham_theme");
    if (local) return local === "dark";
    return false;
  });

  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<"privacy" | "terms" | "disclaimer" | null>(null);
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Sync dark mode class with root html element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("shubham_theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("shubham_theme", "light");
    }
  }, [darkMode]);

  // Back to top scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openWhatsAppOrder = () => {
    setOrderModalOpen(true);
  };

  const handleSelectMedicineFromSearch = (med: Medicine) => {
    setSelectedMedicine(med);
    setOrderModalOpen(true);
  };

  const renderActiveView = () => {
    switch (currentTab) {
      case "home":
        return (
          <HomeView 
            setCurrentTab={setCurrentTab} 
            openOrderModal={openWhatsAppOrder}
            onSelectMedicine={handleSelectMedicineFromSearch}
          />
        );
      case "about":
        return <AboutView />;
      case "services":
        return <ServicesView openOrderModal={openWhatsAppOrder} />;
      case "gallery":
        return <GalleryView />;
      case "contact":
        return <ContactView />;
      default:
        return (
          <HomeView 
            setCurrentTab={setCurrentTab} 
            openOrderModal={openWhatsAppOrder}
            onSelectMedicine={handleSelectMedicineFromSearch}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-850 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-blue-600/20">
      
      {/* 1. DYNAMIC SEO & SCHEMAS */}
      <SEO 
        pageTitle={currentTab.charAt(0).toUpperCase() + currentTab.slice(1)} 
        description={`Shubham Medical Store in Belaganj, Bihar - Your trusted healthcare partner. We provide genuine medicines, surgical supplies, and baby products. Page: ${currentTab}`}
        tab={currentTab}
      />

      {/* 2. STICKY HEADER */}
      <Header 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        openOrderModal={openWhatsAppOrder}
      />

      {/* 3. BREADCRUMBS (For non-home subpages) */}
      {currentTab !== "home" && (
        <div className="bg-slate-100 dark:bg-slate-900/60 py-3 transition-colors">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center space-x-2 text-left">
            <span 
              onClick={() => setCurrentTab("home")} 
              className="hover:text-blue-600 cursor-pointer"
            >
              Home
            </span>
            <span>&bull;</span>
            <span className="text-slate-800 dark:text-slate-200 capitalize">
              {currentTab}
            </span>
          </div>
        </div>
      )}

      {/* 4. ACTIVE TAB MAIN VIEW */}
      <main className="flex-grow">
        {renderActiveView()}
      </main>

      {/* 5. FOOTER */}
      <Footer 
        setCurrentTab={setCurrentTab} 
        openOrderModal={openWhatsAppOrder}
        openLegalModal={(type) => setLegalModalType(type)}
      />

      {/* 6. FLOATING CALL & WHATSAPP BUTTONS */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Back To Top */}
        {showBackToTop && (
          <button
            onClick={handleScrollToTop}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 shadow-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
            title="Back to Top"
            style={{ minHeight: "44px", minWidth: "44px" }}
          >
            <ChevronUp className="h-5 w-5" />
          </button>
        )}

        {/* Floating Call Button */}
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl hover:bg-blue-700 hover:scale-105 transition-all md:hidden"
          title="Call Pharmacy Hotline"
          style={{ minHeight: "48px", minWidth: "48px" }}
        >
          <Phone className="h-5 w-5" />
        </a>

        {/* Floating WhatsApp Action Button */}
        <button
          onClick={openWhatsAppOrder}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-2xl hover:bg-emerald-700 hover:scale-105 transition-all animate-bounce cursor-pointer"
          title="Open WhatsApp Order Form"
          style={{ minHeight: "48px", minWidth: "48px" }}
        >
          <MessageSquare className="h-6 w-6" />
        </button>
      </div>

      {/* 7. WHATSAPP ORDER MODAL */}
      <WhatsAppOrderForm 
        isOpen={orderModalOpen} 
        onClose={() => {
          setOrderModalOpen(false);
          setSelectedMedicine(null); // reset selected medicine
        }} 
      />

      {/* 8. PRODUCT DETAIL INJECTOR OVERLAY */}
      {selectedMedicine && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl text-left">
            <div className="flex justify-between items-start mb-3">
              <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-0.5 rounded border border-blue-100 dark:border-blue-900/30">
                {selectedMedicine.type} &bull; {selectedMedicine.category}
              </span>
              <button 
                onClick={() => setSelectedMedicine(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer"
              >
                Close
              </button>
            </div>
            <h4 className="font-display font-black text-lg text-slate-950 dark:text-white uppercase tracking-tight">{selectedMedicine.name}</h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{selectedMedicine.description}</p>
            
            <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-100 dark:border-slate-800 mt-4 text-xs text-slate-500 space-y-1">
              <p><strong>Dosing Instruction:</strong> {selectedMedicine.usage}</p>
              <p><strong>Est. Price:</strong> <span className="text-slate-950 dark:text-white font-black">{selectedMedicine.price}</span></p>
              <p><strong>Doctor prescription required:</strong> {selectedMedicine.requiresPrescription ? "Yes (Mandatory)" : "No (OTC)"}</p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <button 
                onClick={() => setSelectedMedicine(null)}
                className="py-2.5 px-4 text-xs font-bold uppercase tracking-wider rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-white transition-colors cursor-pointer"
                style={{ minHeight: "40px" }}
              >
                Go Back
              </button>
              <button 
                onClick={() => {
                  setOrderModalOpen(true);
                }}
                className="py-2.5 px-4 text-xs font-black uppercase tracking-wider rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer"
                style={{ minHeight: "40px" }}
              >
                Continue Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 9. LEGAL POPUP MODALS */}
      {legalModalType && (
        <div 
          className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto animate-fade-in"
          onClick={() => setLegalModalType(null)}
        >
          <div 
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 w-full max-w-xl text-left my-8"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-4 border-b border-slate-150 dark:border-slate-800 mb-5">
              <h3 className="font-display font-black text-lg text-slate-950 dark:text-white flex items-center gap-2 uppercase tracking-tight">
                {legalModalType === "privacy" && <Shield className="h-5 w-5 text-blue-600" />}
                {legalModalType === "terms" && <FileText className="h-5 w-5 text-blue-600" />}
                {legalModalType === "disclaimer" && <AlertTriangle className="h-5 w-5 text-rose-500" />}
                <span>{legalModalType} policy</span>
              </h3>
              <button 
                onClick={() => setLegalModalType(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-1"
                style={{ minHeight: "44px", minWidth: "44px" }}
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {legalModalType === "privacy" && (
                <>
                  <p>Shubham Medical Store respects your privacy. We do not sell, leak, or share your medical prescriptions or personal data with third-party tracking networks.</p>
                  <p><strong>1. Information Collection:</strong> When you use our WhatsApp Order Form or contact form, we collect your name, phone number, and prescription details strictly to fulfill your orders.</p>
                  <p><strong>2. Storage:</strong> We do not store any digital database of your prescriptions online; all inputs are formatted locally and sent directly to our secure shop WhatsApp terminal.</p>
                  <p><strong>3. Security:</strong> All client-side local cache variables are cleared regularly upon closure of browser tabs.</p>
                </>
              )}

              {legalModalType === "terms" && (
                <>
                  <p>By using this pharmacy storefront or sending orders through WhatsApp, you agree to comply with our healthcare terms and conditions:</p>
                  <p><strong>1. Prescription Mandate:</strong> Drugs categorized under Scheduled H, H1, or X under Indian Drug and Cosmetic Acts will NOT be dispensed without a valid registered doctor prescription.</p>
                  <p><strong>2. Stock Availability:</strong> Submitting an online order draft does not guarantee medicine stock. Our pharmacist Mr. Shubham Kumar will check live shelves and confirm via call or chat.</p>
                  <p><strong>3. Delivery Policy:</strong> Home deliveries in Belaganj require a minimum distance/pricing verification. Cash or UPI on delivery is fully supported.</p>
                </>
              )}

              {legalModalType === "disclaimer" && (
                <>
                  <p className="font-bold text-rose-500">IMPORTANT MEDICAL NOTICE:</p>
                  <p>The information displayed on this website (including prices, dosage tips, usage columns, and medicine descriptions) is intended for educational purposes only.</p>
                  <p><strong>This is not a substitute for medical advice:</strong> You must always consult your primary physician or a qualified healthcare specialist for diagnosis, treatment courses, and dosage adjustments. Do not self-medicate based on website content.</p>
                  <p>Shubham Medical Store assumes no liability for adverse reactions caused by self-treatment or improper utilization of medications purchased without direct clinical instructions.</p>
                </>
              )}
            </div>

            <div className="pt-5 border-t border-slate-150 dark:border-slate-800 mt-6 text-right">
              <button
                onClick={() => setLegalModalType(null)}
                className="py-2 px-5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg cursor-pointer"
                style={{ minHeight: "36px" }}
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Quick Inline Custom Close SVG Icon to avoid missing imports
function XIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      fill="none" 
      viewBox="0 0 24 24" 
      strokeWidth={2} 
      stroke="currentColor" 
      className={className}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
