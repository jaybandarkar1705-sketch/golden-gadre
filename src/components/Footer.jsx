import React, { useState } from 'react';
import { X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND_CONFIG, NAV_LINKS, SERVICES_DATA } from '../config/brandConfig';

const LEGAL_MODALS = {
  privacy: {
    title: 'Privacy Policy (Demo Placeholder)',
    body: [
      'This Privacy Policy notice is a placeholder prepared for the Golden Gadre website presentation demo.',
      'Before public launch, Golden Gadre should insert its official legal entity details, data retention practices, grievance officer information, and applicable privacy compliance disclosures.',
      'Information entered into the enquiry form in this demo is used strictly to demonstrate enquiry capture and validation.',
    ],
  },
  terms: {
    title: 'Terms & Conditions (Demo Placeholder)',
    body: [
      'These Terms and Conditions are a placeholder prepared for the Golden Gadre website presentation demo.',
      'Submitting an enquiry on this website does not constitute loan approval, valuation commitment, or a binding financial agreement. Any services discussed are subject to verification, mutual confirmation, and applicable terms determined by Golden Gadre.',
      'Before production deployment, replace this placeholder with legal counsel-approved terms.',
    ],
  },
};

export function Footer() {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#090909] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Golden Gadre provides customer-focused enquiries for gold loan assistance, funding
              support discussions, and gold purchasing services.
            </p>
            <p className="mt-4 inline-block rounded-md border border-[#D4AF37]/25 bg-[#171717] px-3 py-1.5 text-[11px] text-[#F4D98B]">
              Presentation Demo &mdash; Editable Placeholder Content
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-[#F4D98B]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-white/70 transition-colors hover:text-[#F4D98B]"
                  >
                    {service.tag}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="text-sm text-white/70 transition-colors hover:text-[#F4D98B]"
                >
                  General Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
              Contact (Placeholders)
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>{BRAND_CONFIG.contact.phoneDisplay}</li>
              <li>{BRAND_CONFIG.contact.emailDisplay}</li>
              <li>
                {BRAND_CONFIG.contact.addressLine1}
                <br />
                {BRAND_CONFIG.contact.addressLine2}
              </li>
            </ul>
          </div>
        </div>

        {/* Financial Services Disclaimer */}
        <div className="mt-12 rounded-xl border border-white/10 bg-[#121212] p-5 text-xs leading-relaxed text-white/55">
          <strong className="font-semibold text-white/75">
            Financial Services &amp; Demo Disclaimer:
          </strong>{' '}
          This website is a presentation demo created for Golden Gadre (
          <a
            href={BRAND_CONFIG.domain}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D4AF37] underline decoration-[#D4AF37]/40 underline-offset-2 hover:text-[#F4D98B]"
          >
            goldengadre.com
          </a>
          ) and is not an official representation until verified and published by the business owner.
          No interest rates, regulatory approvals, guaranteed approvals, or fixed disbursement
          timelines are implied or offered on this site. All enquiries are subject to direct
          discussion and verification.
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Golden Gadre. Presentation Demo.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveModal('privacy')}
              className="transition-colors hover:text-[#F4D98B]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('terms')}
              className="transition-colors hover:text-[#F4D98B]"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Legal Placeholder Modal */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-[#D4AF37]/40 bg-[#171717] p-6 text-white shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#090909] text-white/70 transition-colors hover:border-[#D4AF37] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 id="legal-modal-title" className="font-editorial pr-8 text-2xl font-semibold text-[#F4D98B]">
              {LEGAL_MODALS[activeModal].title}
            </h3>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/75">
              {LEGAL_MODALS[activeModal].body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-full bg-[#D4AF37] px-6 py-2 text-xs font-semibold text-[#090909] transition-colors hover:bg-[#F4D98B]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
