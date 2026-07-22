import { BUSINESS_INFO, TIMELINE_EVENTS } from "../data";
import { ShieldCheck, Target, Eye, Users, Landmark, Quote, Calendar } from "lucide-react";

// Import generated interior asset image
import storeInterior from "../assets/images/pharmacy_interior_1783930830851.jpg";

export default function AboutView() {
  const values = [
    { title: "Trust & Transparency", desc: "No duplicate or gray market drugs. Every medicine has official barcodes and batch details.", icon: ShieldCheck },
    { title: "Empathetic Patient Care", desc: "We guide senior citizens and patients about drug timing, dosage instructions, and storage rules.", icon: Users },
    { title: "Absolute Local Reliability", desc: "Always stocked with critical chronics, baby foods, surgical items, and diabetes necessities.", icon: Landmark }
  ];

  return (
    <div className="font-sans bg-white dark:bg-slate-900 transition-colors duration-300">
      
      {/* Page Title Header */}
      <div className="bg-slate-50 dark:bg-slate-950/80 border-b border-slate-150 dark:border-slate-800 py-16 text-left">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 block mb-2">
            Who We Are
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tighter uppercase leading-none">
            About Shubham Medical Store
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-2xl">
            Learn more about Belaganj's premier pharmaceutical store, our vision, values, and our absolute commitment to healthy communities.
          </p>
        </div>
      </div>

      {/* Main Grid content: Story & Store Photo */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-left">
          
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-black tracking-tighter text-slate-900 dark:text-white uppercase leading-tight">
              Our Journey: Providing Quality Healthcare in Belaganj Since {BUSINESS_INFO.established}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Founded by <strong>{BUSINESS_INFO.owner}</strong> in 2018, Shubham Medical Store began with a single-minded vision: to build a high-trust healthcare hub where people of Belaganj, Bihar, and nearby rural villages could buy 100% genuine pharmaceutical drugs without traveling all the way to Gaya.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Over the years, we have grown from a modest chemist counter to a highly respected healthcare landmark. We became a crucial lifeline during the testing times of the pandemic, delivering lifesaving drugs, masks, sanitizers, and diagnostic equipment directly to residents' homes when transit was impossible.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              We continue to expand our departments, investing in standard cold-chain setups for insulins and vaccines, setting up direct-from-manufacturer supplies for fitness supplements, and launching our popular WhatsApp prescription order line.
            </p>
          </div>

          {/* Store Photo with subtle styling */}
          <div className="relative group">
            <div className="absolute inset-0 bg-blue-600 rounded-2xl transform rotate-1 scale-102 opacity-5"></div>
            <img 
              src={storeInterior} 
              alt="Inside Shubham Medical Store - Organized Shelves" 
              className="relative w-full h-[380px] object-cover rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-md px-4 py-1.5 rounded-lg text-white text-xs font-semibold">
              Pharmacy Medicine Aisles
            </div>
          </div>

        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="bg-slate-50 dark:bg-slate-950/60 py-16 border-t border-b border-slate-150 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
            
            {/* Mission */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
                <Target className="h-6 w-6" />
              </div>
              <h4 className="font-display font-black text-lg text-slate-950 dark:text-white uppercase tracking-tight">Our Mission</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                To safeguard community health in Belaganj and nearby villages by dispensing only authentic, 100% genuine medical treatments, supporting patients with expert healthcare guidance, and maintaining strict affordability.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
                <Eye className="h-6 w-6" />
              </div>
              <h4 className="font-display font-black text-lg text-slate-950 dark:text-white uppercase tracking-tight">Our Vision</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                To transform rural healthcare accessibility in Gaya district, Bihar by incorporating modern digital tools (such as WhatsApp ordering and home-delivery mechanisms) while maintaining standard physical healthcare excellence.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-left">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1.5 block">Guiding Principles</span>
          <h3 className="font-display text-3xl font-black text-slate-950 dark:text-white uppercase tracking-tighter">Our Core Operating Values</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">The ethical benchmarks driving every single prescription check at Shubham Medical.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div key={i} className="space-y-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
                <v.icon className="h-5.5 w-5.5" />
              </div>
              <h4 className="font-display font-black text-base text-slate-950 dark:text-white uppercase tracking-tight">{v.title}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Owner Message & Quote */}
      <div className="bg-slate-50 dark:bg-slate-950/60 py-16 border-t border-slate-150 dark:border-slate-800 text-left">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-8 md:p-12 rounded-3xl shadow-sm relative overflow-hidden">
            <span className="absolute top-6 right-6 text-slate-150 dark:text-slate-800 font-display font-black text-8xl leading-none pointer-events-none">
              <Quote className="h-16 w-16 opacity-30" />
            </span>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" 
                alt="Owner Mr. Shubham Kumar"
                className="h-24 w-24 rounded-full object-cover border-4 border-blue-600 shadow-md shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-4">
                <h4 className="font-display font-black text-lg text-slate-950 dark:text-white uppercase tracking-tight">A Message from Our Founder</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                  &ldquo;A pharmacy is not just a commercial retail store—it is a vital community checkpoint where lives are touched. When a patient hands us a prescription, they are handing us their vulnerability and trust. It is our ethical, moral, and professional duty to ensure they receive 100% genuine medical supplies with complete clarity of dosage instructions. We are proud to serve Belaganj, Bihar.&rdquo;
                </p>
                <div>
                  <p className="font-bold text-slate-950 dark:text-white leading-none">{BUSINESS_INFO.owner}</p>
                  <p className="text-xs text-slate-400 mt-1">Founder & Managing Pharmacist, Shubham Medical Store</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TIMELINE OF PROGRESS */}
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 text-left">
        <div className="text-center mb-12">
          <span className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1.5 block">Evolution</span>
          <h3 className="font-display text-3xl font-black text-slate-950 dark:text-white uppercase tracking-tighter">Our Growth Timeline</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Charting our milestones and response to local health needs.</p>
        </div>

        <div className="relative border-l-2 border-blue-600/30 pl-6 ml-4 space-y-8">
          {TIMELINE_EVENTS.map((evt, idx) => (
            <div key={idx} className="relative">
              {/* Dot indicator */}
              <div className="absolute -left-[31px] top-1 h-5 w-5 rounded-full bg-white dark:bg-slate-900 border-2 border-blue-600 flex items-center justify-center">
                <div className="h-2.5 w-2.5 rounded-full bg-blue-600"></div>
              </div>
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 font-display font-black text-xs text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  <Calendar className="h-3.5 w-3.5" />
                  {evt.year}
                </span>
                <h4 className="font-display font-bold text-sm text-slate-950 dark:text-white">{evt.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{evt.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
