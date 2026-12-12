"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, ArrowRight, Phone, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { submitContactForm } from "@/features/contact/actions/contact";
import { validatePromoCode } from "@/features/marketing/actions/promo";

function mapServiceToProjectType(service: string): string {
  const lower = service.toLowerCase();
  if (lower.includes("redesign")) return "Website Redesign (UI/UX)";
  if (lower.includes("e-commerce") || lower.includes("ecommerce") || lower.includes("store")) {
    return "E-Commerce";
  }
  if (lower.includes("seo") || lower.includes("gmb") || lower.includes("maps")) {
    return "Local SEO & Google Maps";
  }
  if (lower.includes("saas") || lower.includes("cloud") || lower.includes("portal") || lower.includes("erp")) {
    return "SaaS / Web App";
  }
  if (lower.includes("ai") || lower.includes("automation") || lower.includes("bot")) {
    return "AI Automation";
  }
  return "Business Website";
}

function mapPriceToBudgetTier(priceParam: string): string {
  if (priceParam.toLowerCase().includes("enterprise")) {
    return "₹1,50,000+ (Enterprise)";
  }
  const digits = priceParam.replace(/\D/g, "");
  const numericAmount = digits ? parseInt(digits, 10) : NaN;
  if (!Number.isNaN(numericAmount)) {
    if (numericAmount >= 150000) return "₹1,50,000+ (Enterprise)";
    if (numericAmount > 50000) return "₹50,000 - ₹1,50,000 (Growth)";
    if (numericAmount >= 25000) return "₹25,000 - ₹50,000 (Standard)";
    return "₹7,999 - ₹24,999 (Starter / SEO)";
  }
  return "₹25,000 - ₹50,000 (Standard)";
}

function ContactFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [intent, setIntent] = useState("Start Your Project");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("Business Website");
  const [budget, setBudget] = useState("₹25,000 - ₹50,000 (Standard)");
  const [description, setDescription] = useState("");
  const [selectedDesign, setSelectedDesign] = useState<string | null>(null);
  const [selectedDesignCategory, setSelectedDesignCategory] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [selectedPrice, setSelectedPrice] = useState<string | null>(null);
  const [hasPromo, setHasPromo] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState("");
  const [isValidatingPromo, setIsValidatingPromo] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const nameParam = searchParams.get("name");
    const phoneParam = searchParams.get("phone");
    const serviceParam = searchParams.get("service");
    const typeParam = searchParams.get("type");
    const designParam = searchParams.get("design");
    const categoryParam = searchParams.get("category");
    const planParam = searchParams.get("plan");
    const priceParam = searchParams.get("price");

    if (nameParam) {
      setFullName(nameParam);
    }

    if (phoneParam) {
      let cleanedPhone = phoneParam.trim().replace(/^\+91[\s-]*/, "");
      const digitsOnly = cleanedPhone.replace(/\D/g, "");
      if (digitsOnly.length === 12 && digitsOnly.startsWith("91")) {
        cleanedPhone = digitsOnly.slice(2);
      }
      setPhone(cleanedPhone);
    }

    if (serviceParam) {
      setProjectType(mapServiceToProjectType(serviceParam));
    }

    if (designParam) {
      setSelectedDesign(designParam);
      setSelectedDesignCategory(categoryParam || null);
      setSelectedPlan(null);
      setSelectedPrice(null);
      setIntent("Start Your Project");
      setProjectType(mapServiceToProjectType(categoryParam || designParam));
    } else if (planParam) {
      setSelectedPlan(planParam);
      setSelectedDesign(null);
      setSelectedDesignCategory(null);
      setIntent("Start Your Project");
      setProjectType(mapServiceToProjectType(planParam));
    }

    if (priceParam) {
      setSelectedPrice(priceParam);
      setBudget(mapPriceToBudgetTier(priceParam));
    } else if (!planParam) {
      setSelectedPrice(null);
    }

    if (typeParam === "project") setIntent("Start Your Project");
    else if (typeParam === "consultation") setIntent("Free Consultation");
    else if (typeParam === "call") setIntent("Book a Call");
    else if (typeParam === "general") setIntent("General Support");
  }, [searchParams]);

  const handleApplyPromo = async (e: React.MouseEvent) => {
    e.preventDefault();
    const trimmed = promoCode.trim();
    if (!trimmed) {
      setPromoApplied(false);
      setPromoMessage("Please enter a referral or promo code.");
      return;
    }

    setIsValidatingPromo(true);
    setPromoMessage("");
    try {
      const res = await validatePromoCode(trimmed);
      if (res.success && res.promo) {
        const discountType = String(res.promo.type || "").toLowerCase();
        const isPercentage = discountType.includes("percent") || discountType === "%";
        const discountLabel = isPercentage
          ? `${res.promo.value}% discount`
          : `₹${res.promo.value.toLocaleString("en-IN")} flat discount`;
        setPromoCode(res.promo.code);
        setPromoApplied(true);
        setPromoMessage(`Applied: ${res.promo.code} (${discountLabel} on your project)`);
      } else {
        setPromoApplied(false);
        setPromoMessage(res.error || "Invalid or expired promo code.");
      }
    } catch {
      setPromoApplied(false);
      setPromoMessage("Unable to validate promo code right now.");
    } finally {
      setIsValidatingPromo(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!fullName.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (phone.replace(/\D/g, "").length < 10) {
      setErrorMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    setIsSubmitting(true);

    try {
      const sessionId = typeof window !== 'undefined' ? sessionStorage.getItem('prism_session_id') : null;
      const visitorId = typeof window !== 'undefined' ? localStorage.getItem('prism_visitor_id') : null;
      const fingerprint = typeof window !== 'undefined' ? localStorage.getItem('prism_fingerprint') : null;
      const sessionStart = typeof window !== 'undefined' ? sessionStorage.getItem('prism_session_start') : null;
      const referrerId = typeof window !== 'undefined' ? localStorage.getItem('prism_referrer_id') : null;

      const packageLabel = selectedPlan
        ? selectedPrice
          ? `${selectedPlan} (${selectedPrice})`
          : selectedPlan
        : null;
      const designLabel = selectedDesign
        ? selectedDesignCategory
          ? `${selectedDesign} (${selectedDesignCategory})`
          : selectedDesign
        : null;
      const contextLines: string[] = [];
      if (designLabel) contextLines.push(`[Selected Business Design: ${designLabel}]`);
      if (packageLabel) contextLines.push(`[Selected Package: ${packageLabel}]`);

      const payload = {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        intent,
        projectType,
        budgetRange:
          selectedPrice && selectedPlan
            ? `${budget} (Target Plan: ${selectedPlan} @ ${selectedPrice})`
            : budget,
        selectedDesign: selectedDesign || null,
        selectedDesignCategory: selectedDesignCategory || null,
        selectedPackage: packageLabel,
        description:
          contextLines.length > 0
            ? `${contextLines.join("\n")}\n\n${description}`
            : description,
        applied_promo_code: hasPromo && promoApplied ? promoCode.trim().toUpperCase() : null,
        sessionId,
        visitorId,
        fingerprint,
        sessionStart: sessionStart ? parseInt(sessionStart) : Date.now(),
        referrerId
      };

      const mappedType =
        intent === "Start Your Project"
          ? "project"
          : intent === "Free Consultation"
          ? "consultation"
          : intent === "Book a Call"
          ? "call"
          : intent === "Ask a Custom Question"
          ? "question"
          : "service";

      const res = await submitContactForm(payload, mappedType);

      if (res && res.success) {
        router.push("/contact/thanks");
      } else {
        setErrorMessage(res?.error || "Submission failed. Please try again.");
      }
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white text-neutral-950">
      {/* HERO SECTION */}
      <section className="pt-16 pb-14 bg-gradient-to-b from-neutral-50 to-white border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-neutral-950 tracking-tight leading-tight">
            Start Your Journey
          </h1>
          <p className="text-base md:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto">
            Choose how you&apos;d like to connect and we&apos;ll guide you with the right solution.
          </p>
        </div>
      </section>

      {/* DIRECT CONNECT STRIP */}
      <section className="pt-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href="tel:+918601825502"
              className="group flex items-start gap-3.5 p-4 rounded-lg bg-white border border-neutral-200 hover:border-neutral-950 shadow-sm transition"
            >
              <div className="w-9 h-9 rounded-lg bg-neutral-950 text-white flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  1-Click Call
                </p>
                <p className="text-sm font-extrabold text-neutral-950 group-hover:underline">
                  +91 86018 25502
                </p>
                <p className="text-xs text-neutral-600 mt-0.5">Callback in 15 mins</p>
              </div>
            </a>

            <a
              href="https://wa.me/918601825502?text=Hi%20Prism%20Web%20Studio%2C%20I%20would%20like%20to%20discuss%20a%20project%20and%20get%20a%20quotation."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3.5 p-4 rounded-lg bg-white border border-neutral-200 hover:border-neutral-950 shadow-sm transition"
            >
              <div className="w-9 h-9 rounded-lg bg-neutral-950 text-white flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  1-Click WhatsApp
                </p>
                <p className="text-sm font-extrabold text-neutral-950 group-hover:underline">
                  Chat With Engineers
                </p>
                <p className="text-xs text-neutral-600 mt-0.5">Instant scope &amp; pricing</p>
              </div>
            </a>

            <div className="flex items-start gap-3.5 p-4 rounded-lg bg-white border border-neutral-200 shadow-sm">
              <div className="w-9 h-9 rounded-lg bg-neutral-950 text-white flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Gorakhpur Studio HQ
                </p>
                <p className="text-sm font-extrabold text-neutral-950">
                  Civil Lines / Golghar
                </p>
                <p className="text-xs text-neutral-600 mt-0.5">Gorakhpur, UP 273001</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CONTACT FORM */}
      <section className="py-10 md:py-16 bg-white border-b border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSubmit}
            className="w-full min-w-0 bg-white rounded-lg border border-neutral-200 p-4 sm:p-10 shadow-xl shadow-neutral-100/60 space-y-6 sm:space-y-8"
          >
            {/* Dynamic Selected Business Design / Service Package Banner */}
            {(selectedDesign || selectedPlan) && (
              <div className="p-5 rounded-lg bg-neutral-950 text-white border border-neutral-800 shadow-md flex items-center justify-between gap-4 animate-in fade-in duration-300">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      {selectedDesign ? "Selected Business Design" : "Selected Service Package"}
                    </span>
                  </div>
                  <div className="text-base sm:text-lg font-black text-white">
                    {selectedDesign || selectedPlan}
                  </div>
                  {selectedDesign && selectedDesignCategory && (
                    <div className="text-xs text-neutral-300 font-medium flex items-center gap-2 flex-wrap">
                      <span>Industry / Category:</span>
                      <span className="font-extrabold text-white bg-neutral-800 px-2 py-0.5 rounded border border-neutral-700">
                        {selectedDesignCategory}
                      </span>
                    </div>
                  )}
                  {selectedPrice && (
                    <div className="text-xs text-neutral-300 font-medium flex items-center gap-2 flex-wrap">
                      <span>Estimated Investment:</span>
                      <span className="font-extrabold text-white bg-neutral-800 px-2 py-0.5 rounded border border-neutral-700">
                        {selectedPrice}
                      </span>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDesign(null);
                    setSelectedDesignCategory(null);
                    setSelectedPlan(null);
                    setSelectedPrice(null);
                    router.replace('/contact?type=project');
                  }}
                  className="text-xs font-semibold text-neutral-400 hover:text-white underline underline-offset-4 shrink-0 transition"
                >
                  {selectedDesign ? "Change Design" : "Change Plan"}
                </button>
              </div>
            )}

            {/* Dropdown: What would you like to do? */}
            <div className="space-y-2 min-w-0">
              <label htmlFor="intent" className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                What would you like to do?*
              </label>
              <select
                id="intent"
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
                className="w-full min-w-0 px-4 py-3 text-sm font-semibold border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 bg-white"
              >
                <option value="Start Your Project">Start Your Project</option>
                <option value="Free Consultation">Free Consultation</option>
                <option value="Book a Call">Book a Call</option>
                <option value="General Support">General Support</option>
                <option value="Ask a Custom Question">Ask a Custom Question</option>
              </select>
            </div>

            {/* Primary Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2 min-w-0">
                <label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Full Name*
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full min-w-0 px-4 py-3 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 bg-white"
                />
              </div>
              <div className="space-y-2 min-w-0">
                <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                  Email Address*
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-w-0 px-4 py-3 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 bg-white"
                />
              </div>
            </div>

            <div className="space-y-2 min-w-0">
              <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                Phone Number*
              </label>
              <div className="flex gap-2 min-w-0">
                <span className="inline-flex items-center px-3 sm:px-4 py-3 rounded-lg border border-neutral-300 bg-neutral-100 text-sm font-bold text-neutral-800 shrink-0">
                  +91 <span className="hidden sm:inline ml-1">(India)</span>
                </span>
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="86018 25502"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 w-full min-w-0 px-4 py-3 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 bg-white"
                />
              </div>
            </div>

            {/* Project Specific Fields */}
            {(intent === "Start Your Project" || intent === "Free Consultation") && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 p-4 sm:p-6 bg-neutral-50 rounded-lg border border-neutral-200 min-w-0">
                <div className="space-y-2 min-w-0">
                  <label htmlFor="projectType" className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                    Project Type*
                  </label>
                  <select
                    id="projectType"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full min-w-0 px-3 sm:px-4 py-2.5 text-xs font-semibold border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 bg-white"
                  >
                    <option value="Business Website">Business Website</option>
                    <option value="Website Redesign (UI/UX)">Website Redesign (UI/UX)</option>
                    <option value="E-Commerce">E-Commerce</option>
                    <option value="Local SEO & Google Maps">Local SEO &amp; Google Maps</option>
                    <option value="SaaS / Web App">SaaS / Web App</option>
                    <option value="AI Automation">AI Automation</option>
                  </select>
                </div>
                <div className="space-y-2 min-w-0">
                  <label htmlFor="budget" className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                    Budget Range*
                  </label>
                  <select
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full min-w-0 px-3 sm:px-4 py-2.5 text-xs font-semibold border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 bg-white"
                  >
                    <option value="₹7,999 - ₹24,999 (Starter / SEO)">
                      ₹7,999 - ₹24,999 (Starter / SEO)
                    </option>
                    <option value="₹25,000 - ₹50,000 (Standard)">
                      ₹25,000 - ₹50,000 (Standard)
                    </option>
                    <option value="₹50,000 - ₹1,50,000 (Growth)">
                      ₹50,000 - ₹1,50,000 (Growth)
                    </option>
                    <option value="₹1,50,000+ (Enterprise)">
                      ₹1,50,000+ (Enterprise)
                    </option>
                  </select>
                </div>
              </div>
            )}

            {/* Description / Message */}
            <div className="space-y-2">
              <label htmlFor="description" className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                Project Description / Message*
              </label>
              <textarea
                id="description"
                rows={4}
                required
                placeholder="Tell us more about your requirements or questions..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 bg-white"
              />
            </div>

            {/* Referral / Promo Code Section */}
            <div className="p-4 sm:p-5 bg-neutral-50 rounded-lg border border-neutral-200 space-y-3 min-w-0">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="promo"
                  checked={hasPromo}
                  onChange={(e) => {
                    setHasPromo(e.target.checked);
                    if (!e.target.checked) {
                      setPromoCode("");
                      setPromoApplied(false);
                      setPromoMessage("");
                    }
                  }}
                  className="w-4 h-4 text-neutral-950 accent-neutral-950 rounded border-neutral-300 cursor-pointer"
                />
                <label
                  htmlFor="promo"
                  className="text-xs font-semibold text-neutral-800 cursor-pointer"
                >
                  I have a referral or promo code
                </label>
              </div>

              {hasPromo && (
                <div className="space-y-2 pt-1">
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      aria-label="Referral or promo code"
                      value={promoCode}
                      onChange={(e) => {
                        setPromoCode(e.target.value);
                        if (promoApplied) setPromoApplied(false);
                        if (promoMessage) setPromoMessage("");
                      }}
                      placeholder="Enter promo code"
                      className="min-w-0 flex-1 sm:w-44 sm:flex-none px-3 py-2 text-xs font-mono font-bold uppercase border border-neutral-300 rounded-lg bg-white focus:outline-none focus:border-neutral-950"
                    />
                    <button
                      type="button"
                      disabled={isValidatingPromo}
                      onClick={handleApplyPromo}
                      className="px-4 py-2 bg-neutral-950 text-white text-xs font-bold rounded-lg hover:bg-neutral-800 disabled:opacity-60 transition inline-flex items-center gap-1.5"
                    >
                      {isValidatingPromo && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>{isValidatingPromo ? "Checking..." : "Apply"}</span>
                    </button>
                  </div>
                  {promoMessage && (
                    <p
                      className={`text-xs font-semibold flex items-center gap-1.5 ${
                        promoApplied ? "text-emerald-700" : "text-rose-600"
                      }`}
                    >
                      <span>{promoApplied ? "✔" : "✖"}</span> {promoMessage}
                    </p>
                  )}
                </div>
              )}
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold"
              >
                {errorMessage}
              </div>
            )}

            {/* Submit Button with Loading Spinner & Clear Feedback */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[48px] py-4 px-6 bg-neutral-950 hover:bg-neutral-800 active:scale-95 text-white font-bold text-sm rounded-lg shadow-sm transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Submitting Your Project Request...</span>
                </>
              ) : (
                <>
                  <span>Submit Project Request</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-neutral-500">Loading form...</div>}>
      <ContactFormInner />
    </Suspense>
  );
}
