import { SERVICES_DATA, BUSINESS_INFO } from "../data";
import { 
  Activity, Pill, Sparkles, Baby, Thermometer, Scissors, Droplets, 
  Check, MessageSquare, Phone, ShieldCheck 
} from "lucide-react";

// Helper icon mapper
const ServiceIcon = ({ id, className }: { id: string; className?: string }) => {
  switch (id) {
    case "pres_meds": return <Activity className={className} />;
    case "gen_meds": return <Pill className={className} />;
    case "health_supp": return <Sparkles className={className} />;
    case "baby_care": return <Baby className={className} />;
    case "personal_care": return <Sparkles className={className} />;
    case "med_equipment": return <Thermometer className={className} />;
    case "surgical_supplies": return <Scissors className={className} />;
    case "diabetic_care": return <Droplets className={className} />;
    default: return <Activity className={className} />;
  }
};

interface ServicesViewProps {
  openOrderModal: () => void;
}

export default function ServicesView({ openOrderModal }: ServicesViewProps) {
  
  const handleRequestService = (serviceTitle: string) => {
    const text = `Hello Shubham Medical Store, I would like to inquire about your ${serviceTitle} service and stock availability.`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace("+", "")}?text=${encodedText}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="font-sans bg-white dark:bg-slate-900 transition-colors duration-300">
      
      {/* Services Page Header */}
      <div className="bg-slate-50 dark:bg-slate-950/80 border-b border-slate-150 dark:border-slate-800 py-16 text-left">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 block mb-2">
            What We Offer
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tighter uppercase leading-none">
            Healthcare Services & Departments
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-2xl">
            Explore our specialized categories. We stock everything from critical lifesaving prescriptions to daily health hygiene products.
          </p>
        </div>
      </div>

      {/* Services detailed card list */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {SERVICES_DATA.map((service) => (
            <div 
              key={service.id}
              className="bg-slate-50 dark:bg-slate-950 rounded-2xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 hover:border-blue-500 hover:bg-white dark:hover:bg-slate-900 transition-all duration-300 flex flex-col justify-between shadow-sm group"
            >
              <div>
                
                {/* Icon & Title */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-850 text-white shadow-md shadow-blue-500/10">
                    <ServiceIcon id={service.id} className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-lg text-slate-950 dark:text-white uppercase tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-0.5">
                      Verified Stock Category
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Bullet points list of specifics */}
                {service.details && (
                  <div className="space-y-2 mb-8">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3">Include items:</p>
                    {service.details.map((detail, index) => (
                      <div key={index} className="flex items-start space-x-2.5 text-xs text-slate-500 dark:text-slate-400 leading-none">
                        <Check className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                        <span className="mt-0.5 leading-snug">{detail}</span>
                      </div>
                    ))}
                  </div>
                )}

              </div>

              {/* Card Actions */}
              <div className="pt-5 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between gap-4 mt-auto">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span>QC Passed</span>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleRequestService(service.title)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white transition-all cursor-pointer"
                    style={{ minHeight: "36px" }}
                  >
                    <span>Check Stock</span>
                  </button>

                  <button 
                    onClick={openOrderModal}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-all cursor-pointer shadow-sm shadow-emerald-500/5"
                    style={{ minHeight: "36px" }}
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Order</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Emergency Department Callout */}
      <div className="bg-slate-50 dark:bg-slate-950/60 py-16 border-t border-slate-150 dark:border-slate-800 text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h3 className="font-display text-3xl font-black text-slate-950 dark:text-white uppercase tracking-tight">Emergency Essentials Available</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
            Need home care systems, nebulizers, oxygen oximeters, or critical chronic cardiac formulations immediately? We are always open to serve you.
          </p>
          <div className="mt-6 flex justify-center">
            <a 
              href={`tel:${BUSINESS_INFO.phone}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all"
            >
              <Phone className="h-4 w-4" />
              <span>Call Emergency Help</span>
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}
