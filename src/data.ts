import { 
  ChooseUsItem, 
  ServiceItem, 
  CategoryItem, 
  TestimonialItem, 
  FAQItem, 
  GalleryItem, 
  TimelineEvent,
  Medicine
} from "./types";

export const BUSINESS_INFO = {
  name: "Shubham Medical Store",
  tagline: "Your Trusted Medical Store for Genuine Medicines & Healthcare Needs",
  address: "Shop Number 12, Shubham House, Men Road, near Kali Mandir, Belaganj, Bihar 804403, India",
  phone: "09855908731",
  whatsapp: "+919855908731",
  email: "shubhammedicalstore.bela@gmail.com",
  workingHours: "Monday - Sunday: 8:00 AM - 10:00 PM (Emergency Support Available 24/7)",
  emergencyPhone: "09855908731",
  owner: "Mr. Shubham Kumar",
  established: "2018",
  locationCoords: {
    lat: "24.9754",
    lng: "84.9745"
  }
};

export const CHOOSE_US_DATA: ChooseUsItem[] = [
  {
    id: "genuine",
    title: "100% Genuine Medicines",
    description: "We source directly from licensed distributors and certified manufacturers to guarantee high-quality drugs.",
    icon: "ShieldCheck"
  },
  {
    id: "staff",
    title: "Experienced Staff",
    description: "Our knowledgeable, friendly pharmacists are always ready to assist and offer advice on your prescriptions.",
    icon: "UserCheck"
  },
  {
    id: "prices",
    title: "Affordable Prices",
    description: "We offer fair and competitive pricing with generous discounts on essential medicines and healthcare products.",
    icon: "CircleDollarSign"
  },
  {
    id: "service",
    title: "Fast Service",
    description: "Enjoy zero waiting times! Bring your prescription, and we will pack your medicines immediately.",
    icon: "Zap"
  },
  {
    id: "prescription",
    title: "Prescription Medicines",
    description: "Accurate dispensing of all scheduled drugs and specialized medical treatment courses.",
    icon: "FileText"
  },
  {
    id: "healthcare_products",
    title: "Healthcare Products",
    description: "From daily hygiene to specialized medical devices, we stock a wide range of wellness goods.",
    icon: "Heart"
  },
  {
    id: "trusted_local",
    title: "Trusted Local Pharmacy",
    description: "Serving the Belaganj community for years with exceptional care, integrity, and absolute trust.",
    icon: "Home"
  },
  {
    id: "whatsapp_support",
    title: "Easy WhatsApp Support",
    description: "Just upload your prescription via WhatsApp, and we will prepare your order for pickup or quick delivery.",
    icon: "MessageSquareText"
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "pres_meds",
    title: "Prescription Medicines",
    description: "Highly accurate dispensing of critical prescription medications supervised by registered pharmacists. We stock a complete range of chronic disease drugs.",
    icon: "Activity",
    details: ["Verification of prescriptions", "Dosage instruction counselling", "Specialized storage for temperature-sensitive drugs", "Generic alternatives recommendations"]
  },
  {
    id: "gen_meds",
    title: "General & OTC Medicines",
    description: "Over-the-counter medicines for common symptoms including pain relievers, fever reducers, cough remedies, and allergy medication.",
    icon: "Pills",
    details: ["First-aid relief tablets", "Acidity & digestive care", "Cough & cold syrups", "Allergy management"]
  },
  {
    id: "health_supp",
    title: "Health Supplements",
    description: "Vitamins, multi-minerals, protein powders, and herbal supplements to support daily energy, immunity, and overall health.",
    icon: "Sparkles",
    details: ["Premium multi-vitamins", "Calcium & joint supports", "Omega-3 fish oils", "Weight management and protein shakes"]
  },
  {
    id: "baby_care",
    title: "Baby Care Products",
    description: "Dermatologically tested infant products including baby formula, diapers, baby wipes, gentle lotions, soaps, and feeding essentials.",
    icon: "Baby",
    details: ["Top-brand baby formulas", "Sensitive-skin baby wipes", "Organic baby soaps & shampoos", "Diaper rash protection creams"]
  },
  {
    id: "personal_care",
    title: "Personal Care Products",
    description: "Daily hygiene products including herbal skincare, body washes, oral hygiene, deodorants, hair care, and grooming essentials.",
    icon: "Sparkles",
    details: ["Premium skincare lotions", "Organic soaps & face washes", "Toothpastes & mouthwash", "Men's and women's hygiene essentials"]
  },
  {
    id: "med_equipment",
    title: "Medical Equipment",
    description: "State-of-the-art diagnostic instruments for health monitoring at home, ensuring accurate health tracking.",
    icon: "Thermometer",
    details: ["Digital Blood Pressure Monitors", "Blood Glucose Glucometers", "Pulse Oximeters", "Digital Thermometers"]
  },
  {
    id: "surgical_supplies",
    title: "Surgical Supplies",
    description: "High-grade surgical dressings, sterile instruments, bandages, disposable syringes, and post-surgery care items.",
    icon: "Scissors",
    details: ["Sterile bandages & Gauzes", "Disposable gloves & Syringes", "Surgical tape & wound dressings", "Antiseptic solutions (Betadine, Dettol)"]
  },
  {
    id: "diabetic_care",
    title: "Diabetic Care",
    description: "Complete diabetic management solution, including insulin storage, test strips, sugar-free supplements, and specialized nerve-care creams.",
    icon: "Droplets",
    details: ["Insulin syringes & pens", "Sugar-free sweeteners & nutrition", "Glucometer lancets & test strips", "Diabetic socks & footcare products"]
  }
];

