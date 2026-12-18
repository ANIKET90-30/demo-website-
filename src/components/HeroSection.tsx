import { ArrowRight, MessageCircle, MapPin, Star } from 'lucide-react';
import { HERO_IMAGE, STUDIO_INFO, buildWhatsAppUrl } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookTrial: () => void;
  onExplorePlans: () => void;
}

export function HeroSection({ onBookTrial, onExplorePlans }: HeroSectionProps) {
  const quickWhatsappUrl = buildWhatsAppUrl(
    'Hello FitCore Studio! I would like to enquire about membership plans and batch timings at Bhwarnath Road, Azamgarh.'
  );

  return (
    <section id="top" className="relative border-b border-white/10 bg-[#0A0B0D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* Dominant Hero Carrier */}
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#121419]">
          <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/10] w-full">
            <ResilientImage
              src={HERO_IMAGE}
              alt="FitCore Studio strength and conditioning floor in Azamgarh with power racks and warm linear lighting"
              fallbackTitle="FitCore Studio Training Floor"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0A0B0D]/95 via-[#0A0B0D]/75 to-[#0A0B0D]/25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-transparent to-[#0A0B0D]/40"
            />
          </div>

          <div className="relative lg:absolute lg:inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-12">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-zinc-300 mb-3">
                <span className="inline-flex items-center gap-1.5 font-medium text-zinc-100">
                  <MapPin className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
                  Bhwarnath Road, Kartalpur, Azamgarh
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="inline-flex items-center gap-1 text-zinc-200 tabular-nums">
                  <Star className="w-3.5 h-3.5 text-[#F97316] fill-[#F97316]" aria-hidden="true" />
                  {STUDIO_INFO.rating} Member Rating
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="text-zinc-300">Mon–Sat Shifts</span>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.02]"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
                  textWrap: 'balance',
                }}
              >
                Disciplined Strength &amp; Conditioning in Azamgarh
              </h1>

              <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
                Calibrated free weights, turf conditioning, and hands-on floor coaching across morning and evening batches. Reserve your session online or confirm directly on WhatsApp.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onBookTrial}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >
                  <span>Book a Session</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={quickWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-emerald-300 bg-[#14171D]/90 hover:bg-[#1C212A] border border-emerald-500/35 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <button
                  type="button"
                  onClick={onExplorePlans}
                  className="inline-flex items-center justify-center px-3 py-3 text-sm font-medium text-zinc-300 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Membership Plans
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Specs Strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 border border-white/10 rounded-xl bg-[#121419] divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-zinc-400">Morning Shift (Mon–Sat)</p>
            <p className="mt-1.5 font-mono text-lg sm:text-xl font-semibold text-white tabular-nums">
              05:30 – 11:00 AM
            </p>
            <p className="mt-1 text-xs text-zinc-400">4 Coached &amp; Open Batches</p>
          </div>

          <div className="p-5 sm:p-6 border-l border-white/10 lg:border-l-0">
            <p className="text-xs font-medium text-zinc-400">Evening Shift (Mon–Sat)</p>
            <p className="mt-1.5 font-mono text-lg sm:text-xl font-semibold text-white tabular-nums">
              05:30 – 11:00 PM
            </p>
            <p className="mt-1 text-xs text-zinc-400">Strength, Turf &amp; Metabolic</p>
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-zinc-400">Memberships Starting</p>
            <p className="mt-1.5 font-mono text-lg sm:text-xl font-semibold text-white tabular-nums">
              ₹1,200 / month
            </p>
            <p className="mt-1 text-xs text-zinc-400">Quarterly &amp; Annual Savings</p>
          </div>

          <div className="p-5 sm:p-6 border-l border-white/10 lg:border-l-0">
            <p className="text-xs font-medium text-zinc-400">Local Reputation</p>
            <p className="mt-1.5 font-mono text-lg sm:text-xl font-semibold text-white tabular-nums">
              4.6 / 5.0 Rated
            </p>
            <p className="mt-1 text-xs text-zinc-400">Kartalpur Tiraha, Azamgarh</p>
          </div>
        </div>
      </div>
    </section>
  );
}
