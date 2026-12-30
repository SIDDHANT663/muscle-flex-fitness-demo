import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { type BookingTypeId } from './data/siteData';
import { BrandPreloader } from './components/BrandPreloader';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { CheckoutModal } from './components/CheckoutModal';
import { HomePage } from './pages/HomePage';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingType, setBookingType] = useState<BookingTypeId>('free-trial');

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutPlanId, setCheckoutPlanId] = useState<string>('annual');

  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const handleOpenBooking = (type: BookingTypeId = 'free-trial') => {
    setCheckoutOpen(false);
    setBookingType(type);
    setBookingOpen(true);
  };

  const handleSelectPlan = (planId: string) => {
    setBookingOpen(false);
    setCheckoutPlanId(planId);
    setCheckoutOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#171717] text-[#F5F2EA] selection:bg-[#E9DFC6] selection:text-[#171717]">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <BrandPreloader />

        <Navbar onOpenBooking={handleOpenBooking} />

        <main className="flex-1">
          <HomePage
            onOpenBooking={handleOpenBooking}
            onSelectPlan={handleSelectPlan}
          />
        </main>

        <Footer />

        <BookingModal
          isOpen={bookingOpen}
          initialType={bookingType}
          onClose={() => setBookingOpen(false)}
        />

        <CheckoutModal
          isOpen={checkoutOpen}
          planId={checkoutPlanId}
          onClose={() => setCheckoutOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
