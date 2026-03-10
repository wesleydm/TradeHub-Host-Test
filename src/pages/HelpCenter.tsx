import { useState } from 'react';
import { Search, Mail, Phone, MessageCircle, ChevronDown, HelpCircle } from 'lucide-react';
import { CONTACT } from '@/lib/states';

const faqCategories = [
  {
    name: 'Getting Started',
    questions: [
      {
        q: 'How do I create an account?',
        a: 'Click the "Sign In" button in the top navigation, then select "Create Account". You\'ll need to provide your email address, phone number, and create a password. We\'ll send you a verification code to confirm your identity.',
      },
      {
        q: 'How do I post my first listing?',
        a: 'Click the "Post Ad" button in the navigation bar. Take clear photos of your item, write a detailed description including price and condition, select the appropriate category, and publish. Your listing will be live within minutes!',
      },
      {
        q: 'Is TradeHub free to use?',
        a: 'Yes! Basic listings are completely free. We also offer premium features like Boost, Featured Ads, and our Premium Seller Plan for sellers who want maximum visibility.',
      },
    ],
  },
  {
    name: 'Buying',
    questions: [
      {
        q: 'How do I contact a seller?',
        a: 'Click on any listing and you\'ll see a "Contact Seller" button. You can send a message through our secure chat system. Never share personal contact information until you\'re comfortable with the transaction.',
      },
      {
        q: 'Is it safe to buy on TradeHub?',
        a: 'TradeHub has multiple safety features including verified seller badges, AI fraud detection, and secure messaging. Always check the seller\'s verification status and reviews before making a purchase.',
      },
      {
        q: 'What if an item is not as described?',
        a: 'Contact the seller first to try to resolve the issue. If that doesn\'t work, you can report the listing to us at support@tradehub.ng. We take misrepresentation seriously and will investigate all reports.',
      },
    ],
  },
  {
    name: 'Selling',
    questions: [
      {
        q: 'How do I boost my listing?',
        a: 'Go to "My Listings" in your dashboard, find the listing you want to boost, and click the "Boost" button. You can choose from different boost packages starting at ₦500.',
      },
      {
        q: 'What are the Premium Plan benefits?',
        a: 'Our Premium Plan (₦9,900/month) includes unlimited listings, priority placement in search results, featured ad credits, advanced analytics, and priority customer support.',
      },
      {
        q: 'How do I get verified?',
        a: 'Go to your profile settings and click "Get Verified". You\'ll need to upload a valid ID (National ID, Driver\'s License, or International Passport) and verify your phone number. Verification typically takes 24-48 hours.',
      },
    ],
  },
  {
    name: 'Payments',
    questions: [
      {
        q: 'What payment methods are accepted?',
        a: 'TradeHub supports multiple payment methods including Paystack, Flutterwave, bank transfers, and OPay. For premium features, you can pay with card, bank transfer, or mobile money.',
      },
      {
        q: 'How do I pay via OPay?',
        a: 'You can pay via OPay using account number: 9018214632. Simply open your OPay app, select "Transfer", enter the account number, and complete the payment.',
      },
      {
        q: 'How long does payment take?',
        a: 'Card and mobile money payments are instant. Bank transfers may take 1-2 business hours to reflect. Once payment is confirmed, your premium features are activated immediately.',
      },
    ],
  },
  {
    name: 'Safety',
    questions: [
      {
        q: 'How does TradeHub prevent fraud?',
        a: 'We use AI-powered fraud detection that analyzes listings, user behavior, and transaction patterns. We also verify sellers, monitor messages for suspicious activity, and provide safety tips for all users.',
      },
      {
        q: 'What should I never share online?',
        a: 'Never share your BVN, bank passwords, ATM PIN, or full card details. TradeHub will never ask for these. Also avoid sharing your home address until you\'re meeting a verified buyer/seller.',
      },
      {
        q: 'How do I report a scammer?',
        a: 'Click the "Report" button on any listing or user profile, or email us directly at 1wesleydm@gmail.com with details of the incident. Include screenshots if possible. We investigate all reports within 24 hours.',
      },
    ],
  },
];

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredCategories = faqCategories.map((cat) => ({
    ...cat,
    questions: cat.questions.filter(
      (q) =>
        q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((cat) => cat.questions.length > 0);

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-24 bg-obsidian overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="section-padding relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold text-sm font-semibold rounded-full mb-6">
              Help Center
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-cream mb-6">
              How Can We Help?
            </h1>
            <p className="text-warm-gray mb-8">
              Search our knowledge base or browse categories below
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray" />
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl text-obsidian placeholder:text-warm-gray focus:outline-none focus:ring-2 focus:ring-gold"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24">
        <div className="section-padding">
          <div className="max-w-3xl mx-auto">
            {searchQuery && filteredCategories.length === 0 && (
              <div className="text-center py-12">
                <HelpCircle className="w-16 h-16 text-warm-gray mx-auto mb-4" />
                <p className="text-warm-gray">No results found for "{searchQuery}"</p>
              </div>
            )}

            {filteredCategories.map((category) => (
              <div key={category.name} className="mb-10">
                <h2 className="font-display text-xl font-bold text-obsidian mb-4">
                  {category.name}
                </h2>
                <div className="space-y-3">
                  {category.questions.map((item, idx) => {
                    const key = `${category.name}-${idx}`;
                    const isOpen = openItems[key];
                    return (
                      <div
                        key={key}
                        className="bg-white rounded-2xl border border-light-gray overflow-hidden"
                      >
                        <button
                          onClick={() => toggleItem(key)}
                          className="w-full flex items-center justify-between p-5 text-left hover:bg-light-gray/30 transition-colors"
                        >
                          <span className="font-medium text-obsidian pr-4">{item.q}</span>
                          <ChevronDown
                            className={`w-5 h-5 text-warm-gray flex-shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-5">
                            <p className="text-warm-gray leading-relaxed">{item.a}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support Section */}
      <section className="py-16 lg:py-24 bg-obsidian">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-cream mb-4">
                Still Need Help?
              </h2>
              <p className="text-warm-gray">
                Our support team is available to assist you
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex flex-col items-center p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition-all"
              >
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6 text-gold" />
                </div>
                <span className="text-cream font-medium mb-1">Email Us</span>
                <span className="text-warm-gray text-sm">{CONTACT.email}</span>
              </a>

              <a
                href={CONTACT.phoneLink}
                className="flex flex-col items-center p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition-all"
              >
                <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-gold" />
                </div>
                <span className="text-cream font-medium mb-1">Call Us</span>
                <span className="text-warm-gray text-sm">{CONTACT.phone}</span>
              </a>

              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition-all"
              >
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-4">
                  <MessageCircle className="w-6 h-6 text-green-500" />
                </div>
                <span className="text-cream font-medium mb-1">WhatsApp</span>
                <span className="text-warm-gray text-sm">Chat Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
