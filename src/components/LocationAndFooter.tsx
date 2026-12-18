import { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  Copy,
  Check,
  MessageCircle,
} from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppUrl } from '../data/gymData';

export function LocationAndFooter() {
  const [copiedCoords, setCopiedCoords] = useState(false);

  const handleCopyLocation = async () => {
    const text = `${STUDIO_INFO.name}, ${STUDIO_INFO.addressLine1}, ${STUDIO_INFO.addressLine2} (${STUDIO_INFO.coordinates.display})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCoords(true);
      window.setTimeout(() => setCopiedCoords(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const whatsappContactUrl = buildWhatsAppUrl(
    'Hello FitCore Studio! I am looking for directions and timings for visiting the gym at Kartalpur Tiraha.'
  );

  return (
    <>
      <section id="location" className="bg-[#0D0F13] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#F97316]">Location &amp; Hours</p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Visit FitCore Studio at Kartalpur Tiraha, Azamgarh
            </h2>
            <p className="mt-3 text-base text-zinc-400 leading-relaxed">
              Situated right off Bhwarnath Road near Kartalpur Tiraha with convenient early-morning and late-evening access.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Structured Details & Hours */}
            <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#121419] p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">{STUDIO_INFO.name}</h3>
                    <p className="text-sm text-zinc-300 mt-1">
                      {STUDIO_INFO.addressLine1}
                      <br />
                      {STUDIO_INFO.addressLine2}
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-zinc-400 tabular-nums">
                      GPS: {STUDIO_INFO.coordinates.display}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="w-full">
                    <h3 className="text-sm font-semibold text-white">Weekly Operating Hours</h3>
                    <div className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
                      <div className="flex justify-between gap-4">
                        <span className="text-zinc-400">Mon – Sat (Morning)</span>
                        <span className="font-mono text-white tabular-nums">
                          {STUDIO_INFO.hours.morning}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-zinc-400">Mon – Sat (Evening)</span>
                        <span className="font-mono text-white tabular-nums">
                          {STUDIO_INFO.hours.evening}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-zinc-400">Midday Reset</span>
                        <span className="font-mono text-zinc-400 tabular-nums">
                          {STUDIO_INFO.hours.middayReset}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-zinc-400">Sunday</span>
                        <span className="font-medium text-amber-300">
                          {STUDIO_INFO.hours.sunday}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">Front Desk &amp; WhatsApp</h3>
                    <a
                      href={`tel:${STUDIO_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                      className="mt-1 inline-block font-mono text-sm text-zinc-200 hover:text-white underline-offset-4 hover:underline tabular-nums"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  href={STUDIO_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyLocation}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-200 bg-[#1A1E26] hover:bg-[#232833] border border-white/10 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copiedCoords ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right: Architectural Locality Map Preview */}
            <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#121419] overflow-hidden flex flex-col justify-between">
              <div className="relative flex-1 min-h-[300px] bg-[#0B0D11] overflow-hidden">
                {/* Custom SVG Architectural Locality Schematic */}
                <svg
                  viewBox="0 0 800 440"
                  className="w-full h-full object-cover"
                  role="img"
                  aria-label="Architectural street map showing FitCore Studio on Bhwarnath Road near Kartalpur Tiraha in Azamgarh"
                >
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="rgba(255,255,255,0.035)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="800" height="440" fill="#0B0D11" />
                  <rect width="800" height="440" fill="url(#grid)" />

                  {/* Secondary City Blocks */}
                  <rect x="60" y="55" width="170" height="105" rx="6" fill="#12151C" stroke="rgba(255,255,255,0.06)" />
                  <rect x="275" y="55" width="210" height="105" rx="6" fill="#12151C" stroke="rgba(255,255,255,0.06)" />
                  <rect x="530" y="55" width="210" height="115" rx="6" fill="#12151C" stroke="rgba(255,255,255,0.06)" />
                  <rect x="60" y="235" width="180" height="145" rx="6" fill="#12151C" stroke="rgba(255,255,255,0.06)" />
                  <rect x="520" y="235" width="220" height="145" rx="6" fill="#12151C" stroke="rgba(255,255,255,0.06)" />

                  {/* Main Arterial Roads */}
                  {/* Bhwarnath Road */}
                  <path
                    d="M 20 198 L 780 198"
                    stroke="#262B36"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 20 198 L 780 198"
                    stroke="rgba(249,115,22,0.45)"
                    strokeWidth="2"
                    strokeDasharray="8 8"
                  />

                  {/* Kartalpur - Civil Lines Link Road */}
                  <path
                    d="M 260 20 L 260 420"
                    stroke="#20242E"
                    strokeWidth="18"
                  />
                  <path
                    d="M 505 20 L 505 420"
                    stroke="#1D212A"
                    strokeWidth="14"
                  />

                  {/* Kartalpur Tiraha Junction */}
                  <circle cx="260" cy="198" r="20" fill="#161A22" stroke="#52525B" strokeWidth="2" />
                  <circle cx="260" cy="198" r="6" fill="#A1A1AA" />
                  <text x="172" y="170" fill="#A1A1AA" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
                    Kartalpur Tiraha
                  </text>

                  {/* Road Labels */}
                  <text x="535" y="182" fill="#94A3B8" fontSize="12" fontFamily="JetBrains Mono, monospace">
                    Bhwarnath Road
                  </text>
                  <text x="275" y="340" fill="#71717A" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
                    Towards Civil Lines, Azamgarh
                  </text>

                  {/* FitCore Studio Marker */}
                  <g transform="translate(415, 198)">
                    <circle cx="0" cy="0" r="34" fill="rgba(249,115,22,0.16)" />
                    <circle cx="0" cy="0" r="14" fill="#F97316" stroke="#FFFFFF" strokeWidth="3" />
                    <rect x="-82" y="-58" width="164" height="34" rx="6" fill="#181B22" stroke="#F97316" strokeWidth="1.5" />
                    <text
                      x="0"
                      y="-37"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="13"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="700"
                    >
                      FitCore Studio
                    </text>
                  </g>
                </svg>

                {/* Bottom Overlay Bar inside Map */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/90 to-transparent flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-zinc-300">
                    <span className="font-semibold text-white">Verified Google Maps Pin</span>
                    <span className="mx-2 text-zinc-600">·</span>
                    <span className="font-mono tabular-nums">{STUDIO_INFO.coordinates.display}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <a
                      href={whatsappContactUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-emerald-300 bg-[#14171D] hover:bg-[#1C212A] border border-emerald-500/35 rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>WhatsApp Desk</span>
                    </a>
                    <a
                      href={STUDIO_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#0A0B0D] py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl font-bold text-white">{STUDIO_INFO.name}</p>
            <p className="mt-1 text-xs text-zinc-400">
              {STUDIO_INFO.addressLine1}, {STUDIO_INFO.addressLine2} · {STUDIO_INFO.phoneDisplay}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a href="#programs" className="hover:text-white transition-colors">
              Programs
            </a>
            <a href="#timings" className="hover:text-white transition-colors">
              Timings
            </a>
            <a href="#plans" className="hover:text-white transition-colors">
              Plans
            </a>
            <a href="#booking" className="hover:text-white transition-colors">
              Booking
            </a>
            <a
              href={STUDIO_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Google Maps
            </a>
          </nav>

          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
