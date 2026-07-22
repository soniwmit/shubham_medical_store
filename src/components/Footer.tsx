import { BUSINESS_INFO } from "../data";
import { MapPin, Phone, MessageSquare, Mail, Clock, Shield, AlertTriangle, FileCheck } from "lucide-react";

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  openOrderModal: () => void;
  openLegalModal: (type: "privacy" | "terms" | "disclaimer") => void;
}

export default function Footer({ setCurrentTab, openOrderModal, openLegalModal }: FooterProps) {
  const handleNavClick = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 transition-colors duration-300 border-t border-slate-800 font-sans">
      
      {/* Top Footer Banner */}
      <div className="bg-slate-950 border-b border-slate-800 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="text-left">
              <h4 className="text-white text-lg font-black uppercase tracking-tight font-display">Need urgent medicines or healthcare consultations?</h4>
              <p className="text-slate-400 text-sm mt-1">Our emergency helpline is open for the Belaganj and nearby areas 24/7.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a 
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-bold uppercase tracking-wider py-2.5 px-5 rounded-lg text-xs transition-all"
                style={{ minHeight: "44px" }}
              >
                <Phone className="h-4 w-4" />
                <span>Call Emergency Line</span>
              </a>
              <button 
                onClick={openOrderModal}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-wider py-2.5 px-5 rounded-lg text-xs transition-all cursor-pointer"
                style={{ minHeight: "44px" }}
              >
                <MessageSquare className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Store Intro */}
          <div className="space-y-4 text-left">
            <div className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-600 text-white font-black text-xl">
                S
              </div>
              <span className="font-display text-xl font-black text-white tracking-tighter uppercase">
                Shubham <span className="text-blue-500">Medical</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Shop Number 12, Shubham House, near Kali Mandir, Belaganj, Bihar. Providing 100% genuine prescriptions, medicines, baby care, surgical products, and diagnostic equipment.
            </p>
            
            {/* Contact details list */}
            <div className="space-y-3 pt-2 text-sm">
              <div className="flex items-start space-x-2.5 text-slate-400">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-center space-x-2.5 text-slate-400">
                <Phone className="h-4 w-4 text-blue-500 shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-blue-400 transition-colors">{BUSINESS_INFO.phone}</a>
              </div>
              <div className="flex items-center space-x-2.5 text-slate-400">
                <Mail className="h-4 w-4 text-blue-500 shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-blue-400 transition-colors break-all">{BUSINESS_INFO.email}</a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="text-left">
            <h4 className="text-white font-display font-black text-sm tracking-widest uppercase mb-5 pb-1 border-b border-slate-800">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => handleNavClick("home")} className="hover:text-blue-400 transition-colors text-slate-400 cursor-pointer py-1 block">
                  Home Page
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick("about")} className="hover:text-blue-400 transition-colors text-slate-400 cursor-pointer py-1 block">
                  About Us & Story
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick("services")} className="hover:text-blue-400 transition-colors text-slate-400 cursor-pointer py-1 block">
                  Healthcare Services
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick("gallery")} className="hover:text-blue-400 transition-colors text-slate-400 cursor-pointer py-1 block">
                  Photo Gallery
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick("contact")} className="hover:text-blue-400 transition-colors text-slate-400 cursor-pointer py-1 block">
                  Contact & Support
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="text-left">
            <h4 className="text-white font-display font-black text-sm tracking-widest uppercase mb-5 pb-1 border-b border-slate-800">
              Our Departments
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Prescription Medicines</li>
              <li>OTC General Therapeutics</li>
              <li>Organic Health Supplements</li>
              <li>Maternal & Baby Care segment</li>
              <li>Digital Medical Equipment</li>
              <li>Surgical Consumables & Gauzes</li>
              <li>Orthopedic Belts & Supports</li>
              <li>Diabetic Management Products</li>
            </ul>
          </div>

          {/* Column 4: Hours & Trust */}
          <div className="space-y-4 text-left">
            <h4 className="text-white font-display font-black text-sm tracking-widest uppercase pb-1 border-b border-slate-800">
              Store Timings
            </h4>
            <div className="flex items-start space-x-2 text-sm text-slate-400 bg-slate-950 p-3.5 rounded-lg border border-slate-800">
              <Clock className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white uppercase tracking-tight text-xs">Daily Shop Hours:</p>
                <p className="text-xs text-slate-400 mt-1">8:00 AM - 10:00 PM</p>
                <p className="text-[11px] text-blue-400 font-bold uppercase tracking-wider mt-1">Open 7 Days a Week</p>
              </div>
            </div>

            <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-400 leading-relaxed">
              <span className="font-bold text-white block uppercase tracking-wider mb-1">✓ Verified Licences</span>
              All medications dispensed are verified for batch codes, expiry dates, and pharmaceutical seals.
            </div>
          </div>

        </div>
      </div>

      {/* Legal Footer & Info */}
      <div className="border-t border-slate-800 bg-slate-950 py-8 text-xs text-slate-500 font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Copyright block */}
            <div className="text-center md:text-left space-y-1">
              <p>© {new Date().getFullYear()} Shubham Medical Store. All Rights Reserved. &bull; <a href="https://main.webmakerit.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 text-slate-300 font-bold transition-colors underline">Developed by WMIT</a></p>
              <p className="text-[11px] text-slate-600">Shop No. 12, Shubham House, Men Road, Belaganj, Bihar 804403, India</p>
            </div>

            {/* Legal buttons */}
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              <button 
                onClick={() => openLegalModal("privacy")}
                className="hover:text-blue-400 transition-colors flex items-center gap-1 cursor-pointer py-1"
              >
                <Shield className="h-3.5 w-3.5" />
                Privacy Policy
              </button>
              <button 
                onClick={() => openLegalModal("terms")}
                className="hover:text-blue-400 transition-colors flex items-center gap-1 cursor-pointer py-1"
              >
                <FileCheck className="h-3.5 w-3.5" />
                Terms & Conditions
              </button>
              <button 
                onClick={() => openLegalModal("disclaimer")}
                className="hover:text-blue-400 transition-colors flex items-center gap-1 cursor-pointer py-1"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                Medical Disclaimer
              </button>
            </div>

          </div>

          <div className="mt-6 pt-4 border-t border-slate-900/60 text-center text-[11px] text-slate-600 max-w-4xl mx-auto leading-relaxed">
            <strong>Disclaimer:</strong> Shubham Medical Store provides medicines based on certified drug licensing regulations. Content on this website is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified physician for healthcare questions.
          </div>
        </div>
      </div>

    </footer>
  );
}
