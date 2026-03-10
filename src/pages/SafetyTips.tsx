import { Shield, AlertTriangle, CheckCircle, Phone, Mail, MapPin, UserX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CONTACT } from '@/lib/states';

const buyerTips = [
  'Always verify the seller\'s badge and check their reviews before making contact.',
  'Meet in public places like shopping malls, police stations, or busy markets.',
  'Never pay before seeing the item in person and verifying its condition.',
  'Use TradeHub\'s secure chat for all communications — don\'t switch to WhatsApp immediately.',
  'Be wary of deals that seem too good to be true — they usually are.',
  'Inspect the item thoroughly before handing over any money.',
  'Report suspicious listings immediately using the "Report" button.',
  'Trust your instincts — if something feels off, walk away.',
  'Take a friend with you when meeting a seller for the first time.',
  'Keep records of all communications and transaction details.',
];

const sellerTips = [
  'Never share your BVN, bank password, or ATM PIN with anyone.',
  'Use TradeHub chat only — avoid moving conversations to other platforms too quickly.',
  'Meet buyers in busy, public areas with good lighting and security.',
  'Trust your instincts — if a buyer seems suspicious, decline the sale.',
  'Verify the buyer\'s profile and check for any red flags before meeting.',
  'Don\'t accept overpayments or agree to refund "excess" money — this is a common scam.',
  'Take photos or videos of the item before handing it over as proof of condition.',
  'Count cash carefully before handing over the item — check for counterfeit notes.',
  'For high-value items, consider meeting at a bank for the transaction.',
  'Report any suspicious behavior to TradeHub immediately.',
];

const redFlags = [
  { text: 'Buyer/seller refuses to meet in person or video call', severity: 'high' },
  { text: 'Requests to communicate outside TradeHub immediately', severity: 'high' },
  { text: 'Asks for personal financial information (BVN, PIN, passwords)', severity: 'high' },
  { text: 'Offers to overpay and asks for a refund of the difference', severity: 'high' },
  { text: 'Price is significantly below market value', severity: 'medium' },
  { text: 'Rushes you to make a decision or complete the transaction', severity: 'medium' },
  { text: 'Has a new account with no reviews or history', severity: 'medium' },
  { text: 'Uses poor grammar or creates a sense of urgency', severity: 'low' },
  { text: 'Wants to ship items without proper verification', severity: 'high' },
  { text: 'Profile photos look fake or stolen', severity: 'medium' },
];

export default function SafetyTips() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-24 bg-obsidian overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="section-padding relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-gold" />
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-cream mb-6">
              Stay Safe on TradeHub
            </h1>
            <p className="text-xl text-warm-gray">
              Your Protection is Our Priority
            </p>
          </div>
        </div>
      </section>

      {/* For Buyers Section */}
      <section className="py-16 lg:py-24">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <span className="inline-block px-4 py-1.5 bg-blue-500/10 text-blue-600 text-sm font-semibold rounded-full mb-4">
                For Buyers
              </span>
              <h2 className="font-display text-3xl font-bold text-obsidian">
                10 Safety Tips for Buyers
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {buyerTips.map((tip, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-light-gray"
                >
                  <div className="w-6 h-6 bg-blue-500/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-blue-500" />
                  </div>
                  <span className="text-obsidian text-sm leading-relaxed">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* For Sellers Section */}
      <section className="py-16 lg:py-24 bg-light-gray/30">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <span className="inline-block px-4 py-1.5 bg-green-500/10 text-green-600 text-sm font-semibold rounded-full mb-4">
                For Sellers
              </span>
              <h2 className="font-display text-3xl font-bold text-obsidian">
                10 Safety Tips for Sellers
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {sellerTips.map((tip, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-light-gray"
                >
                  <div className="w-6 h-6 bg-green-500/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  </div>
                  <span className="text-obsidian text-sm leading-relaxed">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Red Flags Section */}
      <section className="py-16 lg:py-24">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <span className="inline-block px-4 py-1.5 bg-red-500/10 text-red-600 text-sm font-semibold rounded-full mb-4">
                Warning Signs
              </span>
              <h2 className="font-display text-3xl font-bold text-obsidian">
                Red Flags to Watch Out For
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {redFlags.map((flag, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-light-gray"
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      flag.severity === 'high'
                        ? 'bg-red-500/10'
                        : flag.severity === 'medium'
                        ? 'bg-amber-500/10'
                        : 'bg-yellow-500/10'
                    }`}
                  >
                    <AlertTriangle
                      className={`w-4 h-4 ${
                        flag.severity === 'high'
                          ? 'text-red-500'
                          : flag.severity === 'medium'
                          ? 'text-amber-500'
                          : 'text-yellow-500'
                      }`}
                    />
                  </div>
                  <div>
                    <span className="text-obsidian text-sm leading-relaxed">{flag.text}</span>
                    <span
                      className={`inline-block ml-2 px-2 py-0.5 text-[10px] font-semibold rounded-full ${
                        flag.severity === 'high'
                          ? 'bg-red-500/10 text-red-600'
                          : flag.severity === 'medium'
                          ? 'bg-amber-500/10 text-amber-600'
                          : 'bg-yellow-500/10 text-yellow-600'
                      }`}
                    >
                      {flag.severity.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Report Section */}
      <section className="py-16 lg:py-24 bg-obsidian">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-16 h-16 bg-gold/20 rounded-2xl flex items-center justify-center mb-6">
                  <UserX className="w-8 h-8 text-gold" />
                </div>
                <h2 className="font-display text-3xl font-bold text-cream mb-4">
                  Report a Problem
                </h2>
                <p className="text-warm-gray mb-6 leading-relaxed">
                  If you encounter suspicious activity, a scammer, or any safety concern, 
                  please report it immediately. Your report helps us keep the community safe.
                </p>
                <a
                  href={`mailto:${CONTACT.email}?subject=Safety Report`}
                >
                  <Button className="btn-accent gap-2">
                    <Mail className="w-4 h-4" />
                    Report an Issue
                  </Button>
                </a>
              </div>

              <div className="space-y-4">
                <div className="p-6 bg-white/10 rounded-2xl">
                  <div className="flex items-center gap-3 mb-3">
                    <Phone className="w-5 h-5 text-gold" />
                    <span className="text-cream font-medium">Emergency Contact</span>
                  </div>
                  <a href={CONTACT.phoneLink} className="text-2xl font-display font-bold text-gold hover:underline">
                    {CONTACT.phone}
                  </a>
                </div>

                <div className="p-6 bg-white/10 rounded-2xl">
                  <div className="flex items-center gap-3 mb-3">
                    <Mail className="w-5 h-5 text-gold" />
                    <span className="text-cream font-medium">Email Support</span>
                  </div>
                  <a href={`mailto:${CONTACT.email}`} className="text-lg text-gold hover:underline">
                    {CONTACT.email}
                  </a>
                </div>

                <div className="p-6 bg-white/10 rounded-2xl">
                  <div className="flex items-center gap-3 mb-3">
                    <MapPin className="w-5 h-5 text-gold" />
                    <span className="text-cream font-medium">Operating Cities</span>
                  </div>
                  <p className="text-warm-gray">Lagos, Abuja, Port Harcourt</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
