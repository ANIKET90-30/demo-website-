import { Check, MessageCircle, CreditCard } from 'lucide-react';
import {
  MEMBER_OUTCOMES,
  PT_ADDON_PRICE_INR,
  SUBSCRIPTION_PLANS,
  buildWhatsAppUrl,
  formatInr,
  type SubscriptionPlan,
} from '../data/gymData';

interface PlansAndProofProps {
  selectedPlanId: string;
  includePtAddon: boolean;
  onTogglePtAddon: (enabled: boolean) => void;
  onSelectPlanForCheckout: (plan: SubscriptionPlan) => void;
}

export function PlansAndProof({
  selectedPlanId,
  includePtAddon,
  onTogglePtAddon,
  onSelectPlanForCheckout,
}: PlansAndProofProps) {
  return (
    <section id="plans" className="border-b border-white/10 bg-[#0D0F13]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#F97316]">Membership Subscriptions</p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Transparent plans with zero hidden registration fees
            </h2>
            <p className="mt-3 text-base text-zinc-400 leading-relaxed">
              Activate any membership instantly via UPI, Card, or NetBanking, or confirm your slot on WhatsApp and settle at the front desk.
            </p>
          </div>

          {/* Interactive PT Add-on Toggle */}
          <div className="rounded-xl border border-white/10 bg-[#14171D] p-4 flex items-center justify-between gap-4 shrink-0">
            <div>
              <p className="text-sm font-semibold text-white">1-on-1 Personal Coaching</p>
              <p className="text-xs text-zinc-400 tabular-nums">
                Add dedicated coach &amp; diet tracking (+{formatInr(PT_ADDON_PRICE_INR)}/mo)
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={includePtAddon}
              onClick={() => onTogglePtAddon(!includePtAddon)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                includePtAddon
                  ? 'bg-[#F97316] text-white'
                  : 'bg-[#1D212A] text-zinc-300 border border-white/10 hover:text-white'
              }`}
            >
              {includePtAddon ? 'PT Added' : 'Add PT'}
            </button>
          </div>
        </div>

        {/* Subscription Plan Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const ptCost = includePtAddon ? PT_ADDON_PRICE_INR * plan.months : 0;
            const totalInr = plan.priceInr + ptCost;
            const perMonthEffective = Math.round(totalInr / plan.months);
            const isSelected = selectedPlanId === plan.id;

            const whatsappPlanUrl = buildWhatsAppUrl(
              `Hello FitCore Studio! I am interested in the *${plan.name}* (${plan.durationLabel})${
                includePtAddon ? ' + 1-on-1 Personal Coaching' : ''
              } priced at ${formatInr(totalInr)}. Please share onboarding details.`
            );

            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-xl p-6 transition-colors ${
                  plan.featured || isSelected
                    ? 'bg-[#161A22] border border-[#F97316]/70'
                    : 'bg-[#121419] border border-white/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-zinc-400">{plan.durationLabel}</span>
                    {plan.featured && (
                      <span className="font-semibold text-[#F97316]">Recommended</span>
                    )}
                  </div>

                  <h3 className="mt-2 text-xl font-semibold text-white">{plan.name}</h3>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-mono text-3xl font-bold text-white tabular-nums">
                      {formatInr(totalInr)}
                    </span>
                    <span className="text-xs text-zinc-400 tabular-nums">
                      ({formatInr(perMonthEffective)}/mo)
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-emerald-400">
                    {plan.savingsText}
                    {includePtAddon ? ' · Includes PT' : ''}
                  </p>

                  <p className="mt-4 text-sm text-zinc-300 leading-relaxed">{plan.summary}</p>

                  <ul className="mt-5 pt-5 border-t border-white/10 space-y-2.5">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                        <Check
                          className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectPlanForCheckout(plan)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      plan.featured || isSelected
                        ? 'bg-[#F97316] hover:bg-[#EA580C] text-white'
                        : 'bg-white text-[#0A0B0D] hover:bg-zinc-200'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" aria-hidden="true" />
                    <span>Subscribe &amp; Pay</span>
                  </button>

                  <a
                    href={whatsappPlanUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-emerald-300 bg-[#14171D] hover:bg-[#1B2029] border border-white/10 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    <span>Book on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Claim-to-Proof Adjacency: Member Outcomes */}
        <div className="mt-16 pt-14 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#F97316]">Member Outcomes</p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-white">
                Consistent training results across Azamgarh batches
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400">
              Verified local feedback · 4.6 ★ average rating
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {MEMBER_OUTCOMES.map((item) => (
              <blockquote
                key={item.id}
                className="rounded-xl border border-white/10 bg-[#121419] p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-[#F97316] tabular-nums">
                    {item.metric}
                  </p>
                  <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-5 pt-4 border-t border-white/10">
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {item.context} · {item.timeframe}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
