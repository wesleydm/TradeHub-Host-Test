import { Mail, Phone } from 'lucide-react';
import { CONTACT } from '@/lib/states';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-20 bg-obsidian">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-4">
              Privacy Policy
            </h1>
            <p className="text-warm-gray">
              Last Updated: January 1, 2025 | TradeHub Nigeria
            </p>
          </div>
        </div>
      </section>

      <div className="section-padding py-12">
        <div className="max-w-3xl mx-auto space-y-10">
          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              1. Introduction
            </h2>
            <p className="text-warm-gray leading-relaxed">
              TradeHub Nigeria ('we', 'us', 'our') is committed to protecting your personal information. 
              This Privacy Policy explains what data we collect, how we use it, and what rights you have. 
              This policy applies to all users of tradehub.ng.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              2. Data We Collect
            </h2>
            <p className="text-warm-gray leading-relaxed mb-4">
              We collect the following categories of personal data:
            </p>
            <ul className="list-disc list-inside text-warm-gray space-y-2 ml-4">
              <li><strong>Identity data:</strong> full name, username, profile photo</li>
              <li><strong>Contact data:</strong> email address, phone number</li>
              <li><strong>Location data:</strong> city, state, and approximate GPS location (if permitted)</li>
              <li><strong>Transaction data:</strong> listings posted, items purchased, payment records</li>
              <li><strong>Technical data:</strong> IP address, browser type, device information, cookies</li>
              <li><strong>Behavioural data:</strong> pages visited, search queries, items viewed and saved</li>
              <li><strong>Communications:</strong> messages sent through the TradeHub chat system</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              3. How We Use Your Data
            </h2>
            <ul className="list-disc list-inside text-warm-gray space-y-2 ml-4">
              <li>To operate and maintain your account</li>
              <li>To display your listings and connect you with buyers/sellers</li>
              <li>To process payments for premium features</li>
              <li>To personalise recommendations using our AI engine</li>
              <li>To detect and prevent fraud and illegal activity</li>
              <li>To send transactional notifications (not marketing, unless you opt in)</li>
              <li>To comply with Nigerian legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              4. Data Sharing
            </h2>
            <p className="text-warm-gray leading-relaxed mb-4">
              We do not sell your personal data. We may share data with:
            </p>
            <ul className="list-disc list-inside text-warm-gray space-y-2 ml-4">
              <li><strong>Payment processors</strong> (Paystack, Flutterwave, OPay) to process transactions</li>
              <li><strong>Cloud infrastructure providers</strong> (AWS) to host the platform</li>
              <li><strong>Law enforcement or regulatory bodies</strong> when required by Nigerian law</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-4">
              We require all third parties to handle your data with equivalent protections.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              5. Data Retention
            </h2>
            <p className="text-warm-gray leading-relaxed">
              We retain your account data for as long as your account is active. If you delete your account, 
              we will delete your personal data within 30 days, except where retention is required by law.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              6. Your Rights
            </h2>
            <p className="text-warm-gray leading-relaxed mb-4">
              Under the NDPR and NDPA 2023, you have the right to:
            </p>
            <ul className="list-disc list-inside text-warm-gray space-y-2 ml-4">
              <li><strong>Access</strong> the personal data we hold about you</li>
              <li><strong>Request correction</strong> of inaccurate data</li>
              <li><strong>Request deletion</strong> of your data (right to be forgotten)</li>
              <li><strong>Object to processing</strong> of your data for marketing purposes</li>
              <li><strong>Data portability</strong> — receive your data in a machine-readable format</li>
            </ul>
            <p className="text-warm-gray leading-relaxed mt-4">
              To exercise any of these rights, email: {CONTACT.email}
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              7. Security
            </h2>
            <p className="text-warm-gray leading-relaxed">
              We implement AES-256 encryption for data at rest, TLS 1.3 for data in transit, and regular 
              security audits. However, no system is 100% secure. Report any security concerns to {CONTACT.email} immediately.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              8. Contact
            </h2>
            <p className="text-warm-gray leading-relaxed mb-6">
              <strong>Data Controller:</strong> TradeHub Nigeria
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl border border-light-gray hover:border-gold transition-colors"
              >
                <Mail className="w-5 h-5 text-gold" />
                <span className="text-obsidian font-medium">{CONTACT.email}</span>
              </a>
              <a
                href={CONTACT.phoneLink}
                className="flex items-center gap-2 px-4 py-3 bg-white rounded-xl border border-light-gray hover:border-gold transition-colors"
              >
                <Phone className="w-5 h-5 text-gold" />
                <span className="text-obsidian font-medium">{CONTACT.phone}</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
