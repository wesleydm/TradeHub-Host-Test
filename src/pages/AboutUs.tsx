import { Shield, Lightbulb, Users, Award, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { CONTACT } from '@/lib/states';

const values = [
  {
    icon: Shield,
    title: 'Trust First',
    description: 'Every feature we build, every decision we make, starts with one question: does this make our users safer? Trust is not a feature — it is the product.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation for Africa',
    description: 'We do not copy Silicon Valley solutions and force them onto Nigerian problems. We build for our realities — our connectivity, our payment systems, our languages, our culture.',
  },
  {
    icon: Users,
    title: 'Radical Inclusion',
    description: 'TradeHub must work for every Nigerian. The trader using a budget Android phone on 2G in Kano has the same right to a great marketplace experience as the tech professional in Lekki.',
  },
  {
    icon: Award,
    title: 'Uncompromising Excellence',
    description: 'We hold our product to an international standard. If it would not pass muster at the world\'s best technology companies, it does not ship.',
  },
];

const team = [
  {
    role: 'Founder & CEO',
    name: 'Wesley D.M',
    description: 'Visionary leader driving TradeHub\'s mission to transform commerce in Africa.',
  },
  {
    role: 'Head of Technology',
    name: 'Coming Soon',
    description: 'Leading our engineering team to build world-class marketplace infrastructure.',
  },
  {
    role: 'Head of Operations',
    name: 'Coming Soon',
    description: 'Ensuring seamless operations and exceptional user experience across Nigeria.',
  },
];

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 bg-obsidian overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold rounded-full blur-3xl" />
        </div>
        <div className="section-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold text-sm font-semibold rounded-full mb-6">
              About TradeHub
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-cream mb-6">
              Built in Africa.
              <span className="text-gradient block mt-2">Engineered for the World.</span>
            </h1>
            <p className="text-xl text-warm-gray max-w-2xl mx-auto leading-relaxed">
              TradeHub is Nigeria's most advanced, AI-powered marketplace — designed from the ground up 
              for the Nigerian experience, and built to the standard of the world's best technology companies.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 lg:py-32">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-1.5 bg-gold/10 text-gold text-sm font-semibold rounded-full mb-4">
                  Our Story
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian mb-6">
                  Born from a Simple Frustration
                </h2>
                <div className="space-y-4 text-warm-gray leading-relaxed">
                  <p>
                    TradeHub was born from a simple frustration: buying and selling in Nigeria should not be difficult, dangerous, or dishonest.
                  </p>
                  <p>
                    Too many Nigerians have lost money to scammers on classifieds platforms. Too many sellers have struggled to reach buyers beyond their neighbourhood. Too many transactions have collapsed because of distrust. We decided to build something better.
                  </p>
                  <p>
                    TradeHub launched with a clear mission: to create a marketplace where every Nigerian — from the trader in Aba Market to the tech entrepreneur in Victoria Island — can buy and sell with total confidence. We built AI-powered fraud detection from day one. We built seller verification before we built anything else. We built for trust, because trust is the foundation that every marketplace runs on.
                  </p>
                  <p>
                    We started in Lagos, Abuja, and Port Harcourt. We are building toward every town and city in Nigeria. And after Nigeria, we are building for Africa.
                  </p>
                  <p className="text-obsidian font-semibold">
                    This is not just a marketplace. This is economic infrastructure for a continent.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-gold/20 to-gold/5 rounded-3xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-obsidian rounded-3xl flex items-center justify-center mx-auto mb-6">
                      <span className="text-gold font-display font-bold text-6xl">T</span>
                    </div>
                    <p className="font-display text-2xl font-bold text-obsidian">TradeHub</p>
                    <p className="text-warm-gray">Since 2024</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 lg:py-32 bg-obsidian">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold text-sm font-semibold rounded-full mb-4">
              Our Mission
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-6">
              Making Commerce Safe, Intelligent, and Accessible
            </h2>
            <p className="text-xl text-warm-gray leading-relaxed">
              To make buying and selling in Nigeria safe, intelligent, and accessible to every Nigerian — 
              from the student selling a phone, to the business importing vehicles, to the family buying their first home.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-gold/10 text-gold text-sm font-semibold rounded-full mb-4">
                Our Values
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsibold">
                What We Stand For
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="p-8 bg-white rounded-3xl border border-light-gray hover:border-gold/30 hover:shadow-premium transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center mb-6">
                    <value.icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-obsidian mb-3">
                    {value.title}
                  </h3>
                  <p className="text-warm-gray leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-32 bg-light-gray/30">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-gold/10 text-gold text-sm font-semibold rounded-full mb-4">
                Our Team
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian">
                Meet the People Behind TradeHub
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {team.map((member) => (
                <div
                  key={member.role}
                  className="text-center p-8 bg-white rounded-3xl border border-light-gray hover:border-gold/30 hover:shadow-premium transition-all duration-300"
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-gold/30 to-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-3xl font-display font-bold text-obsidian">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-obsidian mb-1">
                    {member.name}
                  </h3>
                  <p className="text-gold font-medium text-sm mb-3">{member.role}</p>
                  <p className="text-warm-gray text-sm">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 lg:py-32">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="bg-obsidian rounded-3xl p-8 lg:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold/20 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="text-center mb-10">
                  <span className="inline-block px-4 py-1.5 bg-gold/20 text-gold text-sm font-semibold rounded-full mb-4">
                    Contact Us
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-cream mb-4">
                    Get in Touch
                  </h2>
                  <p className="text-warm-gray">
                    We love hearing from our community. Whether you have a question, a partnership proposal, or feedback — reach out.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-all"
                  >
                    <div className="w-10 h-10 bg-gold/20 rounded-xl flex items-center justify-center">
                      <Mail className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-xs text-warm-gray">Email</p>
                      <p className="text-sm text-cream font-medium">{CONTACT.email}</p>
                    </div>
                  </a>

                  <a
                    href={CONTACT.phoneLink}
                    className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-all"
                  >
                    <div className="w-10 h-10 bg-gold/20 rounded-xl flex items-center justify-center">
                      <Phone className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-xs text-warm-gray">Phone</p>
                      <p className="text-sm text-cream font-medium">{CONTACT.phone}</p>
                    </div>
                  </a>

                  <a
                    href={CONTACT.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-all"
                  >
                    <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-green-500" />
                    </div>
                    <div>
                      <p className="text-xs text-warm-gray">WhatsApp</p>
                      <p className="text-sm text-cream font-medium">Chat Now</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl">
                    <div className="w-10 h-10 bg-gold/20 rounded-xl flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-xs text-warm-gray">Location</p>
                      <p className="text-sm text-cream font-medium">Lagos, Abuja, PH</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
