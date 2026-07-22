import { useState, useMemo } from "react";
import { MEDICINE_SEARCH_DB, BUSINESS_INFO } from "../data";
import { Search, AlertCircle, FileText, ShoppingCart, HelpCircle, Check, Filter } from "lucide-react";
import { Medicine } from "../types";

interface MedicineSearchProps {
  onSelectMedicine: (med: Medicine) => void;
}

export default function MedicineSearch({ onSelectMedicine }: MedicineSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("All");

  const types = ["All", "Tablet", "Capsule", "Syrup", "Equipment", "Support", "Care"];

  const filteredMedicines = useMemo(() => {
    return MEDICINE_SEARCH_DB.filter((med) => {
      const matchesSearch = 
        med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        med.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        med.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = selectedType === "All" || med.type === selectedType;
      
      return matchesSearch && matchesType;
    });
  }, [searchQuery, selectedType]);

  const handleQuickWhatsAppOrder = (med: Medicine) => {
    const text = `Hello Shubham Medical Store, I would like to order this medicine from your online search:

*Medicine Name:* ${med.name}
*Category/Usage:* ${med.category}
*Price/Unit:* ${med.price}
*Requires Prescription:* ${med.requiresPrescription ? "Yes" : "No"}

Please confirm availability and packaging. Thank you!`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace("+", "")}?text=${encodedText}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-md shadow-slate-100/30 transition-colors duration-300 font-sans">
      
      {/* Title */}
      <div className="text-left mb-6">
        <h3 className="font-display text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <Search className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          Search Medicine Inventory
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Check real-time pricing, descriptions, and prescription requirements for our stock items.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="relative mb-5 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Type medicine name, brand, active salt, or category (e.g. Paracetamol, Pantocid)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 transition-all placeholder:text-slate-400"
            style={{ minHeight: "48px" }}
          />
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
        </div>

        {/* Filter dropdown for mobile / tablet */}
        <div className="relative md:w-48 shrink-0 flex items-center">
          <Filter className="absolute left-4 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 transition-all appearance-none cursor-pointer"
            style={{ minHeight: "48px" }}
          >
            {types.map(t => (
              <option key={t} value={t}>{t === "All" ? "All Categories" : t + "s"}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter Horizontal Pills for Desktop */}
      <div className="hidden md:flex flex-wrap gap-2 mb-6">
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all border cursor-pointer ${
              selectedType === type
                ? "bg-blue-600 border-blue-600 text-white"
                : "border-slate-200 dark:border-slate-800 hover:border-blue-600 text-slate-600 dark:text-slate-300 hover:text-blue-600"
            }`}
            style={{ minHeight: "36px" }}
          >
            {type === "All" ? "All Categories" : type + "s"}
          </button>
        ))}
      </div>

      {/* Medicine Grid */}
      {filteredMedicines.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[480px] overflow-y-auto pr-1 text-left">
          {filteredMedicines.map((med) => (
            <div
              key={med.id}
              className="flex flex-col bg-slate-50 dark:bg-slate-950 rounded-xl p-4 border border-slate-100 dark:border-slate-800 hover:border-blue-500 hover:bg-white dark:hover:bg-slate-900 transition-all shadow-sm group text-left"
            >
              
              {/* Header: Name and prescription requirement */}
              <div className="flex justify-between items-start gap-2 mb-1.5">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {med.name}
                </h4>
                {med.requiresPrescription ? (
                  <span className="shrink-0 inline-flex items-center gap-0.5 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-[10px] font-bold px-1.5 py-0.5 rounded border border-rose-100 dark:border-rose-900/30">
                    <FileText className="h-3 w-3" />
                    Rx Required
                  </span>
                ) : (
                  <span className="shrink-0 inline-flex items-center gap-0.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-100 dark:border-emerald-900/30">
                    <Check className="h-3 w-3" />
                    OTC
                  </span>
                )}
              </div>

              {/* Category */}
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2 block">
                {med.type} &bull; {med.category}
              </span>

              {/* Description */}
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 mb-2">
                {med.description}
              </p>

              {/* Usage guidelines */}
              <div className="bg-slate-100/50 dark:bg-slate-900 p-2 rounded text-[11px] text-slate-500 dark:text-slate-400 italic mb-4 flex gap-1.5">
                <HelpCircle className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>{med.usage}</span>
              </div>

              {/* Footer: Price and Order Action */}
              <div className="mt-auto pt-3 border-t border-slate-150 dark:border-slate-800/60 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] text-slate-400">Est. Price</p>
                  <p className="text-sm font-black text-slate-900 dark:text-white">{med.price}</p>
                </div>

                <div className="flex gap-1">
                  <button
                    onClick={() => onSelectMedicine(med)}
                    className="p-1.5 text-xs font-bold rounded-lg text-blue-600 bg-blue-600/5 hover:bg-blue-600/10 border border-blue-600/10 cursor-pointer"
                    title="Ask about this medicine in full form"
                    style={{ minHeight: "36px", minWidth: "36px" }}
                  >
                    Details
                  </button>
                  <button
                    onClick={() => handleQuickWhatsAppOrder(med)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-all cursor-pointer"
                    style={{ minHeight: "36px" }}
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    <span>Quick Order</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
          <AlertCircle className="h-8 w-8 text-slate-400 dark:text-slate-500 mb-2" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No medicines found matching your search</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-sm">
            Don't worry! We can order any specialized formulation for you. Click on "WhatsApp Order" and upload your prescription. We will get it within 24 hours.
          </p>
        </div>
      )}

      {/* Warning info */}
      <div className="mt-5 text-[11px] text-slate-400 leading-relaxed text-left border-t border-slate-100 dark:border-slate-800/60 pt-4">
        * Listed prices are approximate market rates and are subject to discount and local taxation variations. Prescriptions issued by a registered medical practitioner are mandatory for Rx-category medicines.
      </div>
    </div>
  );
}
