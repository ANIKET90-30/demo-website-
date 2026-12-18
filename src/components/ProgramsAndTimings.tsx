import { useEffect, useState } from 'react';
import { Clock, ArrowUpRight, CalendarCheck } from 'lucide-react';
import {
  BATCH_TIMINGS,
  STUDIO_INFO,
  TRAINING_ZONES,
  getStudioLiveStatus,
  type BatchSlot,
  type StudioLiveStatus,
} from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface ProgramsAndTimingsProps {
  selectedBatchId: string;
  onReserveBatch: (batch: BatchSlot) => void;
}

type ShiftFilter = 'all' | 'morning' | 'evening';

export function ProgramsAndTimings({
  selectedBatchId,
  onReserveBatch,
}: ProgramsAndTimingsProps) {
  const [shiftFilter, setShiftFilter] = useState<ShiftFilter>('all');
  const [liveStatus, setLiveStatus] = useState<StudioLiveStatus>(() =>
    getStudioLiveStatus()
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveStatus(getStudioLiveStatus());
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  const filteredBatches = BATCH_TIMINGS.filter((batch) =>
    shiftFilter === 'all' ? true : batch.shift === shiftFilter
  );

  return (
    <section id="programs" className="border-b border-white/10 bg-[#0A0B0D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
        {/* Training Zones Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#F97316]">Training Environment</p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Four dedicated zones engineered for measurable progress
          </h2>
          <p className="mt-3 text-base text-zinc-400 leading-relaxed">
            Built around free-weight strength, athletic turf conditioning, and coach-led supervision without overcrowded machines.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Zone 01: Wide Left Feature */}
          <article className="md:col-span-7 flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#121419]">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#181B22]">
              <ResilientImage
                src={TRAINING_ZONES[0].image}
                alt={TRAINING_ZONES[0].title}
                fallbackTitle={TRAINING_ZONES[0].title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-zinc-400">
                  {TRAINING_ZONES[0].subtitle}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {TRAINING_ZONES[0].number} {TRAINING_ZONES[0].title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {TRAINING_ZONES[0].description}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-white/10 text-xs text-zinc-400">
                {TRAINING_ZONES[0].equipment}
              </p>
            </div>
          </article>

          {/* Zone 03: Vertical Right Feature */}
          <article className="md:col-span-5 flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#121419]">
            <div className="aspect-[4/3] md:aspect-[4/3] w-full overflow-hidden bg-[#181B22]">
              <ResilientImage
                src={TRAINING_ZONES[2].image}
                alt={TRAINING_ZONES[2].title}
                fallbackTitle={TRAINING_ZONES[2].title}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-zinc-400">
                  {TRAINING_ZONES[2].subtitle}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {TRAINING_ZONES[2].number} {TRAINING_ZONES[2].title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {TRAINING_ZONES[2].description}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-white/10 text-xs text-zinc-400">
                {TRAINING_ZONES[2].equipment}
              </p>
            </div>
          </article>

          {/* Zone 02: Functional Turf */}
          <article className="md:col-span-7 flex flex-col sm:flex-row overflow-hidden rounded-xl border border-white/10 bg-[#121419]">
            <div className="sm:w-5/12 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#181B22]">
              <ResilientImage
                src={TRAINING_ZONES[1].image}
                alt={TRAINING_ZONES[1].title}
                fallbackTitle={TRAINING_ZONES[1].title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:w-7/12 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-zinc-400">
                  {TRAINING_ZONES[1].subtitle}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {TRAINING_ZONES[1].number} {TRAINING_ZONES[1].title}
                </h3>
                <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                  {TRAINING_ZONES[1].description}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-white/10 text-xs text-zinc-400">
                {TRAINING_ZONES[1].equipment}
              </p>
            </div>
          </article>

          {/* Zone 04: Typographic Mobility Card */}
          <article className="md:col-span-5 p-6 sm:p-7 rounded-xl border border-white/10 bg-[#14171D] flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-zinc-400">
                {TRAINING_ZONES[3].subtitle}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">
                {TRAINING_ZONES[3].number} {TRAINING_ZONES[3].title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {TRAINING_ZONES[3].description}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
              <span className="text-xs text-zinc-400">{TRAINING_ZONES[3].equipment}</span>
              <a
                href="#booking"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] hover:text-[#FB923C] whitespace-nowrap shrink-0"
              >
                <span>Book Trial</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        {/* Studio Timings & Daily Batch Schedule */}
        <div id="timings" className="mt-20 pt-16 border-t border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#F97316]">Timings &amp; Batches</p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Daily training shifts built around work and college hours
              </h2>
              <p className="mt-3 text-base text-zinc-400">
                Open {STUDIO_INFO.hours.weekdays}: Morning {STUDIO_INFO.hours.morning} and Evening{' '}
                {STUDIO_INFO.hours.evening}. Closed Sundays for deep equipment sanitization.
              </p>
            </div>

            {/* Live Studio Status Block (no pulsing dots; explicit icon + text) */}
            <div className="rounded-xl border border-white/10 bg-[#121419] px-5 py-4 flex items-start gap-3.5 shrink-0">
              <Clock
                className={`w-5 h-5 mt-0.5 shrink-0 ${
                  liveStatus.isOpen ? 'text-emerald-400' : 'text-[#F97316]'
                }`}
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-white">{liveStatus.headline}</p>
                <p className="text-xs text-zinc-400 mt-0.5 tabular-nums">
                  {liveStatus.subline} · Local Time {liveStatus.istTimeFormatted}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Shift Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter training batches by shift"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#14171D] border border-white/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={shiftFilter === 'all'}
                onClick={() => setShiftFilter('all')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  shiftFilter === 'all'
                    ? 'bg-[#F97316] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                All Batches (8)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={shiftFilter === 'morning'}
                onClick={() => setShiftFilter('morning')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  shiftFilter === 'morning'
                    ? 'bg-[#F97316] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                Morning · 5:30–11:00 AM
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={shiftFilter === 'evening'}
                onClick={() => setShiftFilter('evening')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  shiftFilter === 'evening'
                    ? 'bg-[#F97316] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                Evening · 5:30–11:00 PM
              </button>
            </div>

            <p className="text-xs text-zinc-400">
              Midday Reset: {STUDIO_INFO.hours.middayReset} · Sunday: {STUDIO_INFO.hours.sunday}
            </p>
          </div>

          {/* Structured Batch Table / Grid */}
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#121419]">
            <div className="divide-y divide-white/10">
              {filteredBatches.map((batch) => {
                const isSelected = selectedBatchId === batch.id;
                return (
                  <div
                    key={batch.id}
                    className={`p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                      isSelected ? 'bg-[#F97316]/10' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 flex-1 items-center">
                      <div className="sm:col-span-3">
                        <span className="font-mono text-sm font-semibold text-white tabular-nums">
                          {batch.timeRange}
                        </span>
                        <p className="text-xs text-zinc-400 mt-0.5 capitalize">
                          {batch.shift} Shift
                        </p>
                      </div>

                      <div className="sm:col-span-5">
                        <p className="text-base font-semibold text-white">{batch.label}</p>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {batch.focus} · Coach: {batch.coach}
                        </p>
                      </div>

                      <div className="sm:col-span-4 flex items-center gap-3 text-xs text-zinc-300 tabular-nums">
                        <span>Intensity: {batch.intensity}</span>
                        <span aria-hidden="true" className="text-zinc-600">·</span>
                        <span className="text-zinc-200 font-medium">
                          {batch.spotsLeft} slots open
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onReserveBatch(batch)}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#F97316] text-white'
                          : 'bg-[#1B1F27] hover:bg-[#252A35] text-zinc-100 border border-white/10'
                      }`}
                    >
                      <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                      <span>{isSelected ? 'Selected in Form' : 'Reserve Batch'}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