export const CATEGORIES_DATA: CategoryItem[] = [
  { id: "tablets", name: "Tablets", icon: "Tablet", count: "1200+ Items", description: "Pain relief, antibiotics, antacids, and chronic care tablet formulations." },
  { id: "capsules", name: "Capsules", icon: "Pills", count: "800+ Items", description: "Softgels, hard-shell capsules, vitamins, and fast-release formulas." },
  { id: "syrups", name: "Syrups & Suspensions", icon: "Flame", count: "450+ Items", description: "Pediatric formulations, cough syrups, digestive tonics, and suspensions." },
  { id: "injection", name: "Injections & Vaccines", icon: "Syringe", count: "150+ Items", description: "Sterile vials, pre-filled syringes, and essential immunization doses." },
  { id: "equipment", name: "Medical Equipment", icon: "HeartPulse", count: "100+ Items", description: "BP monitors, sugar test kits, nebulizers, and digital thermometers." },
  { id: "supplements", name: "Protein & Gym Supplements", icon: "Dumbbell", count: "200+ Items", description: "Premium protein powders, amino acids, weight gainers, and energy bars." },
  { id: "vitamins", name: "Vitamins & Minerals", icon: "Smile", count: "350+ Items", description: "Multivitamins, Vitamin C, Vitamin D3, Zinc, and energy supplements." },
  { id: "skincare", name: "Skin & Personal Care", icon: "Sparkles", count: "500+ Items", description: "Moisturizers, sunscreen, acne solutions, and herbal cosmetic care." },
  { id: "baby", name: "Baby Care", icon: "Baby", count: "250+ Items", description: "Infant milk formula, premium diapers, baby powders, and lotions." },
  { id: "hygiene", name: "Personal Hygiene", icon: "Hand", count: "300+ Items", description: "Sanitizers, masks, antiseptic liquids, wipes, and adult diapers." },
  { id: "ortho", name: "Orthopedic Support", icon: "Accessibility", count: "120+ Items", description: "Knee braces, lumbar support belts, cervical collars, and crepe bandages." },
  { id: "diabetic", name: "Diabetic Essentials", icon: "GlassWater", count: "180+ Items", description: "Glucometer kits, test strips, diabetic snacks, and foot care." }
];

