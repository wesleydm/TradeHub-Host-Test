import { Briefcase, MapPin, Clock, Heart, Zap, TrendingUp, Users, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CONTACT } from '@/lib/states';

const openRoles = [
  {
    title: 'Frontend Engineer',
    location: 'Lagos / Remote',
    type: 'Full-time',
    description: 'Build beautiful, performant user interfaces using React, TypeScript, and Tailwind CSS.',
    requirements: ['3+ years React experience', 'TypeScript proficiency', 'UI/UX sensibility'],
  },
  {
    title: 'Customer Support Officer',
    location: 'Lagos',
    type: 'Full-time',
    description: 'Help our users have the best experience on TradeHub through excellent support.',
    requirements: ['Excellent communication skills', 'Problem-solving mindset', 'Patience and empathy'],
  },
  {
    title: 'Sales & Partnerships Manager',
    location: 'Lagos / Abuja',
    type: 'Full-time',
    description: 'Build relationships with sellers and partners to grow the TradeHub ecosystem.',
    requirements: ['Sales experience', 'Relationship building', 'Strategic thinking'],
  },
];

const benefits = [
  {
    icon: Zap,
    title: 'Flexible Work',
    description: 'Remote-friendly with flexible hours. Work where you\'re most productive.',
  },
  {
    icon: Heart,
    title: 'Competitive Pay',
    description: 'Above-market salaries with performance bonuses and equity options.',
  },
  {
    icon: TrendingUp,
    title: 'Growth Opportunities',
    description: 'Clear career paths with learning budgets and mentorship programs.',
  },
  {
    icon: Users,
    title: 'Mission-Driven Team',
    description: 'Work with passionate people building something that matters for Africa.',
  },
];

export default function Careers() {
  const applyLink = (role: string) => 
    `mailto:${CONTACT.email}?subject=Application: ${encodeURIComponent(role)}`;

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
              Join Our Team
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-cream mb-6">
              Join the Team Building
              <span className="text-gradient block mt-2">Africa's Future Marketplace</span>
            </h1>
            <p className="text-xl text-warm-gray max-w-2xl mx-auto leading-relaxed">
              We're building economic infrastructure for a continent. Join us and help shape 
              the future of commerce in Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Open Roles Section */}
      <section className="py-20 lg:py-32">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-gold/10 text-gold text-sm font-semibold rounded-full mb-4">
                Open Positions
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian">
                Current Opportunities
              </h2>
            </div>

            <div className="space-y-6">
              {openRoles.map((role) => (
                <div
                  key={role.title}
                  className="p-6 lg:p-8 bg-white rounded-3xl border border-light-gray hover:border-gold/30 hover:shadow-premium transition-all duration-300"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-obsidian mb-2">
                        {role.title}
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        <span className="flex items-center gap-1 text-sm text-warm-gray">
                          <MapPin className="w-4 h-4" />
                          {role.location}
                        </span>
                        <span className="flex items-center gap-1 text-sm text-warm-gray">
                          <Clock className="w-4 h-4" />
                          {role.type}
                        </span>
                      </div>
                    </div>
                    <a href={applyLink(role.title)}>
                      <Button className="btn-primary">Apply Now</Button>
                    </a>
                  </div>
                  <p className="text-warm-gray mb-4">{role.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {role.requirements.map((req) => (
                      <span
                        key={req}
                        className="px-3 py-1 bg-light-gray/50 rounded-full text-sm text-obsidian"
                      >
                        {req}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Don't see your role */}
            <div className="mt-12 p-8 bg-obsidian rounded-3xl text-center">
              <Briefcase className="w-12 h-12 text-gold mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-cream mb-2">
                Don't See Your Role?
              </h3>
              <p className="text-warm-gray mb-6">
                We're always looking for talented people. Send us your CV and tell us what you'd bring to the team.
              </p>
              <a href={`mailto:${CONTACT.email}?subject=General Application`}>
                <Button className="btn-accent gap-2">
                  <Mail className="w-4 h-4" />
                  Send Your CV
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 lg:py-32 bg-light-gray/30">
        <div className="section-padding">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-gold/10 text-gold text-sm font-semibold rounded-full mb-4">
                Why Join Us
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian">
                Benefits & Perks
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="p-6 bg-white rounded-3xl border border-light-gray hover:border-gold/30 hover:shadow-premium transition-all duration-300 text-center"
                >
                  <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-obsidian mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-warm-gray text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
