import { useState } from "react";
import { GALLERY_DATA } from "../data";
import { X, ZoomIn, ChevronLeft, ChevronRight, Maximize2, Filter } from "lucide-react";

export default function GalleryView() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState<boolean>(false);

  const categories = [
    { label: "All Photos", value: "all" },
    { label: "Store Front", value: "front" },
    { label: "Medicine Shelves", value: "shelves" },
    { label: "Medical Equipment", value: "equipment" },
    { label: "Baby & Wellness Products", value: "products" },
    { label: "Consultation & Services", value: "store" }
  ];

  const filteredItems = GALLERY_DATA.filter(item => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  const openLightbox = (index: number) => {
    // Find index in global GALLERY_DATA corresponding to index in filtered list
    const selectedItem = filteredItems[index];
    const globalIndex = GALLERY_DATA.findIndex(item => item.id === selectedItem.id);
    setLightboxIndex(globalIndex);
    setZoomScale(false);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setZoomScale(false);
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    if (lightboxIndex === null) return;
    setZoomScale(false);
    
    let nextIndex = direction === "next" ? lightboxIndex + 1 : lightboxIndex - 1;
    if (nextIndex >= GALLERY_DATA.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = GALLERY_DATA.length - 1;
    
    setLightboxIndex(nextIndex);
  };

  return (
    <div className="font-sans bg-white dark:bg-slate-900 transition-colors duration-300">
      
      {/* Gallery Page Header */}
      <div className="bg-slate-50 dark:bg-slate-950/80 border-b border-slate-150 dark:border-slate-800 py-16 text-left">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 block mb-2">
            Visual Tour
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tighter uppercase leading-none">
            Store & Product Gallery
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-2xl">
            A visual showcase of Shubham Medical Store, displaying our authentic shelves, clean hygiene cabinets, modern monitoring equipment, and welcoming front counter.
          </p>
        </div>
      </div>

      {/* Filter Menu */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-left">
        {/* Mobile Category Dropdown Selector */}
        <div className="relative md:hidden w-full mb-6">
          <Filter className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
          <select
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
            style={{ minHeight: "44px" }}
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>

        {/* Desktop Category Pills */}
        <div className="hidden md:flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-lg transition-all border cursor-pointer ${
                activeCategory === cat.value
                  ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                  : "border-slate-200 dark:border-slate-800 hover:border-blue-600 text-slate-600 dark:text-slate-300 hover:text-blue-600"
              }`}
              style={{ minHeight: "40px" }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Images with Zoom on Hover */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 text-left">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id}
              onClick={() => openLightbox(index)}
              className="break-inside-avoid relative overflow-hidden rounded-2xl border border-slate-150 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 group cursor-pointer shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Image with Zoom Effect */}
              <div className="overflow-hidden aspect-video sm:aspect-auto">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-auto object-cover transform duration-500 ease-out group-hover:scale-108"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              {/* Hover Overlay Mask */}
              <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5">
                <div className="text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-350">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-emerald-400 bg-emerald-950/60 border border-emerald-900 px-2 py-0.5 rounded">
                    {item.category.toUpperCase()}
                  </span>
                  <h4 className="font-display font-bold text-sm mt-1.5 leading-snug flex items-center justify-between">
                    <span>{item.title}</span>
                    <Maximize2 className="h-4 w-4 text-slate-300 shrink-0" />
                  </h4>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX POPUP MODAL */}
      {lightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/95 flex flex-col items-center justify-between p-4 md:p-6 text-white font-sans overflow-hidden"
          onClick={closeLightbox}
        >
          
          {/* Top Bar inside Lightbox */}
          <div className="w-full max-w-6xl flex justify-between items-center py-2" onClick={e => e.stopPropagation()}>
            <div className="text-left">
              <span className="text-[10px] uppercase font-black text-emerald-400 tracking-wider">
                {GALLERY_DATA[lightboxIndex].category} Photo &bull; {lightboxIndex + 1} of {GALLERY_DATA.length}
              </span>
              <h3 className="text-sm font-semibold truncate max-w-[280px] md:max-w-md">
                {GALLERY_DATA[lightboxIndex].title}
              </h3>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setZoomScale(!zoomScale)}
                className={`p-2.5 rounded-lg border border-slate-800 transition-colors hover:bg-slate-900 cursor-pointer ${zoomScale ? "bg-blue-600 border-blue-600" : ""}`}
                title="Toggle HD Zoom"
                style={{ minHeight: "44px", minWidth: "44px" }}
              >
                <ZoomIn className="h-5 w-5" />
              </button>
              <button
                onClick={closeLightbox}
                className="p-2.5 rounded-lg border border-slate-800 transition-colors hover:bg-slate-900 cursor-pointer"
                title="Close Lightbox"
                style={{ minHeight: "44px", minWidth: "44px" }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Main Large Image Container */}
          <div className="relative flex-1 flex items-center justify-center w-full max-w-6xl py-4" onClick={e => e.stopPropagation()}>
            
            {/* Left Nav Button */}
            <button
              onClick={() => navigateLightbox("prev")}
              className="absolute left-2 md:left-4 z-10 p-3 rounded-full bg-slate-900/80 border border-slate-850 hover:bg-slate-850 text-slate-300 transition-all cursor-pointer"
              title="Previous Photo"
              style={{ minHeight: "48px", minWidth: "48px" }}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Displaying Image with optional interactive scale (Double tap style) */}
            <div className="max-h-[70vh] max-w-[85vw] flex items-center justify-center overflow-hidden rounded-xl">
              <img
                src={GALLERY_DATA[lightboxIndex].imageUrl}
                alt={GALLERY_DATA[lightboxIndex].title}
                className={`max-h-[70vh] max-w-full object-contain rounded-lg transition-transform duration-300 shadow-2xl ${
                  zoomScale ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
                }`}
                referrerPolicy="no-referrer"
                onClick={() => setZoomScale(!zoomScale)}
              />
            </div>

            {/* Right Nav Button */}
            <button
              onClick={() => navigateLightbox("next")}
              className="absolute right-2 md:right-4 z-10 p-3 rounded-full bg-slate-900/80 border border-slate-850 hover:bg-slate-850 text-slate-300 transition-all cursor-pointer"
              title="Next Photo"
              style={{ minHeight: "48px", minWidth: "48px" }}
            >
              <ChevronRight className="h-6 w-6" />
            </button>

          </div>

          {/* Bottom Info bar inside Lightbox */}
          <div className="w-full text-center py-2 text-xs text-slate-500">
            Click on image to toggle scale zoom. Press Left/Right arrow keys or chevron buttons to navigate.
          </div>

        </div>
      )}

    </div>
  );
}
