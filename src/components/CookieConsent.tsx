import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-obsidian border-t border-white/10 p-4 lg:p-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-cream text-sm lg:text-base">
            We use cookies to enhance your experience on TradeHub. By continuing to use our site, 
            you agree to our{' '}
            <a href="/cookies" className="text-gold hover:underline">
              Cookie Policy
            </a>
            .
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={handleDecline}
            className="border-cream/30 text-cream hover:bg-cream/10"
          >
            Decline
          </Button>
          <Button onClick={handleAccept} className="btn-accent">
            Accept All
          </Button>
        </div>
        <button
          onClick={handleDecline}
          className="lg:hidden absolute top-2 right-2 text-cream/50 hover:text-cream"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
