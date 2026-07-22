import { useState } from "react";
import { Menu, X, Phone, MessageSquare, Sun, Moon, Activity } from "lucide-react";
import { BUSINESS_INFO } from "../data";

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  openOrderModal: () => void;
}

export default function Header({ 
  currentTab, 
  setCurrentTab, 
  darkMode, 
  setDarkMode, 
  openOrderModal 
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", value: "home" },
    { label: "About", value: "about" },
    { label: "Services", value: "services" },
    { label: "Gallery", value: "gallery" },
    { label: "Contact", value: "contact" }
  ];

  const secondaryScrollItems = [
    { label: "Testimonials", targetId: "testimonials" },
    { label: "FAQ", targetId: "faq" }
  ];

  const handleNavigation = (tab: string, scrollTarget?: string) => {
    setCurrentTab(tab);
    setMobileMenuOpen(false);
    
    if (scrollTarget) {
      setTimeout(() => {
        const element = document.getElementById(scrollTarget);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 dark:bg-slate-900/95 backdrop-blur-md transition-colors duration-300 border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between">
          
          {/* Logo & Brand Name */}
          <div 
            onClick={() => handleNavigation("home")}
            className="flex cursor-pointer items-center space-x-3"
            id="header-logo-container"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white font-black text-2xl shadow-lg shadow-blue-500/20 shrink-0">
              <span className="-mt-1">+</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-black text-blue-900 dark:text-blue-100 tracking-tighter text-xl uppercase">SHUBHAM</span>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mt-0.5">Medical Store</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavigation(item.value)}
                className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all duration-200 cursor-pointer ${
                  currentTab === item.value
                    ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-extrabold"
                    : "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                }`}
                style={{ minHeight: "44px" }}
              >
                {item.label}
              </button>
            ))}

            {secondaryScrollItems.map((item) => (
              <button
                key={item.targetId}
                onClick={() => handleNavigation("home", item.targetId)}
                className="px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-200 cursor-pointer"
                style={{ minHeight: "44px" }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Quick Actions & Dark Mode */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors cursor-pointer"
              title="Toggle Dark Mode"
              style={{ minHeight: "44px", minWidth: "44px" }}
            >
              {darkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Call Now */}
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-md shadow-blue-500/15"
              style={{ minHeight: "44px" }}
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>

            {/* WhatsApp Button */}
            <button
              onClick={openOrderModal}
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-full bg-emerald-600 text-white hover:bg-emerald-700 transition-all shadow-md shadow-emerald-500/15 cursor-pointer"
              style={{ minHeight: "44px" }}
            >
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              <span>WhatsApp Order</span>
            </button>
          </div>

          {/* Mobile Right Bar Actions */}
          <div className="flex items-center space-x-2 lg:hidden">
            {/* Theme Toggle (Mobile) */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              style={{ minHeight: "44px", minWidth: "44px" }}
            >
              {darkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Order Shortcut */}
            <button
              onClick={openOrderModal}
              className="flex items-center justify-center p-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
              style={{ minHeight: "44px", minWidth: "44px" }}
              title="Order on WhatsApp"
            >
              <MessageSquare className="h-5 w-5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              style={{ minHeight: "44px", minWidth: "44px" }}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-3 shadow-inner text-left">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavigation(item.value)}
                className={`py-3 px-4 text-left text-xs font-black uppercase tracking-wider rounded-lg transition-all ${
                  currentTab === item.value
                    ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-black"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
                style={{ minHeight: "48px" }}
              >
                {item.label}
              </button>
            ))}
            {secondaryScrollItems.map((item) => (
              <button
                key={item.targetId}
                onClick={() => handleNavigation("home", item.targetId)}
                className="py-3 px-4 text-left text-xs font-black uppercase tracking-wider rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                style={{ minHeight: "48px" }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center justify-center gap-1.5 py-3 px-4 rounded-full bg-blue-600 text-white font-bold text-xs"
              style={{ minHeight: "48px" }}
            >
              <Phone className="h-4 w-4" />
              <span>Call Store</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openOrderModal();
              }}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700"
              style={{ minHeight: "48px" }}
            >
              <MessageSquare className="h-4 w-4" />
              <span>Order Form</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
