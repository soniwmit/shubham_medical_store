import React, { useState } from "react";
import { BUSINESS_INFO } from "../data";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, ShieldAlert, AlertCircle } from "lucide-react";

export default function ContactView() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(form.phone.trim().replace(/\s/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit mobile number";
    }
    if (form.email.trim() && !/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!form.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Simulate sending to server
    setIsSubmitted(true);
    setTimeout(() => {
      setForm({ name: "", phone: "", email: "", message: "" });
    }, 100);
  };

  return (
    <div className="font-sans bg-white dark:bg-slate-900 transition-colors duration-300">
      
      {/* Contact Page Header */}
      <div className="bg-slate-50 dark:bg-slate-950/80 border-b border-slate-150 dark:border-slate-800 py-16 text-left">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 block mb-2">
            Get In Touch
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tighter uppercase leading-none">
            Contact & Support
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-2xl">
            Have general inquiries or stock questions? Message us below, or reach out directly to Mr. Shubham Kumar.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Column 1: Store Details (Left 5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="space-y-4">
              <h3 className="font-display text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Store Address & Details</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Visit Shubham Medical Store, situated in the heart of Belaganj, Gaya. We are fully stocked and certified.
              </p>
            </div>

            {/* Address, Phone, Email cards */}
            <div className="space-y-4">
              
              <div className="flex items-start space-x-4 p-4.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 shrink-0">
                  <MapPin className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">Our Shop Address</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                    Shop Number 12, Shubham House, Men Road, near Kali Mandir, Belaganj, Bihar 804403, India
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">Phone Hotline</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-none">
                    Office Mobile: <a href={`tel:${BUSINESS_INFO.phone}`} className="font-semibold text-slate-800 dark:text-slate-200 hover:underline">{BUSINESS_INFO.phone}</a>
                  </p>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-bold uppercase tracking-wider">Available 24/7 for critical emergencies</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">Email Support</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-none">
                    <a href={`mailto:${BUSINESS_INFO.email}`} className="font-semibold text-slate-800 dark:text-slate-200 hover:underline break-all">{BUSINESS_INFO.email}</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">Working Hours</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                    {BUSINESS_INFO.workingHours}
                  </p>
                </div>
              </div>

            </div>

            {/* Emergency box */}
            <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-xl flex gap-3 text-xs leading-relaxed text-rose-700 dark:text-rose-400">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <div>
                <p className="font-bold">24/7 Emergency Support</p>
                <p className="mt-1">
                  If you need critical medicines, life supports, or insulin during late hours, call us directly. We maintain standby availability for extreme health emergencies.
                </p>
              </div>
            </div>

          </div>

          {/* Column 2: Inquiry Form (Right 7 cols) */}
          <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-100 dark:border-slate-800">
            <h3 className="font-display text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white mb-2">Send Us a Message</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
              Have any questions? Drop us a line and we will reach out to you within a few business hours.
            </p>

            {isSubmitted ? (
              <div className="py-12 flex flex-col items-center text-center animate-fade-in">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mb-4">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h4 className="font-display font-black text-lg text-slate-900 dark:text-white uppercase">Inquiry Received Successfully!</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-sm">
                  Thank you for contacting Shubham Medical Store, Belaganj. Mr. Shubham Kumar or our support staff will verify and call you back shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 px-5 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-xs uppercase tracking-wider rounded-lg text-slate-800 dark:text-white transition-colors cursor-pointer"
                  style={{ minHeight: "40px" }}
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                {/* Full name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Your Full Name <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Amit Kumar"
                    className={`w-full text-sm px-3.5 py-2.5 rounded-lg border bg-white dark:bg-slate-900 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500 ${errors.name ? "border-rose-500 focus:border-rose-500" : "border-slate-200 dark:border-slate-800"}`}
                    style={{ minHeight: "44px" }}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-rose-500 flex items-center gap-1 mt-1 font-medium">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Mobile Number <span className="text-rose-500">*</span></label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 9876543210"
                      className={`w-full text-sm px-3.5 py-2.5 rounded-lg border bg-white dark:bg-slate-900 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500 ${errors.phone ? "border-rose-500 focus:border-rose-500" : "border-slate-200 dark:border-slate-800"}`}
                      style={{ minHeight: "44px" }}
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-rose-500 flex items-center gap-1 mt-1 font-medium">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Email Address <span className="text-slate-400">(Optional)</span></label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleInputChange}
                      placeholder="e.g. amit@gmail.com"
                      className={`w-full text-sm px-3.5 py-2.5 rounded-lg border bg-white dark:bg-slate-900 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500 ${errors.email ? "border-rose-500 focus:border-rose-500" : "border-slate-200 dark:border-slate-800"}`}
                      style={{ minHeight: "44px" }}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-rose-500 flex items-center gap-1 mt-1 font-medium">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Your Inquiry / Message <span className="text-rose-500">*</span></label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleInputChange}
                    placeholder="Describe your medicine requirements, bulk inquiries, or any feedback..."
                    className={`w-full text-sm px-3.5 py-2.5 rounded-lg border bg-white dark:bg-slate-900 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500 resize-none ${errors.message ? "border-rose-500 focus:border-rose-500" : "border-slate-200 dark:border-slate-800"}`}
                  ></textarea>
                  {errors.message && (
                    <p className="text-[11px] text-rose-500 flex items-center gap-1 mt-1 font-medium">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-blue-600/10 cursor-pointer"
                  style={{ minHeight: "44px" }}
                >
                  <Send className="h-4 w-4" />
                  <span>Submit Inquiry Form</span>
                </button>

              </form>
            )}

          </div>

        </div>
      </div>

      {/* Embedded Google Map Section for absolute coverage */}
      <div className="h-[350px] w-full border-t border-slate-200 dark:border-slate-800">
        <iframe 
          title="Shubham Medical Store Location Map Contact page"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14454.498418042468!2d84.9667!3d24.9754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f3299719326eb1%3A0xda20cc07df3fbb37!2sBelaganj%2C%20Bihar%20804403!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer"
        ></iframe>
      </div>

    </div>
  );
}