export const TRUST_FACTORS = [
  { title: "Experienced Pharmacy", desc: "Over 8+ years of dedicated service in Bihar.", icon: "Award" },
  { title: "Quality Medicines", desc: "Direct manufacturer supply chain guarantees authenticity.", icon: "ShieldCheck" },
  { title: "Quick Service", desc: "No long queues. Fast prescription fulfillment.", icon: "Clock" },
  { title: "Friendly Staff", desc: "Warm and compassionate health consultations.", icon: "Users" },
  { title: "Reasonable Pricing", desc: "Maximum discounts with generic options available.", icon: "Tag" },
  { title: "Convenient Location", desc: "Right in Belaganj on the Men Road, near Kali Mandir.", icon: "MapPin" }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  { year: "2018", title: "The Beginning", description: "Shubham Medical Store was founded by Mr. Shubham Kumar with a dream to provide authentic, affordable healthcare items to Belaganj." },
  { year: "2020", title: "COVID-19 Support", description: "Remained open 24/7 during the pandemic. Delivered essential medical devices, oxygen monitors, and lifesaving medicines directly to home steps." },
  { year: "2022", title: "Expansion of Categories", description: "Expanded from core medicines into comprehensive baby care, personal care, orthopedic supports, and health supplements." },
  { year: "2024", title: "WhatsApp Ordering Launch", description: "Introduced digital WhatsApp order system, allowing rural patients to text prescriptions and reserve stock easily." },
  { year: "2026", title: "Trusted Healthcare Landmark", description: "Now recognized as the most reliable, comprehensive, and patient-focused pharmacy in Belaganj." }
];

