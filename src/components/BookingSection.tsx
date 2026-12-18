import { useMemo, useState, type FormEvent, type MouseEvent } from 'react';
import {
  MessageCircle,
  CreditCard,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  Trash2,
  Receipt,
} from 'lucide-react';
import {
  BATCH_TIMINGS,
  DAY_PASS_PRICE_INR,
  PT_ADDON_PRICE_INR,
  PT_TRIAL_PRICE_INR,
  STUDIO_INFO,
  SUBSCRIPTION_PLANS,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  formatInr,
  generateBookingRef,
  isSundayDate,
  type BookingKind,
  type GymBooking,
} from '../data/gymData';

interface BookingSectionProps {
  bookingKind: BookingKind;
  onBookingKindChange: (kind: BookingKind) => void;
  selectedPlanId: string;
  onSelectPlanId: (planId: string) => void;
  includePtAddon: boolean;
  onTogglePtAddon: (enabled: boolean) => void;
  selectedBatchId: string;
  onSelectBatchId: (batchId: string) => void;
  preferredDate: string;
  onPreferredDateChange: (dateIso: string) => void;
  bookings: GymBooking[];
  onCreateBooking: (booking: GymBooking, openCheckout: boolean) => void;
  onOpenCheckoutForBooking: (booking: GymBooking) => void;
  onClearHistory: () => void;
}

const GOALS = [
  'Muscle Gain & Strength',
  'Fat Loss & Conditioning',
  'General Fitness & Stamina',
  'Athletic Performance',
];

