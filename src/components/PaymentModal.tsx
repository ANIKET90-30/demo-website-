import { useState, type FormEvent } from 'react';
import {
  X,
  Smartphone,
  CreditCard,
  Building2,
  CheckCircle2,
  ShieldCheck,
  MessageCircle,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import {
  STUDIO_INFO,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  formatInr,
  generateTransactionRef,
  type GymBooking,
  type PaymentMethod,
} from '../data/gymData';

interface PaymentModalProps {
  booking: GymBooking | null;
  onClose: () => void;
  onPaymentSuccess: (
    bookingId: string,
    method: PaymentMethod,
    transactionId: string
  ) => void;
}

const BANKS = [
  'State Bank of India',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Punjab National Bank',
  'Kotak Mahindra Bank',
];

export function PaymentModal({
  booking,
  onClose,
  onPaymentSuccess,
}: PaymentModalProps) {
  const [method, setMethod] = useState<PaymentMethod>('upi');
  const [upiInput, setUpiInput] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [selectedBank, setSelectedBank] = useState(BANKS[0]);
  const [errorMsg, setErrorMsg] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!booking) return null;

  const isAlreadyPaid = booking.paymentStatus === 'paid';

  const formatCardInput = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiryInput = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  };

  const handlePaySubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (method === 'upi') {
      if (upiInput.trim() && !/^[\w.-]+@[\w.-]+$/.test(upiInput.trim())) {
        setErrorMsg('Enter a valid UPI ID (e.g. name@okaxis) or leave blank to confirm QR scan.');
        return;
      }
    }

    if (method === 'card') {
      const digits = cardNumber.replace(/\s/g, '');
      if (digits.length < 16) {
        setErrorMsg('Please enter a valid 16-digit card number.');
        return;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) {
        setErrorMsg('Enter expiry in MM/YY format.');
        return;
      }
      if (cardCvv.length < 3) {
        setErrorMsg('Enter the 3 or 4 digit CVV.');
        return;
      }
      if (cardName.trim().length < 2) {
        setErrorMsg('Enter the cardholder name.');
        return;
      }
    }

    setIsProcessing(true);
    window.setTimeout(() => {
      const txnId = generateTransactionRef();
      setIsProcessing(false);
      onPaymentSuccess(booking.id, method, txnId);
    }, 900);
  };

  const whatsappReceiptUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      bookingRef: booking.id,
      memberName: booking.memberName,
      phone: booking.phone,
      itemTitle: booking.itemTitle,
      preferredDate: booking.preferredDate,
      batchLabel: booking.batchLabel,
      goal: booking.goal,
      amountInr: booking.amountInr,
      paymentStatus: booking.paymentStatus,
      transactionId: booking.transactionId,
    })
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="w-full max-w-lg rounded-xl border border-white/15 bg-[#121419] text-zinc-100 overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4 bg-[#161920]">
          <div>
            <p className="text-xs font-medium text-[#F97316]">
              FitCore Studio Checkout · {booking.id}
            </p>
            <h3 id="payment-modal-title" className="text-lg font-semibold text-white">
              {isAlreadyPaid ? 'Verified Payment Receipt' : 'Complete Membership Payment'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment modal"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Summary Strip */}
        <div className="px-6 py-4 border-b border-white/10 bg-[#0E1014] flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-white">{booking.itemTitle}</p>
            <p className="text-xs text-zinc-400 mt-0.5">
              {booking.memberName} · {booking.preferredDate} · {booking.batchLabel}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-mono text-xl font-bold text-white tabular-nums">
              {formatInr(booking.amountInr)}
            </p>
            <p className="text-[11px] text-zinc-400">Inclusive of all taxes</p>
          </div>
        </div>

        {isAlreadyPaid ? (
          <div className="p-6 space-y-5">
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-emerald-200">
                  Payment Verified &amp; Slot Confirmed
                </p>
                <p className="text-xs text-emerald-300/80 mt-1 font-mono tabular-nums">
                  Transaction ID: {booking.transactionId} · Method:{' '}
                  {booking.paymentMethod?.toUpperCase()}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#161920] p-4 space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-zinc-400">Booking Reference</span>
                <span className="font-mono font-semibold text-white">{booking.id}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-400">Member</span>
                <span className="text-white font-medium">{booking.memberName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-400">Phone</span>
                <span className="font-mono text-white tabular-nums">{booking.phone}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-zinc-400">Studio Desk</span>
                <span className="text-zinc-200 text-right">
                  {STUDIO_INFO.addressLine1}, Azamgarh
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappReceiptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Receipt on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 text-sm font-medium text-zinc-200 bg-[#1C2028] hover:bg-[#252A35] rounded-md transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePaySubmit} className="p-6 space-y-5">
            {/* Method Tabs */}
            <div
              role="tablist"
              aria-label="Choose payment method"
              className="grid grid-cols-3 gap-2 p-1 rounded-lg bg-[#0A0B0D] border border-white/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={method === 'upi'}
                onClick={() => {
                  setMethod('upi');
                  setErrorMsg('');
                }}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  method === 'upi'
                    ? 'bg-[#F97316] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>UPI / QR</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={method === 'card'}
                onClick={() => {
                  setMethod('card');
                  setErrorMsg('');
                }}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  method === 'card'
                    ? 'bg-[#F97316] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Card</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={method === 'netbanking'}
                onClick={() => {
                  setMethod('netbanking');
                  setErrorMsg('');
                }}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  method === 'netbanking'
                    ? 'bg-[#F97316] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>NetBanking</span>
              </button>
            </div>

            {method === 'upi' && (
              <div className="space-y-4">
                <div className="rounded-lg border border-white/10 bg-[#161920] p-4 flex flex-col sm:flex-row items-center gap-4">
                  {/* Deterministic SVG QR Matrix */}
                  <div className="bg-white p-2.5 rounded-lg shrink-0">
                    <svg
                      width="88"
                      height="88"
                      viewBox="0 0 88 88"
                      fill="none"
                      aria-label="FitCore Studio UPI QR Code"
                      className="block"
                    >
                      <rect width="88" height="88" fill="#FFFFFF" />
                      <rect x="6" y="6" width="24" height="24" stroke="#0A0B0D" strokeWidth="4" />
                      <rect x="13" y="13" width="10" height="10" fill="#0A0B0D" />
                      <rect x="58" y="6" width="24" height="24" stroke="#0A0B0D" strokeWidth="4" />
                      <rect x="65" y="13" width="10" height="10" fill="#0A0B0D" />
                      <rect x="6" y="58" width="24" height="24" stroke="#0A0B0D" strokeWidth="4" />
                      <rect x="13" y="65" width="10" height="10" fill="#0A0B0D" />
                      <rect x="36" y="10" width="6" height="6" fill="#0A0B0D" />
                      <rect x="46" y="16" width="6" height="6" fill="#0A0B0D" />
                      <rect x="36" y="24" width="12" height="6" fill="#0A0B0D" />
                      <rect x="10" y="38" width="8" height="6" fill="#0A0B0D" />
                      <rect x="24" y="40" width="10" height="8" fill="#0A0B0D" />
                      <rect x="40" y="38" width="10" height="10" fill="#F97316" />
                      <rect x="56" y="38" width="8" height="6" fill="#0A0B0D" />
                      <rect x="70" y="40" width="10" height="10" fill="#0A0B0D" />
                      <rect x="38" y="56" width="6" height="12" fill="#0A0B0D" />
                      <rect x="50" y="56" width="10" height="6" fill="#0A0B0D" />
                      <rect x="66" y="58" width="14" height="8" fill="#0A0B0D" />
                      <rect x="48" y="70" width="12" height="10" fill="#0A0B0D" />
                      <rect x="68" y="72" width="12" height="8" fill="#0A0B0D" />
                    </svg>
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="text-sm font-semibold text-white">
                      Scan with GPay, PhonePe, Paytm, or BHIM
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      Merchant UPI ID:{' '}
                      <span className="font-mono text-zinc-200">{STUDIO_INFO.upiId}</span>
                    </p>
                    <p className="mt-2 text-xs text-zinc-400">
                      Or enter your UPI ID below to send a collect request.
                    </p>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="upi-id-input"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Your UPI ID (Optional if scanning QR)
                  </label>
                  <input
                    id="upi-id-input"
                    type="text"
                    value={upiInput}
                    onChange={(e) => setUpiInput(e.target.value)}
                    placeholder="yourname@okaxis"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0A0B0D] border border-white/15 text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F97316]"
                  />
                </div>
              </div>
            )}

            {method === 'card' && (
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="card-number-input"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Card Number
                  </label>
                  <input
                    id="card-number-input"
                    type="text"
                    inputMode="numeric"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardInput(e.target.value))}
                    placeholder="4532 8901 2345 6789"
                    className="w-full px-3.5 py-2.5 text-sm font-mono rounded-md bg-[#0A0B0D] border border-white/15 text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F97316]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="card-expiry-input"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      Expiry (MM/YY)
                    </label>
                    <input
                      id="card-expiry-input"
                      type="text"
                      inputMode="numeric"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(formatExpiryInput(e.target.value))}
                      placeholder="09/29"
                      className="w-full px-3.5 py-2.5 text-sm font-mono rounded-md bg-[#0A0B0D] border border-white/15 text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F97316]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="card-cvv-input"
                      className="block text-xs font-medium text-zinc-300 mb-1.5"
                    >
                      CVV
                    </label>
                    <input
                      id="card-cvv-input"
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                      placeholder="•••"
                      className="w-full px-3.5 py-2.5 text-sm font-mono rounded-md bg-[#0A0B0D] border border-white/15 text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F97316]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="card-name-input"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Cardholder Name
                  </label>
                  <input
                    id="card-name-input"
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="Name as printed on card"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0A0B0D] border border-white/15 text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F97316]"
                  />
                </div>
              </div>
            )}

            {method === 'netbanking' && (
              <div>
                <label
                  htmlFor="bank-select"
                  className="block text-xs font-medium text-zinc-300 mb-1.5"
                >
                  Select Bank
                </label>
                <select
                  id="bank-select"
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#0A0B0D] border border-white/15 text-white focus:outline-none focus:border-[#F97316]"
                >
                  {BANKS.map((bank) => (
                    <option key={bank} value={bank}>
                      {bank}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs text-zinc-400">
                  Instant bank confirmation for FitCore Studio membership activation.
                </p>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded-md border border-red-500/35 bg-red-500/10 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-red-200"
              >
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Verifying Payment...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Pay {formatInr(booking.amountInr)} Now</span>
                </>
              )}
            </button>

            <p className="text-center text-[11px] text-zinc-400 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              <span>Encrypted checkout · Instant pass &amp; WhatsApp receipt</span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
