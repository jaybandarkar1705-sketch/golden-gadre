import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { BRAND_CONFIG, SERVICE_OPTIONS } from '../config/brandConfig';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  service: SERVICE_OPTIONS[0],
  message: '',
};

export function Contact({ selectedService }) {
  const [formData, setFormData] = useState({
    ...INITIAL_FORM,
    service: selectedService || SERVICE_OPTIONS[0],
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');
  const [submissionMode, setSubmissionMode] = useState(null); // 'database' | 'demo'

  useEffect(() => {
    if (selectedService && SERVICE_OPTIONS.includes(selectedService)) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = formData.phone.replace(/[^\d+]/g, '');
    if (!digitsOnly || digitsOnly.length < 7 || digitsOnly.length > 16) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!SERVICE_OPTIONS.includes(formData.service)) {
      nextErrors.service = 'Please select a service option.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note (at least 10 characters) about your enquiry.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setFeedback('');

    const apiBase = import.meta.env.VITE_API_URL || '';

    try {
      const response = await fetch(`${apiBase}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await response.json() : null;

      if (response.ok && data?.success) {
        setStatus('success');
        setSubmissionMode(data.mode || 'database');
        setFeedback(
          data.message ||
            'Thank you. Your enquiry has been recorded and our team will review your request.'
        );
        setFormData({ ...INITIAL_FORM, service: formData.service });
        return;
      }

      if (response.status >= 400 && response.status < 500 && data?.message) {
        setStatus('error');
        setFeedback(data.message);
        return;
      }

      throw new Error('Backend unavailable');
    } catch {
      // Graceful presentation demo fallback when MongoDB/Express backend is not running
      await new Promise((resolve) => setTimeout(resolve, 650));
      setStatus('success');
      setSubmissionMode('demo');
      setFeedback(
        'Demo Preview Confirmed: Form validation succeeded. In production, this enquiry submits securely to the Express + MongoDB API (/api/enquiries).'
      );
      setFormData({ ...INITIAL_FORM, service: formData.service });
    }
  };

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello Golden Gadre team, I would like to enquire about ${formData.service}.`
  )}`;

  return (
    <section id="contact" className="relative bg-[#090909] py-20 text-white sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-[400px] w-[400px] rounded-full bg-[#D4AF37]/8 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <span className="inline-block text-xs font-semibold tracking-[0.24em] text-[#D4AF37] uppercase">
            Contact Golden Gadre
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Submit An Enquiry.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Share your requirements below or reach out through our configurable contact channels.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Channels & Editable Placeholders */}
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#171717] p-7 sm:p-8">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                <h3 className="font-editorial text-2xl font-semibold text-white">
                  Direct Contact Details
                </h3>
                <span className="rounded-full border border-[#D4AF37]/40 bg-[#090909] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#F4D98B] uppercase">
                  Editable Placeholders
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-white/60">
                The details below are marked placeholders for demonstration purposes and can be
                updated with Golden Gadre&apos;s verified business contact information in{' '}
                <code className="text-[#F4D98B]">src/config/brandConfig.js</code>.
              </p>

              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#090909] text-[#D4AF37]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-white/50 uppercase">
                      Phone Number
                    </p>
                    <a
                      href={BRAND_CONFIG.contact.phoneHref}
                      className="mt-0.5 block text-sm font-medium text-white transition-colors hover:text-[#F4D98B]"
                    >
                      {BRAND_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#090909] text-[#D4AF37]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-white/50 uppercase">
                      WhatsApp Desk
                    </p>
                    <span className="mt-0.5 block text-sm font-medium text-white">
                      {BRAND_CONFIG.contact.whatsappDisplay}
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#090909] text-[#D4AF37]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-white/50 uppercase">
                      Email Address
                    </p>
                    <a
                      href={BRAND_CONFIG.contact.emailHref}
                      className="mt-0.5 block text-sm font-medium text-white transition-colors hover:text-[#F4D98B]"
                    >
                      {BRAND_CONFIG.contact.emailDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#090909] text-[#D4AF37]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-white/50 uppercase">
                      Office Address
                    </p>
                    <p className="mt-0.5 text-sm text-white/85">
                      {BRAND_CONFIG.contact.addressLine1}
                      <br />
                      {BRAND_CONFIG.contact.addressLine2}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#090909] text-[#D4AF37]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-white/50 uppercase">
                      Business Hours
                    </p>
                    <p className="mt-0.5 text-sm text-white/85">{BRAND_CONFIG.contact.hours}</p>
                  </div>
                </li>
              </ul>

              {/* Quick Action CTAs: WhatsApp + Click-to-Call */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-[#090909] px-4 py-3 text-sm font-semibold text-[#F4D98B] transition-all duration-200 hover:border-[#F4D98B] hover:bg-[#D4AF37] hover:text-[#090909]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp CTA</span>
                </a>

                <a
                  href={BRAND_CONFIG.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F4D98B] px-4 py-3 text-sm font-semibold text-[#090909] transition-all duration-200 hover:brightness-105"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right: Enquiry Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Golden Gadre Enquiry Form"
              className="rounded-2xl border border-[#D4AF37]/25 bg-[#171717] p-7 shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/80 uppercase"
                  >
                    Full Name <span className="text-[#D4AF37]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    className={`w-full rounded-xl border bg-[#090909] px-4 py-3 text-sm text-white placeholder-white/35 transition-colors focus:outline-none ${
                      errors.fullName
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-white/15 focus:border-[#D4AF37]'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-xs text-red-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/80 uppercase"
                  >
                    Phone Number <span className="text-[#D4AF37]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98000 00000"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className={`w-full rounded-xl border bg-[#090909] px-4 py-3 text-sm text-white placeholder-white/35 transition-colors focus:outline-none ${
                      errors.phone
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-white/15 focus:border-[#D4AF37]'
                    }`}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="mt-1.5 text-xs text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/80 uppercase"
                  >
                    Email Address <span className="text-[#D4AF37]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`w-full rounded-xl border bg-[#090909] px-4 py-3 text-sm text-white placeholder-white/35 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-white/15 focus:border-[#D4AF37]'
                    }`}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Service Interested In */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="service"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/80 uppercase"
                  >
                    Service Interested In <span className="text-[#D4AF37]">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'service-error' : undefined}
                    className="w-full rounded-xl border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white transition-colors focus:border-[#D4AF37] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#090909] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p id="service-error" className="mt-1.5 text-xs text-red-400">
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-semibold tracking-wider text-white/80 uppercase"
                  >
                    Message <span className="text-[#D4AF37]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your gold-related enquiry or preferred callback time..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`w-full resize-y rounded-xl border bg-[#090909] px-4 py-3 text-sm text-white placeholder-white/35 transition-colors focus:outline-none ${
                      errors.message
                        ? 'border-red-400 focus:border-red-400'
                        : 'border-white/15 focus:border-[#D4AF37]'
                    }`}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Feedback Banner */}
              {status === 'success' && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-xl border border-[#D4AF37]/50 bg-[#090909] p-4 text-sm text-[#F4D98B]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">
                      {submissionMode === 'demo' ? 'Enquiry Validated (Demo Mode)' : 'Enquiry Submitted'}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/80">{feedback}</p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-3 rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Unable to submit enquiry</p>
                    <p className="mt-1 text-xs leading-relaxed text-red-200/85">{feedback}</p>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-white/50">
                  Submitting an enquiry is for informational discussion only and does not constitute
                  a binding financial offer.
                </p>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4D98B] px-8 py-3.5 text-sm font-semibold text-[#090909] shadow-[0_6px_26px_rgba(212,175,55,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_34px_rgba(212,175,55,0.42)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Enquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
