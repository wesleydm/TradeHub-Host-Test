import { useState } from 'react';
import { Mail, Phone, ChevronRight } from 'lucide-react';
import { CONTACT } from '@/lib/states';

const sections = [
  { id: 'acceptance', title: '1. Acceptance of Terms' },
  { id: 'description', title: '2. Description of Service' },
  { id: 'eligibility', title: '3. User Eligibility' },
  { id: 'accounts', title: '4. User Accounts' },
  { id: 'listings', title: '5. Listing Rules' },
  { id: 'fees', title: '6. Fees and Payments' },
  { id: 'conduct', title: '7. Prohibited Conduct' },
  { id: 'intellectual', title: '8. Intellectual Property' },
  { id: 'liability', title: '9. Limitation of Liability' },
  { id: 'dispute', title: '10. Dispute Resolution' },
  { id: 'changes', title: '11. Changes to Terms' },
  { id: 'contact', title: '12. Contact' },
];

export default function TermsOfService() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-20 bg-obsidian">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-4">
              Terms of Service
            </h1>
            <p className="text-warm-gray">
              Last Updated: January 1, 2025 | Effective Date: January 1, 2025
            </p>
          </div>
        </div>
      </section>

      <div className="section-padding py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Table of Contents */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <h3 className="font-display font-bold text-obsidian mb-4">Contents</h3>
                <nav className="space-y-2">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={() => setActiveSection(section.id)}
                      className={`flex items-center gap-2 text-sm py-1 px-2 rounded-lg transition-colors ${
                        activeSection === section.id
                          ? 'bg-gold/10 text-gold'
                          : 'text-warm-gray hover:text-obsidian hover:bg-light-gray'
                      }`}
                    >
                      <ChevronRight className="w-4 h-4" />
                      {section.title}
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-3 space-y-10">
              <section id="acceptance" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
                  1. Acceptance of Terms
                </h2>
                <p className="text-warm-gray leading-relaxed">
                  By accessing or using TradeHub (tradehub.ng), you agree to be bound by these Terms of Service. 
                  If you do not agree to these terms, you must not use the platform. These terms constitute a 
                  legally binding agreement between you and TradeHub Nigeria.
                </p>
              </section>

              <section id="description" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
                  2. Description of Service
                </h2>
                <p className="text-warm-gray leading-relaxed">
                  TradeHub is an online classified marketplace that allows registered users to list, buy, sell, 
                  and discover goods and services across Nigeria. TradeHub acts as a platform facilitator only. 
                  TradeHub is not a party to any transaction between buyers and sellers and makes no representations 
                  about the quality, safety, legality, or accuracy of listings posted by users.
                </p>
              </section>

              <section id="eligibility" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
                  3. User Eligibility
                </h2>
                <p className="text-warm-gray leading-relaxed">
                  You must be at least 18 years of age to use TradeHub. By registering, you confirm that you are 
                  18 or older and that all information you provide during registration is accurate, complete, and current.
                </p>
              </section>

              <section id="accounts" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
                  4. User Accounts
                </h2>
                <p className="text-warm-gray leading-relaxed">
                  You are responsible for maintaining the confidentiality of your account credentials. You must notify 
                  TradeHub immediately at {CONTACT.email} if you suspect any unauthorised use of your account. 
                  TradeHub reserves the right to suspend or terminate accounts that violate these terms.
                </p>
              </section>

              <section id="listings" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
                  5. Listing Rules
                </h2>
                <p className="text-warm-gray leading-relaxed mb-4">
                  Users may not list:
                </p>
                <ul className="list-disc list-inside text-warm-gray space-y-2 ml-4">
                  <li>Stolen goods or counterfeit products</li>
                  <li>Prohibited weapons or dangerous items</li>
                  <li>Drugs or controlled substances</li>
                  <li>Adult content or explicit materials</li>
                  <li>Fake or fraudulent items</li>
                  <li>Any goods prohibited under Nigerian law</li>
                </ul>
                <p className="text-warm-gray leading-relaxed mt-4">
                  TradeHub reserves the right to remove any listing at its sole discretion without notice.
                </p>
              </section>

              <section id="fees" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
                  6. Fees and Payments
                </h2>
                <p className="text-warm-gray leading-relaxed">
                  Basic listings are free. Premium features including Boost, Featured Ads, and the Premium Seller Plan 
                  carry fees as displayed on the platform. Payments can be made via Paystack, Flutterwave, or OPay 
                  (account: {CONTACT.opayAccount}). All fees are non-refundable unless otherwise stated.
                </p>
              </section>

              <section id="conduct" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
                  7. Prohibited Conduct
                </h2>
                <p className="text-warm-gray leading-relaxed mb-4">
                  You must not:
                </p>
                <ul className="list-disc list-inside text-warm-gray space-y-2 ml-4">
                  <li>Engage in fraudulent activity</li>
                  <li>Harass, abuse, or threaten other users</li>
                  <li>Scrape or harvest platform data</li>
                  <li>Attempt to circumvent security measures</li>
                  <li>Use automated tools to post listings</li>
                  <li>Impersonate other users or TradeHub staff</li>
                </ul>
              </section>

              <section id="intellectual" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
                  8. Intellectual Property
                </h2>
                <p className="text-warm-gray leading-relaxed">
                  All content on TradeHub — including the logo, design, code, and written materials — is the property 
                  of TradeHub Nigeria. You may not reproduce, distribute, or create derivative works without written 
                  permission. By posting content on TradeHub, you grant TradeHub a non-exclusive, royalty-free licence 
                  to use, display, and distribute that content on the platform.
                </p>
              </section>

              <section id="liability" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
                  9. Limitation of Liability
                </h2>
                <p className="text-warm-gray leading-relaxed">
                  TradeHub is provided 'as is' without warranties of any kind. TradeHub shall not be liable for any 
                  indirect, incidental, or consequential damages arising from your use of the platform, including loss 
                  arising from fraudulent transactions between users.
                </p>
              </section>

              <section id="dispute" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
                  10. Dispute Resolution
                </h2>
                <p className="text-warm-gray leading-relaxed">
                  Any dispute arising from these terms shall be resolved through good faith negotiation first. If unresolved, 
                  disputes shall be subject to the jurisdiction of Nigerian courts. Contact us first at {CONTACT.email} 
                  before initiating any legal proceedings.
                </p>
              </section>

              <section id="changes" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
                  11. Changes to Terms
                </h2>
                <p className="text-warm-gray leading-relaxed">
                  TradeHub reserves the right to modify these terms at any time. Changes will be posted on this page 
                  with an updated effective date. Continued use of the platform after changes constitutes acceptance 
                  of the new terms.
                </p>
              </section>

              <section id="contact" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
                  12. Contact
                </h2>
                <p className="text-warm-gray leading-relaxed mb-6">
                  For any questions about these Terms of Service, contact:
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
      </div>
    </div>
  );
}
