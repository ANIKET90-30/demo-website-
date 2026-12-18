import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProgramsAndTimings } from './components/ProgramsAndTimings';
import { PlansAndProof } from './components/PlansAndProof';
import { BookingSection } from './components/BookingSection';
import { PaymentModal } from './components/PaymentModal';
import { LocationAndFooter } from './components/LocationAndFooter';
import {
  BATCH_TIMINGS,
  SUBSCRIPTION_PLANS,
  getNextOpenDateIso,
  type BatchSlot,
  type BookingKind,
  type GymBooking,
  type PaymentMethod,
  type SubscriptionPlan,
} from './data/gymData';

const STORAGE_KEY = 'fitcore_studio_bookings_v1';

function loadSavedBookings(): GymBooking[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [bookingKind, setBookingKind] = useState<BookingKind>('trial');
  const [selectedPlanId, setSelectedPlanId] = useState<string>(SUBSCRIPTION_PLANS[1].id);
  const [includePtAddon, setIncludePtAddon] = useState<boolean>(false);
  const [selectedBatchId, setSelectedBatchId] = useState<string>(BATCH_TIMINGS[4].id);
  const [preferredDate, setPreferredDate] = useState<string>(() => getNextOpenDateIso());
  const [bookings, setBookings] = useState<GymBooking[]>(() => loadSavedBookings());
  const [activePaymentBookingId, setActivePaymentBookingId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleReserveBatch = (batch: BatchSlot) => {
    setSelectedBatchId(batch.id);
    scrollToSection('booking');
  };

  const handleSelectPlanForCheckout = (plan: SubscriptionPlan) => {
    setSelectedPlanId(plan.id);
    setBookingKind('subscription');
    scrollToSection('booking');
  };

  const handleCreateBooking = (booking: GymBooking, openCheckout: boolean) => {
    setBookings((prev) => [booking, ...prev].slice(0, 12));
    if (openCheckout) {
      setActivePaymentBookingId(booking.id);
    }
  };

  const handlePaymentSuccess = (
    bookingId: string,
    method: PaymentMethod,
    transactionId: string
  ) => {
    setBookings((prev) =>
      prev.map((item) =>
        item.id === bookingId
          ? {
              ...item,
              paymentStatus: 'paid',
              paymentMethod: method,
              transactionId,
            }
          : item
      )
    );
  };

  const activePaymentBooking =
    bookings.find((b) => b.id === activePaymentBookingId) || null;

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#F4F4F5]">
      <Header onBookClick={() => scrollToSection('booking')} />

      <main>
        <HeroSection
          onBookTrial={() => {
            setBookingKind('trial');
            scrollToSection('booking');
          }}
          onExplorePlans={() => scrollToSection('plans')}
        />

        <ProgramsAndTimings
          selectedBatchId={selectedBatchId}
          onReserveBatch={handleReserveBatch}
        />

        <PlansAndProof
          selectedPlanId={selectedPlanId}
          includePtAddon={includePtAddon}
          onTogglePtAddon={setIncludePtAddon}
          onSelectPlanForCheckout={handleSelectPlanForCheckout}
        />

        <BookingSection
          bookingKind={bookingKind}
          onBookingKindChange={setBookingKind}
          selectedPlanId={selectedPlanId}
          onSelectPlanId={setSelectedPlanId}
          includePtAddon={includePtAddon}
          onTogglePtAddon={setIncludePtAddon}
          selectedBatchId={selectedBatchId}
          onSelectBatchId={setSelectedBatchId}
          preferredDate={preferredDate}
          onPreferredDateChange={setPreferredDate}
          bookings={bookings}
          onCreateBooking={handleCreateBooking}
          onOpenCheckoutForBooking={(b) => setActivePaymentBookingId(b.id)}
          onClearHistory={() => setBookings([])}
        />

        <LocationAndFooter />
      </main>

      <PaymentModal
        booking={activePaymentBooking}
        onClose={() => setActivePaymentBookingId(null)}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