export function BookingSection({
  bookingKind,
  onBookingKindChange,
  selectedPlanId,
  onSelectPlanId,
  includePtAddon,
  onTogglePtAddon,
  selectedBatchId,
  onSelectBatchId,
  preferredDate,
  onPreferredDateChange,
  bookings,
  onCreateBooking,
  onOpenCheckoutForBooking,
  onClearHistory,
}: BookingSectionProps) {
  const [memberName, setMemberName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState(GOALS[0]);
  const [formError, setFormError] = useState('');
  const [copiedSlip, setCopiedSlip] = useState(false);
  const [latestNotice, setLatestNotice] = useState('');

  const selectedPlan = useMemo(
    () =>
      SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) || SUBSCRIPTION_PLANS[1],
    [selectedPlanId]
  );

  const selectedBatch = useMemo(
    () => BATCH_TIMINGS.find((b) => b.id === selectedBatchId) || BATCH_TIMINGS[0],
    [selectedBatchId]
  );

  const computedSummary = useMemo(() => {
    if (bookingKind === 'trial') {
      return {
        title: '1-Day Guided Trial Pass',
        amountInr: 0,
      };
    }
    if (bookingKind === 'day-pass') {
      return {
        title: 'Single Day Drop-In Pass',
        amountInr: DAY_PASS_PRICE_INR,
      };
    }
    if (bookingKind === 'pt-session') {
      return {
        title: '1-on-1 Personal Coaching Assessment',
        amountInr: PT_TRIAL_PRICE_INR,
      };
    }
    const ptCost = includePtAddon ? PT_ADDON_PRICE_INR * selectedPlan.months : 0;
    return {
      title: `${selectedPlan.name} (${selectedPlan.durationLabel})${
        includePtAddon ? ' + Personal Coaching' : ''
      }`,
      amountInr: selectedPlan.priceInr + ptCost,
    };
  }, [bookingKind, selectedPlan, includePtAddon]);

  const sundaySelected = isSundayDate(preferredDate);

  const liveWhatsappMessage = useMemo(
    () =>
      buildWhatsAppMessage({
        memberName: memberName.trim() || 'Prospective Member',
        phone: phone.trim() || 'Will confirm on chat',
        itemTitle: computedSummary.title,
        preferredDate,
        batchLabel: `${selectedBatch.timeRange} (${selectedBatch.label})`,
        goal,
        amountInr: computedSummary.amountInr,
        paymentStatus: computedSummary.amountInr === 0 ? 'free' : 'pending',
      }),
    [memberName, phone, computedSummary, preferredDate, selectedBatch, goal]
  );

  const liveWhatsappUrl = useMemo(
    () => buildWhatsAppUrl(liveWhatsappMessage),
    [liveWhatsappMessage]
  );

  const validateForm = (): boolean => {
    setFormError('');
    setLatestNotice('');

    if (memberName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return false;
    }

    const cleanedPhone = phone.replace(/\D/g, '');
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile / WhatsApp number.');
      return false;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address or leave the email field empty.');
      return false;
    }

    if (!preferredDate) {
      setFormError('Please select a preferred start or session date.');
      return false;
    }

    if (sundaySelected) {
      setFormError('FitCore Studio is closed on Sundays. Please pick Monday through Saturday.');
      return false;
    }

    return true;
  };

  const buildNewBooking = (channel: 'online' | 'whatsapp'): GymBooking => {
    const cleanedPhone = phone.replace(/\D/g, '').slice(-10);
    return {
      id: generateBookingRef(),
      createdAt: new Date().toISOString(),
      kind: bookingKind,
      itemTitle: computedSummary.title,
      amountInr: computedSummary.amountInr,
      memberName: memberName.trim(),
      phone: `+91 ${cleanedPhone}`,
      email: email.trim() || undefined,
      preferredDate,
      batchId: selectedBatch.id,
      batchLabel: `${selectedBatch.timeRange} · ${selectedBatch.label}`,
      goal,
      includePtAddon: bookingKind === 'subscription' ? includePtAddon : false,
      paymentStatus: computedSummary.amountInr === 0 ? 'free' : 'pending',
      channel,
    };
  };

  const handlePrimarySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newBooking = buildNewBooking('online');
    const shouldOpenPayment = newBooking.amountInr > 0;
    onCreateBooking(newBooking, shouldOpenPayment);
    if (!shouldOpenPayment) {
      setLatestNotice(
        `Trial pass ${newBooking.id} confirmed for ${newBooking.preferredDate} (${selectedBatch.timeRange}).`
      );
    }
  };

  const handleCopySlip = async () => {
    try {
      await navigator.clipboard.writeText(liveWhatsappMessage);
      setCopiedSlip(true);
      window.setTimeout(() => setCopiedSlip(false), 2000);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  const handleSaveWhatsappBooking = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!validateForm()) {
      e.preventDefault();
      return;
    }
    const newBooking = buildNewBooking('whatsapp');
    onCreateBooking(newBooking, false);
    setLatestNotice(
      `Booking ${newBooking.id} saved and ready for WhatsApp confirmation.`
    );
  };

  return (
    <section id="booking" className="border-b border-white/10 bg-[#0A0B0D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#F97316]">Booking &amp; WhatsApp Desk</p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Book a trial, reserve a batch, or pay your membership online
          </h2>
          <p className="mt-3 text-base text-zinc-400 leading-relaxed">
            Choose online checkout via UPI/Card for instant activation, or dispatch your pre-filled booking slip directly to our front desk on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Booking & WhatsApp Form */}
          <form
            onSubmit={handlePrimarySubmit}
            className="lg:col-span-7 rounded-xl border border-white/10 bg-[#121419] p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-6">
              {/* Booking Kind Segmented Tabs */}
              <div>
                <span className="block text-xs font-medium text-zinc-400 mb-2">
                  Select Booking Type
                </span>
                <div
                  role="tablist"
                  aria-label="Booking type"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-lg bg-[#0A0B0D] border border-white/10"
                >
                  {(
                    [
                      { id: 'trial', label: 'Free Trial · ₹0' },
                      { id: 'day-pass', label: `Day Pass · ₹${DAY_PASS_PRICE_INR}` },
                      { id: 'subscription', label: 'Membership' },
                      { id: 'pt-session', label: `1-on-1 PT · ₹${PT_TRIAL_PRICE_INR}` },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={bookingKind === tab.id}
                      onClick={() => {
                        onBookingKindChange(tab.id);
                        setFormError('');
                      }}
                      className={`px-3 py-2.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        bookingKind === tab.id
                          ? 'bg-[#F97316] text-white'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subscription Plan Selector when Membership is active */}
              {bookingKind === 'subscription' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label
                      htmlFor="booking-plan-select"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      Membership Plan
                    </label>
                    <select
                      id="booking-plan-select"
                      value={selectedPlanId}
                      onChange={(e) => onSelectPlanId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0A0B0D] border border-white/15 text-white focus:outline-none focus:border-[#F97316]"
                    >
                      {SUBSCRIPTION_PLANS.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.name} — {formatInr(plan.priceInr)} ({plan.durationLabel})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col justify-end">
                    <button
                      type="button"
                      onClick={() => onTogglePtAddon(!includePtAddon)}
                      className={`w-full px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-md border transition-colors text-left flex items-center justify-between cursor-pointer ${
                        includePtAddon
                          ? 'border-[#F97316] bg-[#F97316]/15 text-white'
                          : 'border-white/15 bg-[#0A0B0D] text-zinc-300 hover:text-white'
                      }`}
                    >
                      <span>Add Personal Coaching</span>
                      <span className="font-mono text-xs tabular-nums">
                        +{formatInr(PT_ADDON_PRICE_INR)}/mo
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Member Contact Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="member-name"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="member-name"
                    type="text"
                    required
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                    placeholder="e.g. Aditya Verma"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0A0B0D] border border-white/15 text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F97316]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="member-phone"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    WhatsApp / Mobile Number
                  </label>
                  <input
                    id="member-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-md bg-[#0A0B0D] border border-white/15 text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F97316]"
                  />
                </div>
              </div>

              {/* Date, Batch & Goal */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="preferred-date"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Start / Session Date (Mon–Sat)
                  </label>
                  <input
                    id="preferred-date"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => onPreferredDateChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-md bg-[#0A0B0D] border border-white/15 text-white focus:outline-none focus:border-[#F97316]"
                  />
                  {sundaySelected && (
                    <p className="mt-1.5 text-xs text-amber-300">
                      Sundays are closed. Choose Monday–Saturday.
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="preferred-batch"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Preferred Batch Timing
                  </label>
                  <select
                    id="preferred-batch"
                    value={selectedBatchId}
                    onChange={(e) => onSelectBatchId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0A0B0D] border border-white/15 text-white focus:outline-none focus:border-[#F97316]"
                  >
                    <optgroup label="Morning Shift (5:30 AM – 11:00 AM)">
                      {BATCH_TIMINGS.filter((b) => b.shift === 'morning').map((batch) => (
                        <option key={batch.id} value={batch.id}>
                          {batch.timeRange} — {batch.label}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Evening Shift (5:30 PM – 11:00 PM)">
                      {BATCH_TIMINGS.filter((b) => b.shift === 'evening').map((batch) => (
                        <option key={batch.id} value={batch.id}>
                          {batch.timeRange} — {batch.label}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="training-goal"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Primary Training Goal
                  </label>
                  <select
                    id="training-goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0A0B0D] border border-white/15 text-white focus:outline-none focus:border-[#F97316]"
                  >
                    {GOALS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="member-email"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Email for Receipt (Optional)
                  </label>
                  <input
                    id="member-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0A0B0D] border border-white/15 text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F97316]"
                  />
                </div>
              </div>
            </div>

            {/* Validation / Status Feedback */}
            {formError && (
              <div
                role="alert"
                className="rounded-md border border-red-500/35 bg-red-500/10 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-red-200"
              >
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            {latestNotice && (
              <div
                role="status"
                className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-200"
              >
                <CheckCircle2
                  className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{latestNotice}</span>
              </div>
            )}

            {/* Total Summary + Dual Booking CTAs */}
            <div className="pt-5 border-t border-white/10 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-zinc-400">Selected Package</p>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    {computedSummary.title}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-zinc-400">Payable Amount</p>
                  <p className="font-mono text-2xl font-bold text-white tabular-nums">
                    {formatInr(computedSummary.amountInr)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {computedSummary.amountInr === 0
                      ? 'Confirm Free Trial'
                      : `Proceed to Pay ${formatInr(computedSummary.amountInr)}`}
                  </span>
                </button>

                <a
                  href={liveWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleSaveWhatsappBooking}
                  className="inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Book via WhatsApp</span>
                </a>
              </div>
            </div>
          </form>

          {/* Right Column: Live WhatsApp Slip & Confirmed Passes */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Live WhatsApp Message Preview */}
            <div className="rounded-xl border border-white/10 bg-[#121419] p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    WhatsApp Booking Slip
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Pre-filled for {STUDIO_INFO.phoneDisplay}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopySlip}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-200 bg-[#1A1E26] hover:bg-[#242934] border border-white/10 rounded-md transition-colors cursor-pointer"
                >
                  {copiedSlip ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Slip</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="mt-4 p-4 rounded-lg bg-[#0A0B0D] border border-white/10 text-xs font-mono text-zinc-300 whitespace-pre-wrap leading-relaxed">
                {liveWhatsappMessage}
              </pre>
            </div>

            {/* Confirmed Passes & Booking History */}
            <div className="flex-1 rounded-xl border border-white/10 bg-[#121419] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      Your Studio Passes ({bookings.length})
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Saved on this device for check-in at reception
                    </p>
                  </div>
                  {bookings.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearHistory}
                      aria-label="Clear saved passes"
                      className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-red-300 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>

                {bookings.length === 0 ? (
                  <div className="mt-5 rounded-lg border border-dashed border-white/15 bg-[#0E1014] p-5 text-center">
                    <p className="text-sm font-medium text-zinc-300">No active passes yet</p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Submit a trial, batch booking, or membership payment to generate your pass code.
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3 max-h-80 overflow-y-auto pr-1">
                    {bookings.map((item) => {
                      const itemWaUrl = buildWhatsAppUrl(
                        buildWhatsAppMessage({
                          bookingRef: item.id,
                          memberName: item.memberName,
                          phone: item.phone,
                          itemTitle: item.itemTitle,
                          preferredDate: item.preferredDate,
                          batchLabel: item.batchLabel,
                          goal: item.goal,
                          amountInr: item.amountInr,
                          paymentStatus: item.paymentStatus,
                          transactionId: item.transactionId,
                        })
                      );

                      return (
                        <div
                          key={item.id}
                          className="rounded-lg border border-white/10 bg-[#0A0B0D] p-4 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-mono text-xs font-semibold text-[#F97316]">
                                {item.id}
                              </p>
                              <p className="text-sm font-semibold text-white mt-0.5">
                                {item.itemTitle}
                              </p>
                              <p className="text-xs text-zinc-400 mt-0.5">
                                {item.memberName} · {item.preferredDate}
                              </p>
                              <p className="text-xs text-zinc-500">{item.batchLabel}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="font-mono text-sm font-bold text-white tabular-nums">
                                {formatInr(item.amountInr)}
                              </p>
                              <p
                                className={`text-[11px] font-medium mt-0.5 ${
                                  item.paymentStatus === 'paid'
                                    ? 'text-emerald-400'
                                    : item.paymentStatus === 'free'
                                      ? 'text-zinc-300'
                                      : 'text-amber-300'
                                }`}
                              >
                                {item.paymentStatus === 'paid'
                                  ? 'Paid Online'
                                  : item.paymentStatus === 'free'
                                    ? 'Trial Confirmed'
                                    : 'Payment Pending'}
                              </p>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-2">
                            {item.paymentStatus === 'pending' && (
                              <button
                                type="button"
                                onClick={() => onOpenCheckoutForBooking(item)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors cursor-pointer"
                              >
                                <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Pay Now</span>
                              </button>
                            )}

                            {item.paymentStatus === 'paid' && (
                              <button
                                type="button"
                                onClick={() => onOpenCheckoutForBooking(item)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-200 bg-[#1A1E26] hover:bg-[#242934] rounded-md transition-colors cursor-pointer"
                              >
                                <Receipt className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>View Receipt</span>
                              </button>
                            )}

                            <a
                              href={itemWaUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-300 bg-[#161A20] hover:bg-[#1D222B] border border-white/10 rounded-md transition-colors"
                            >
                              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                              <span>Share on WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
