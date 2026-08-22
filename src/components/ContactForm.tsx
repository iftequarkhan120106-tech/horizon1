"use client";

import { useState } from "react";
import { ALLOWED_SERVICES } from "@/lib/validation";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  website: string; // Honeypot
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "Digital Marketing",
    message: "",
    website: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [devError, setDevError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for that field as user types
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const newErrs = { ...prev };
        delete newErrs[name];
        return newErrs;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage(null);
    setErrorMessage(null);
    setDevError(null);
    setFieldErrors({});

    // Client-side quick checks
    if (!formData.name.trim()) {
      setErrorMessage("Please enter your full name.");
      setLoading(false);
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      setLoading(false);
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMessage("Please enter your contact phone number.");
      setLoading(false);
      return;
    }
    if (formData.message.trim().length < 10) {
      setErrorMessage("Please provide a brief message of at least 10 characters.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        // Log safe response to browser console for development diagnosis
        console.error("Inquiry submission failed:", data);

        if (data.details) {
          setFieldErrors(data.details);
        }
        setErrorMessage(
          data.error || "Unable to submit your enquiry right now. Please try again shortly."
        );
        if (data.devError) {
          setDevError(data.devError);
        }
      } else {
        setSuccessMessage(
          data.message ||
            "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon."
        );
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          service: "Digital Marketing",
          message: "",
          website: "",
        });
      }
    } catch (err: unknown) {
      console.error("Inquiry submission network error:", err);
      setErrorMessage("Unable to submit your enquiry right now. Please try again shortly.");
      setDevError("Network error: Failed to reach /api/inquiries endpoint.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAF8F5] border border-[#E5E0D8] p-8 sm:p-10 lg:p-12 shadow-xs rounded-xs">
      <h3 className="font-serif text-2xl font-semibold text-[#121312] mb-2">
        Submit an Inquiry
      </h3>
      <p className="text-sm text-[#615E59] mb-8">
        Fill out the form below to initiate strategic discussion for your project.
      </p>

      {/* Success Notification Banner */}
      {successMessage && (
        <div className="mb-8 p-4 bg-[#E4ECE8] border border-[#0E3B2E]/20 text-[#0E3B2E] rounded flex items-start gap-3 text-sm animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold mb-1">Inquiry Submitted Successfully</p>
            <p>{successMessage}</p>
          </div>
        </div>
      )}

      {/* Error Notification Banner */}
      {errorMessage && (
        <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-800 rounded flex flex-col gap-2 text-sm animate-in fade-in">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
            <div>
              <p className="font-semibold mb-1">Submission Notice</p>
              <p>{errorMessage}</p>
            </div>
          </div>

          {/* Diagnostic Details (shown when available) */}
          {devError && (
            <div className="mt-2 pt-2 border-t border-red-200/80 text-xs text-red-900 bg-red-100/60 p-2.5 rounded font-mono break-words">
              <span className="font-bold block mb-1">🔍 Diagnostic Details:</span>
              <span>{devError}</span>
            </div>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Leave this empty</label>
          <input
            type="text"
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-xs uppercase tracking-wider font-semibold text-[#121312] mb-2"
            >
              Full Name <span className="text-[#0E3B2E]">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Iftequar Ahmed Khan"
              className="w-full px-4 py-3 bg-[#FCFAF6] border border-[#E5E0D8] text-[#121312] placeholder-[#8C877E] text-sm focus:bg-white focus:border-[#0E3B2E] focus:outline-none transition-colors"
            />
            {fieldErrors.name && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.name[0]}</p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs uppercase tracking-wider font-semibold text-[#121312] mb-2"
            >
              Email Address <span className="text-[#0E3B2E]">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. iftequarkhan120106@gmail.com"
              className="w-full px-4 py-3 bg-[#FCFAF6] border border-[#E5E0D8] text-[#121312] placeholder-[#8C877E] text-sm focus:bg-white focus:border-[#0E3B2E] focus:outline-none transition-colors"
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.email[0]}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Phone Number */}
          <div>
            <label
              htmlFor="phone"
              className="block text-xs uppercase tracking-wider font-semibold text-[#121312] mb-2"
            >
              Phone Number <span className="text-[#0E3B2E]">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. 8261038393"
              className="w-full px-4 py-3 bg-[#FCFAF6] border border-[#E5E0D8] text-[#121312] placeholder-[#8C877E] text-sm focus:bg-white focus:border-[#0E3B2E] focus:outline-none transition-colors"
            />
            {fieldErrors.phone && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.phone[0]}</p>
            )}
          </div>

          {/* Company Name */}
          <div>
            <label
              htmlFor="company"
              className="block text-xs uppercase tracking-wider font-semibold text-[#121312] mb-2"
            >
              Company / Brand{" "}
              <span className="text-[#615E59] font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. Horizon Digital"
              className="w-full px-4 py-3 bg-[#FCFAF6] border border-[#E5E0D8] text-[#121312] placeholder-[#8C877E] text-sm focus:bg-white focus:border-[#0E3B2E] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Service Requested */}
        <div>
          <label
            htmlFor="service"
            className="block text-xs uppercase tracking-wider font-semibold text-[#121312] mb-2"
          >
            Service Required <span className="text-[#0E3B2E]">*</span>
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#FCFAF6] border border-[#E5E0D8] text-[#121312] text-sm focus:bg-white focus:border-[#0E3B2E] focus:outline-none transition-colors cursor-pointer"
          >
            {ALLOWED_SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="block text-xs uppercase tracking-wider font-semibold text-[#121312] mb-2"
          >
            Project Overview & Goals <span className="text-[#0E3B2E]">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe your brand goals, project scope, and timelines..."
            className="w-full px-4 py-3 bg-[#FCFAF6] border border-[#E5E0D8] text-[#121312] placeholder-[#8C877E] text-sm focus:bg-white focus:border-[#0E3B2E] focus:outline-none transition-colors resize-y"
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.message[0]}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="btn-editorial-primary w-full py-4 text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Transmitting Inquiry...
            </>
          ) : (
            <>
              Send Inquiry
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
