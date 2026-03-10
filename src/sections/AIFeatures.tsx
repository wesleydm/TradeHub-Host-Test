import { useState, useEffect } from 'react';
import { 
  Brain, 
  Sparkles, 
  TrendingUp, 
  Search, 
  ShieldAlert, 
  Tag,
  MessageSquare,
  Zap,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const aiFeatures = [
  {
    icon: Brain,
    title: 'Smart Recommendations',
    description: 'Our AI analyzes your browsing patterns, saved items, and search history to surface listings you\'ll love.',
    stat: '35%',
    statLabel: 'Better Matches',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: TrendingUp,
    title: 'Price Intelligence',
    description: 'Get real-time price suggestions based on market data, historical trends, and comparable listings.',
    stat: '94%',
    statLabel: 'Accuracy',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: ShieldAlert,
    title: 'Fraud Detection',
    description: 'Machine learning models scan every listing for suspicious patterns, protecting you from scams.',
    stat: '99.7%',
    statLabel: 'Threats Blocked',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: Search,
    title: 'Visual Search',
    description: 'Upload a photo and find similar items instantly. Our computer vision understands what you want.',
    stat: '< 1s',
    statLabel: 'Response Time',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Tag,
    title: 'Auto-Categorization',
    description: 'AI automatically categorizes listings from photos and descriptions, ensuring perfect organization.',
    stat: '98%',
    statLabel: 'Precision',
    color: 'from-amber-500 to-yellow-500',
  },
  {
    icon: MessageSquare,
    title: 'Smart Replies',
    description: 'Get AI-suggested responses to buyer inquiries, helping you close deals faster.',
    stat: '3x',
    statLabel: 'Faster Response',
    color: 'from-indigo-500 to-violet-500',
  },
];

const demoMessages = [
  { type: 'buyer', text: 'Is this iPhone still available?' },
  { type: 'ai', text: 'Yes, it\'s available! Would you like to schedule a viewing?' },
  { type: 'buyer', text: 'Can you do ₦1,100,000?' },
  { type: 'ai', text: 'I can offer ₦1,200,000. That\'s the best price for this condition.' },
];

export default function AIFeatures() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % aiFeatures.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleMessages((prev) => (prev < demoMessages.length ? prev + 1 : 0));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 lg:py-32 bg-obsidian relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="section-padding relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold/20 text-gold text-sm font-semibold rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            Powered by AI
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-4">
            Intelligence That
            <span className="text-gradient"> Works For You</span>
          </h2>
          <p className="text-warm-gray text-lg">
            TradeHub isn't just a marketplace — it's an AI-powered platform that learns, 
            adapts, and protects. Experience the future of commerce.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Features List */}
          <div className="space-y-4">
            {aiFeatures.map((feature, index) => (
              <div
                key={feature.title}
                onClick={() => setActiveFeature(index)}
                className={`p-5 rounded-2xl cursor-pointer transition-all duration-500 ${
                  activeFeature === index
                    ? 'bg-white/10 border border-gold/30'
                    : 'bg-white/5 border border-transparent hover:bg-white/10'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center flex-shrink-0`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-display text-lg font-bold text-cream">
                        {feature.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-gold font-bold">{feature.stat}</span>
                        <span className="text-xs text-warm-gray">{feature.statLabel}</span>
                      </div>
                    </div>
                    <p className={`text-sm text-warm-gray transition-all duration-300 ${
                      activeFeature === index ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                    }`}>
                      {feature.description}
                    </p>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-warm-gray transition-transform duration-300 ${
                    activeFeature === index ? 'rotate-90 text-gold' : ''
                  }`} />
                </div>
              </div>
            ))}
          </div>

          {/* Demo Area */}
          <div className="lg:sticky lg:top-32">
            {/* Chat Demo */}
            <div className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-6 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-gold to-amber-500 rounded-full flex items-center justify-center">
                  <Brain className="w-5 h-5 text-obsidian" />
                </div>
                <div>
                  <h4 className="font-semibold text-cream">TradeHub AI Assistant</h4>
                  <p className="text-xs text-warm-gray flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Online
                  </p>
                </div>
              </div>

              <div className="space-y-3 min-h-[200px]">
                {demoMessages.slice(0, visibleMessages).map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.type === 'buyer' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm ${
                        msg.type === 'buyer'
                          ? 'bg-gold text-obsidian rounded-br-md'
                          : 'bg-white/10 text-cream rounded-bl-md'
                      }`}
                    >
                      {msg.type === 'ai' && (
                        <Sparkles className="w-3 h-3 inline mr-1 text-gold" />
                      )}
                      {msg.text}
                    </div>
                  </div>
                ))}
                {visibleMessages < demoMessages.length && (
                  <div className="flex justify-start">
                    <div className="bg-white/10 px-4 py-3 rounded-2xl rounded-bl-md">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-gold rounded-full animate-bounce" />
                        <span className="w-2 h-2 bg-gold rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <span className="w-2 h-2 bg-gold rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* AI Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: '10M+', label: 'AI Predictions/Day' },
                { value: '< 100ms', label: 'Response Time' },
                { value: '24/7', label: 'AI Monitoring' },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="font-display text-xl font-bold text-gold mb-1">{stat.value}</div>
                  <div className="text-xs text-warm-gray">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Button className="btn-accent gap-2 px-8 py-4 text-base">
            <Zap className="w-5 h-5" />
            Experience AI-Powered Trading
          </Button>
        </div>
      </div>
    </section>
  );
}
