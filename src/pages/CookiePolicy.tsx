import { Mail, Phone } from 'lucide-react';
import { CONTACT } from '@/lib/states';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-20 bg-obsidian">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-4">
              Cookie Policy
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
              What Are Cookies?
            </h2>
            <p className="text-warm-gray leading-relaxed">
              Cookies are small text files stored on your device when you visit a website. They help the 
              website remember your preferences and improve your experience. TradeHub uses cookies 
              responsibly and with your consent.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              Types of Cookies We Use
            </h2>
            
            <div className="space-y-6">
              <div className="p-6 bg-white rounded-2xl border border-light-gray">
                <h3 className="font-display text-lg font-bold text-obsidian mb-2">
                  Essential Cookies (Always Active)
                </h3>
                <p className="text-warm-gray">
                  These are required for the website to function. They include session management, 
                  security tokens, and your login state. These cannot be disabled.
                </p>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-light-gray">
                <h3 className="font-display text-lg font-bold text-obsidian mb-2">
                  Analytics Cookies (Optional)
                </h3>
                <p className="text-warm-gray">
                  We use Google Analytics to understand how users navigate TradeHub. This data is 
                  anonymised and helps us improve the platform. You can decline these.
                </p>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-light-gray">
                <h3 className="font-display text-lg font-bold text-obsidian mb-2">
                  Preference Cookies (Optional)
                </h3>
                <p className="text-warm-gray">
                  These remember your settings — like your preferred location, dark/light mode, and 
                  language. Declining these means you will need to reset preferences on each visit.
                </p>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-light-gray">
                <h3 className="font-display text-lg font-bold text-obsidian mb-2">
                  Marketing Cookies (Optional)
                </h3>
                <p className="text-warm-gray">
                  We do not currently use marketing or advertising cookies. If we introduce them in 
                  future, we will update this policy and request fresh consent.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              Managing Cookies
            </h2>
            <p className="text-warm-gray leading-relaxed">
              When you first visit TradeHub, you will see a consent banner. You can Accept All or 
              Decline Optional cookies. You can also manage cookie preferences at any time in your 
              browser settings. Note that declining certain cookies may affect platform functionality.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              Contact
            </h2>
            <p className="text-warm-gray leading-relaxed mb-6">
              Questions about cookies? Contact us:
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