export const GALLERY_DATA: GalleryItem[] = [
  { id: "gal_1", title: "Store Front", category: "front", imageUrl: "/src/assets/images/pharmacy_hero_banner_1783930817958.jpg" },
  { id: "gal_2", title: "Medicine Display Shelves", category: "shelves", imageUrl: "/src/assets/images/pharmacy_interior_1783930830851.jpg" },
  { id: "gal_3", title: "High-Quality Surgical & Bandage Products", category: "products", imageUrl: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80" },
  { id: "gal_4", title: "Digital Blood Pressure Monitors", category: "equipment", imageUrl: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=800&q=80" },
  { id: "gal_5", title: "Friendly Pharmacist Consultations", category: "store", imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80" },
  { id: "gal_6", title: "Comprehensive Baby Care Segment", category: "products", imageUrl: "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=800&q=80" },
  { id: "gal_7", title: "Durable Orthopedic Support Corner", category: "equipment", imageUrl: "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?auto=format&fit=crop&w=800&q=80" },
  { id: "gal_8", title: "Premium Multi-Vitamins & Nutrients", category: "products", imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80" }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "rev_1",
    name: "Ramesh Sharma",
    rating: 5,
    date: "2 months ago",
    comment: "The most genuine medical store in Belaganj! I have been purchasing high blood pressure medicines here for years. They always give the best discounts and explain the dosage clearly.",
    role: "Local Teacher",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "rev_2",
    name: "Suman Devi",
    rating: 5,
    date: "1 month ago",
    comment: "I order all baby milk powders, diapers, and skincare creams through their WhatsApp. They package them carefully and have them ready for pickup. Very fast service!",
    role: "Homemaker",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "rev_3",
    name: "Anil Prasad",
    rating: 5,
    date: "3 weeks ago",
    comment: "Outstanding staff behavior. When an emergency prescription was short, they proactively contacted other stores to source it for my father. Forever grateful to Shubham Medical Store.",
    role: "Government Employee",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "rev_4",
    name: "Kajal Kumari",
    rating: 5,
    date: "4 days ago",
    comment: "Extremely reliable medical devices. I purchased a blood pressure monitor and glucometer. They helped calibrate it in the store and showed my grandparents how to take measurements safely.",
    role: "Nursing Student",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "rev_5",
    name: "Vikash Yadav",
    rating: 5,
    date: "2 weeks ago",
    comment: "Excellent range of health supplements and gym proteins. In Belaganj, it is incredibly hard to find authentic protein brands, but Shubham Medical Store only sells 100% genuine products with barcodes.",
    role: "Fitness Coach",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "rev_6",
    name: "Dr. Sandeep Kumar",
    rating: 5,
    date: "1 month ago",
    comment: "As a practicing physician, I highly recommend Shubham Medical Store. Their storage protocols for vaccines and insulin are perfect, keeping products at correct temperatures. Very professional team.",
    role: "Local Practitioner",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80"
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: "faq_1",
    question: "What are your store timings at Belaganj?",
    answer: "Shubham Medical Store is open every day (Monday through Sunday) from 8:00 AM to 10:00 PM. For absolute emergency medical requirements, you can contact us at our phone number 09855908731 at any time."
  },
  {
    id: "faq_2",
    question: "Do you supply 100% genuine medicines? How do you guarantee it?",
    answer: "Yes, we guarantee 100% genuine medicines. We source all pharmaceutical formulations directly from authorized pharmaceutical distributors of reputed brands like Cipla, Sun Pharma, Abbott, Alkem, Lupin, and GSK. We maintain proper cold-chain storage for sensitive items."
  },
  {
    id: "faq_3",
    question: "How do I place a medicine order on WhatsApp?",
    answer: "Ordering via WhatsApp is simple! Click on our 'WhatsApp Order' button, fill out the quick order form (name, address, medicine requirements, and an optional upload of your doctor's prescription), and press 'Send'. It opens WhatsApp with a neatly formatted draft message. We will immediately confirm and prepare your order."
  },
  {
    id: "faq_4",
    question: "Do you require doctor prescriptions for all medicine purchases?",
    answer: "We require valid doctor prescriptions for prescription-only scheduled medicines (like antibiotics, cardiovascular medicines, psychiatric drugs, and steroids) to comply with Indian health regulations. Standard over-the-counter (OTC) pain relievers, cold syrups, and supplements do not require a prescription."
  },
  {
    id: "faq_5",
    question: "Can I get home delivery in Belaganj or nearby villages?",
    answer: "Yes! We provide home delivery services within Belaganj town and adjacent areas for senior citizens and critical prescriptions. Contact us via phone or WhatsApp to verify if your location is within our fast delivery radius."
  },
  {
    id: "faq_6",
    question: "Do you sell medical devices like BP monitors and Sugar testing kits?",
    answer: "Yes! We stock premium-brand digital Blood Pressure monitors, Blood Glucose testing meters (Glucometers), Pulse Oximeters, digital thermometers, and nebulizers from trusted brands like Omron, Accu-Chek, and Dr Trust, complete with manufacturer warranties."
  },
  {
    id: "faq_7",
    question: "Do you offer any discounts on medicine purchases?",
    answer: "Yes, we offer flat and generous discounts on all medicine purchases. For long-term chronic prescriptions (like diabetes or heart disease management), we have special pricing packages to make medical care extremely affordable."
  },
  {
    id: "faq_8",
    question: "What payment methods do you accept at the store?",
    answer: "We accept all modern payment options: Cash, UPI (PhonePe, Google Pay, Paytm, BHIM), debit cards, credit cards, and mobile wallets."
  },
  {
    id: "faq_9",
    question: "Do you stock baby care and maternal health products?",
    answer: "Yes, we have a dedicated section for infant care. We stock baby formulas, premium diapers, baby lotions, shampoos, and feeding accessories, alongside maternal wellness health supplements."
  },
  {
    id: "faq_10",
    question: "Can you source a medicine that is currently unavailable?",
    answer: "Absolutely! If a specialized medicine is not in our live inventory, we can source it for you from our central distributors within 24 to 48 hours. Just share your prescription with us on WhatsApp."
  }
];

export const MEDICINE_SEARCH_DB: Medicine[] = [
  // Tablets
  { id: "med_1", name: "Paracetamol 650mg", category: "Analgesic & Antipyretic", type: "Tablet", price: "₹20 for strip of 15", requiresPrescription: false, description: "Commonly used for treating fever and mild-to-moderate body pain.", usage: "Take 1 tablet every 6 hours as needed or as directed by doctor." },
  { id: "med_2", name: "Amoxycillin 500mg", category: "Antibiotic", type: "Tablet", price: "₹110 for strip of 10", requiresPrescription: true, description: "Penicillin antibiotic used to treat bacterial infections of ears, nose, throat, or skin.", usage: "Must complete full course. Strictly under doctor's guidance." },
  { id: "med_3", name: "Pantoprazole 40mg (Pantocid)", category: "Antacid", type: "Tablet", price: "₹140 for strip of 15", requiresPrescription: false, description: "Reduces stomach acid, prevents acid reflux, heartburn, and gastric ulcers.", usage: "Take 1 tablet daily in the morning empty stomach, 30 minutes before breakfast." },
  { id: "med_4", name: "Metformin 500mg (Glycomet)", category: "Antidiabetic", type: "Tablet", price: "₹25 for strip of 10", requiresPrescription: true, description: "First-line medication for the treatment of type 2 diabetes, helping control blood sugar.", usage: "Take with meals as advised by your healthcare practitioner." },
  { id: "med_5", name: "Atorvastatin 10mg (Atorva)", category: "Cardiovascular", type: "Tablet", price: "₹85 for strip of 15", requiresPrescription: true, description: "Lowers bad cholesterol (LDL) and triglycerides, reducing the risk of heart disease.", usage: "Take once daily, preferably at bedtime." },
  // Capsules
  { id: "med_6", name: "Omeprazole + Domperidone (Omez-D)", category: "Antacid & Anti-emetic", type: "Capsule", price: "₹180 for strip of 15", requiresPrescription: true, description: "Relieves acid reflux, severe acidity, nausea, vomiting, and bloating.", usage: "1 capsule empty stomach in the morning." },
  { id: "med_7", name: "Vitamin D3 60K IU (Calcirol)", category: "Vitamins", type: "Capsule", price: "₹120 for box of 4", requiresPrescription: false, description: "High-strength vitamin formulation for calcium absorption, bone strength, and immunity.", usage: "Take 1 capsule once a week with milk, or as directed." },
  { id: "med_8", name: "Becosules Capsule", category: "Vitamins", type: "Capsule", price: "₹50 for strip of 20", requiresPrescription: false, description: "B-Complex with Vitamin C to treat mouth ulcers, fatigue, and general nutritional deficiencies.", usage: "Take 1 capsule daily after lunch." },
  // Syrups
  { id: "med_9", name: "Cofsil Cough Syrup", category: "Cough & Cold", type: "Syrup", price: "₹95 for 100ml", requiresPrescription: false, description: "Provides instant relief from dry cough, throat irritation, and sneezing.", usage: "Take 10ml thrice daily or as directed by physician." },
  { id: "med_10", name: "Digene Gel", category: "Antacid Syrup", type: "Syrup", price: "₹160 for 200ml", requiresPrescription: false, description: "Mint-flavored antacid liquid giving immediate relief from acidity, gas, and heartburn.", usage: "Take 10ml after meals and at bedtime." },
  // Equipments
  { id: "med_11", name: "Omron BP Monitor Hem 7120", category: "Medical Equipment", type: "Equipment", price: "₹1,999", requiresPrescription: false, description: "Fully automatic digital blood pressure monitor with oscillometric technology for accurate tracking.", usage: "Sit comfortably, wrap cuff around upper arm, press Start button." },
  { id: "med_12", name: "Accu-Chek Active Glucometer", category: "Medical Equipment", type: "Equipment", price: "₹949", requiresPrescription: false, description: "Highly precise home glucose monitor with test strips for blood sugar tracking.", usage: "Insert strip, prick finger with lancet, place small droplet of blood on the strip." },
  // Support
  { id: "med_13", name: "Flamingo Ortho Knee Cap", category: "Orthopedic Support", type: "Support", price: "₹240 per pair", requiresPrescription: false, description: "Provides comfortable compression, warmth, and firm support to weak knee joints.", usage: "Pull over the knee smoothly, ensuring center patch aligns with kneecap." },
  { id: "med_14", name: "Himalaya Baby Lotion 200ml", category: "Baby Care", type: "Care", price: "₹185", requiresPrescription: false, description: "Infused with olive oil and almond oil to keep baby's skin soft, supple, and healthy.", usage: "Apply gently over baby's body after bathing, avoiding eyes." }
];
