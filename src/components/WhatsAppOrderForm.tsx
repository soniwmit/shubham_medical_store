import React, { useState, useRef } from "react";
import { X, Send, Phone, Upload, CheckCircle2, AlertCircle, FileText } from "lucide-react";
import { BUSINESS_INFO } from "../data";

interface WhatsAppOrderFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WhatsAppOrderForm({ isOpen, onClose }: WhatsAppOrderFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    medicines: "",
    message: "",
    deliveryTime: "Anytime (8 AM - 10 PM)",
  });

  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Drag and drop handlers (fulfills File Upload Usability Guidelines)
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      // Accept images & pdfs only
      if (file.type.startsWith("image/") || file.type === "application/pdf") {
        setPrescriptionFile(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPrescriptionFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setPrescriptionFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const hasPrescription = prescriptionFile ? "Yes, attached" : "No";

    // Format message for WhatsApp
    const whatsappText = `Hello Shubham Medical Store,

I want to place an order for medicines. Here are my details:

*Customer Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email || "N/A"}
*Medicine(s) Required:* ${formData.medicines}
*Delivery Address:* ${formData.address}
*Preferred Delivery:* ${formData.deliveryTime}
*Prescription Attached:* ${hasPrescription}

*Message:* ${formData.message || "None"}

_Note: ${prescriptionFile ? `I will upload/paste my prescription image (${prescriptionFile.name}) right now in this chat._` : "I don't have a prescription."}_`;

    const encodedText = encodeURIComponent(whatsappText);
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp.replace("+", "")}?text=${encodedText}`;
    
    // Open WhatsApp link
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Show nice feedback
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 font-sans animate-fade-in overflow-y-auto">
      
      <div 
        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 my-8 flex flex-col overflow-hidden transform transition-all max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
              <Send className="h-5 w-5" />
            </div>
            <div className="text-left">
              <h3 className="font-display font-black text-lg text-slate-900 dark:text-white uppercase tracking-tight">
                WhatsApp Order & Support
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Send prescription & medicine list instantly
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            style={{ minHeight: "44px", minWidth: "44px" }}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center animate-fade-in">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mb-4 shadow-sm">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h4 className="font-display text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Order Sent to WhatsApp!</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-md">
              We have redirected you to WhatsApp with your order summary drafted. 
              {prescriptionFile && (
                <span className="block mt-2 font-bold text-blue-600 dark:text-blue-400">
                  ⚠️ Don't forget to attach and send your prescription file ({prescriptionFile.name}) in the WhatsApp chat window now!
                </span>
              )}
            </p>
            <button
              onClick={onClose}
              className="mt-6 px-6 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-black text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
              style={{ minHeight: "44px" }}
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
            
            <div className="p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-xl text-xs text-blue-600 dark:text-blue-400 flex items-start gap-2.5 leading-relaxed text-left">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                <strong>How it works:</strong> Filling this form creates a structured order. Clicking &ldquo;Send via WhatsApp&rdquo; will open WhatsApp on your phone or computer with a pre-filled message. Just press send inside WhatsApp!
              </span>
            </div>

            {/* Row 1: Name & Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Rahul Kumar"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500"
                  style={{ minHeight: "44px" }}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  WhatsApp / Mobile Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="e.g. 9876543210"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500"
                  style={{ minHeight: "44px" }}
                />
              </div>
            </div>

            {/* Row 2: Email & Delivery Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Email Address <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="e.g. rahul@gmail.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500"
                  style={{ minHeight: "44px" }}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Preferred Delivery Time
                </label>
                <select
                  name="deliveryTime"
                  value={formData.deliveryTime}
                  onChange={handleInputChange}
                  className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500"
                  style={{ minHeight: "44px" }}
                >
                  <option>Anytime (8 AM - 10 PM)</option>
                  <option>Morning (8 AM - 12 PM)</option>
                  <option>Afternoon (12 PM - 4 PM)</option>
                  <option>Evening (4 PM - 8 PM)</option>
                  <option>Night (8 PM - 10 PM)</option>
                </select>
              </div>
            </div>

            {/* Medicines List */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Medicine Name(s) & Quantity <span className="text-rose-500">*</span>
              </label>
              <textarea
                name="medicines"
                required
                rows={2}
                placeholder="e.g. Pantocid 40mg - 2 strips, Paracetamol 650mg - 1 strip"
                value={formData.medicines}
                onChange={handleInputChange}
                className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500 resize-none"
              ></textarea>
            </div>

            {/* Address */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Delivery Address / Village Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="address"
                required
                placeholder="e.g. Ward No 5, Men Road, near Kali Mandir, Belaganj"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500"
                style={{ minHeight: "44px" }}
              />
            </div>

            {/* Drag & Drop Upload Prescription (Fulfills system guidelines for responsive drag upload) */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Upload Doctor's Prescription <span className="text-slate-400">(Required for scheduled antibiotics & critical drugs)</span>
              </label>
              
              {!prescriptionFile ? (
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors flex flex-col items-center justify-center ${
                    isDragActive 
                      ? "border-blue-500 bg-blue-500/5" 
                      : "border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:bg-slate-50 dark:hover:bg-slate-800/30"
                  }`}
                >
                  <Upload className="h-8 w-8 text-slate-400 dark:text-slate-500 mb-2" />
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Drag and drop your prescription photo here, or <span className="text-blue-600 dark:text-blue-400 font-black">browse</span>
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                    Supports JPG, PNG, WEBP, or PDF files
                  </p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*,application/pdf"
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center space-x-3 overflow-hidden">
                    <div className="p-2 bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-lg">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="text-left overflow-hidden">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[250px] md:max-w-[350px]">
                        {prescriptionFile.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        {(prescriptionFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={removeFile}
                    className="p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg cursor-pointer"
                    style={{ minHeight: "44px", minWidth: "44px" }}
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Message / Directions */}
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Additional Note / Landmark / Instructions
              </label>
              <textarea
                name="message"
                rows={2}
                placeholder="e.g. Please deliver near Kali Mandir, yellow house."
                value={formData.message}
                onChange={handleInputChange}
                className="w-full text-sm px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white focus:outline-none focus:border-blue-500 resize-none"
              ></textarea>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800 text-slate-800 dark:text-white font-bold text-xs uppercase tracking-wider transition-all text-center flex-1"
                style={{ minHeight: "44px" }}
              >
                <Phone className="h-4 w-4 text-blue-600" />
                <span>Call Store Instead</span>
              </a>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-emerald-600/10 flex-1 cursor-pointer"
                style={{ minHeight: "44px" }}
              >
                <Send className="h-4 w-4" />
                <span>Send via WhatsApp</span>
              </button>
            </div>

          </form>
        )}
      </div>

    </div>
  );
}
