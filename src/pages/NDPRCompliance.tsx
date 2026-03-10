import { Mail, Phone, Shield, CheckCircle } from 'lucide-react';
import { CONTACT } from '@/lib/states';

const dataSubjectRights = [
  {
    title: 'Right to be Informed',
    description: 'You have the right to know what data we collect and why',
  },
  {
    title: 'Right of Access',
    description: 'You may request a copy of all personal data we hold about you',
  },
  {
    title: 'Right to Rectification',
    description: 'You may request correction of inaccurate personal data',
  },
  {
    title: 'Right to Erasure',
    description: 'You may request deletion of your data, subject to legal retention requirements',
  },
  {
    title: 'Right to Restriction',
    description: 'You may request we limit processing of your data in certain circumstances',
  },
  {
    title: 'Right to Data Portability',
    description: 'You may request your data in a structured, machine-readable format',
  },
  {
    title: 'Right to Object',
    description: 'You may object to processing for marketing or profiling purposes',
  },
];

export default function NDPRCompliance() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-20 bg-obsidian">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 bg-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-gold" />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-4">
              NDPR Compliance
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
              Our Commitment
            </h2>
            <p className="text-warm-gray leading-relaxed">
              TradeHub Nigeria is fully committed to compliance with the{' '}
              <strong>Nigeria Data Protection Regulation (NDPR) 2019</strong> issued by the National 
              Information Technology Development Agency (NITDA), and the{' '}
              <strong>Nigeria Data Protection Act (NDPA) 2023</strong> signed into law by the Federal 
              Republic of Nigeria.
            </p>
            <p className="text-warm-gray leading-relaxed mt-4">
              We treat the personal data of every Nigerian user with the highest standard of care, 
              transparency, and respect.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              Legal Basis for Processing
            </h2>
            <p className="text-warm-gray leading-relaxed mb-4">
              TradeHub processes personal data on the following legal bases as defined under the NDPR and NDPA:
            </p>
            <ul className="list-disc list-inside text-warm-gray space-y-2 ml-4">
              <li>
                <strong>Consent</strong> — where you have given clear, informed consent (e.g. marketing communications)
              </li>
              <li>
                <strong>Contract Performance</strong> — processing necessary to provide the marketplace service you signed up for
              </li>
              <li>
                <strong>Legal Obligation</strong> — where processing is required by Nigerian law or regulatory authority
              </li>
              <li>
                <strong>Legitimate Interests</strong> — where processing serves our legitimate business interests without overriding your rights
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-6">
              Data Subject Rights Under NDPR/NDPA
            </h2>
            <p className="text-warm-gray leading-relaxed mb-6">
              As a Nigerian data subject, you are entitled to the following rights, which TradeHub fully honours:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {dataSubjectRights.map((right) => (
                <div
                  key={right.title}
                  className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-light-gray"
                >
                  <div className="w-6 h-6 bg-green-500/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-obsidian text-sm">{right.title}</h4>
                    <p className="text-warm-gray text-xs mt-1">{right.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              How to Exercise Your Rights
            </h2>
            <p className="text-warm-gray leading-relaxed mb-4">
              Submit all data subject requests to our Data Protection Officer:
            </p>
            <div className="p-6 bg-obsidian rounded-2xl">
              <ul className="space-y-3 text-cream">
                <li>
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${CONTACT.email}`} className="text-gold hover:underline">
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <strong>Phone:</strong>{' '}
                  <a href={CONTACT.phoneLink} className="text-gold hover:underline">
                    {CONTACT.phone}
                  </a>
                </li>
                <li>
                  <strong>Subject line:</strong> 'NDPR Data Request — [Your Name]'
                </li>
              </ul>
            </div>
            <p className="text-warm-gray leading-relaxed mt-4">
              We will acknowledge your request within <strong>72 hours</strong> and respond fully within{' '}
              <strong>30 days</strong> as required by the NDPA 2023.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              Data Breach Notification
            </h2>
            <p className="text-warm-gray leading-relaxed">
              In the event of a personal data breach that poses a risk to your rights and freedoms, 
              TradeHub will notify you and the Nigeria Data Protection Commission (NDPC) within{' '}
              <strong>72 hours</strong> of becoming aware of the breach, in accordance with Section 40 
              of the NDPA 2023.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              Cross-Border Data Transfers
            </h2>
            <p className="text-warm-gray leading-relaxed">
              Some of TradeHub's infrastructure (cloud hosting on AWS) is located outside Nigeria. 
              Any transfer of personal data outside Nigeria is conducted only where the destination 
              country provides adequate data protection, or where appropriate safeguards (standard 
              contractual clauses) are in place, in accordance with NDPR Article 2.11.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-obsidian mb-4">
              Contact Our Data Protection Officer
            </h2>
            <p className="text-warm-gray leading-relaxed mb-6">
              For all privacy, data protection, and NDPR/NDPA matters:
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
