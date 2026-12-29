import React, { useState, useEffect, Suspense } from 'react';
import { Download, MapPin, Pause, Play } from 'lucide-react';
import { ResumeModal } from './ResumeModal';

const Lanyard = React.lazy(() =>
  import('./Lanyard/Lanyard').then((m) => ({ default: m.Lanyard }))
);

const MARQUEE_ITEMS = [
  { label: 'Web Apps', color: '#FFD646' },
  { label: 'Android & iOS', color: '#7EE0A3' },
  { label: 'Firebase Cloud', color: '#9EC5FE' },
  { label: 'CapCut Video Editing', color: '#FFA883' },
  { label: 'UI Engineering', color: '#D4B5FF' },
];

const LocalClock: React.FC = () => {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat('id-ID', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date());
        setLocalTime(timeStr);
      } catch {
        setLocalTime('WIB');
      }
    };
    updateTime();
    const timer = globalThis.setInterval(updateTime, 30000);
    return () => globalThis.clearInterval(timer);
  }, []);

  if (!localTime) return null;
  return (
    <span className="font-mono font-bold tabular-nums">{localTime} WIB</span>
  );
};

const StaticLanyardFallback: React.FC<{ label?: string }> = ({ label }) => (
  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
    <div className="w-44 aspect-[3/4] rounded-2xl border-[2.5px] border-[#141414] shadow-[5px_5px_0_0_#141414] bg-white overflow-hidden mb-3 relative">
      <img
        src="/images/profile.webp"
        alt="Danial Habib Abdillah"
        width={320}
        height={427}
        fetchPriority="high"
        className="w-full h-full object-cover object-top"
      />
      <div className="absolute inset-x-0 bottom-0 py-1.5 bg-[#141414] text-[11px] font-mono font-bold text-[#FFD646]">
        DanialGobel
      </div>
    </div>
    {label && (
      <span className="font-mono text-xs font-bold text-[#141414]">{label}</span>
    )}
  </div>
);

export const HeroSection: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [enable3D, setEnable3D] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const load = () => setEnable3D(true);
    const win = window as Window & {
      requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function' && typeof win.cancelIdleCallback === 'function') {
      const id = win.requestIdleCallback(load, { timeout: 1200 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = globalThis.setTimeout(load, 250);
    return () => globalThis.clearTimeout(timer);
  }, []);

  return (
    <>
      <section
        id="hero"
        className="relative bg-transparent pt-28 sm:pt-36 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 lg:gap-14">

          {/* Left: Open Canvas Typography (No giant outer card!) */}
          <div className="flex flex-col gap-5 flex-1 text-left w-full">
            <div className="hero-support-1 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7EE0A3] border-2 border-[#141414] shadow-[2px_2px_0_0_#141414] font-mono text-xs font-bold text-[#141414]">
                <span>Tersedia untuk proyek</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#454545]">
                <MapPin className="w-3.5 h-3.5 text-[#141414] shrink-0" aria-hidden="true" />
                <span>Yogyakarta</span>
                <span>·</span>
                <LocalClock />
              </span>
            </div>

            <h1 className="hero-lead text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-display text-[#141414] leading-[1.02]">
              Halo, saya{' '}
              <span className="inline-block bg-[#FFD646] border-[2.5px] border-[#141414] rounded-2xl px-3 py-0.5 mt-1 shadow-[4px_4px_0_0_#141414] -rotate-1">
                Danial Habib
              </span>
            </h1>

            <p className="hero-support-2 text-base sm:text-lg text-[#2B2B2B] font-medium leading-relaxed max-w-xl">
              Mahasiswa Teknik Informatika di{' '}
              <strong className="font-bold text-[#141414]">Universitas Ahmad Dahlan</strong>. Membangun aplikasi web &amp; mobile yang rapi, serta mengedit video konten dengan CapCut Desktop selama 3+ tahun.
            </p>

            <div className="hero-support-2 flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="neo-btn-yellow inline-flex items-center justify-center px-6 py-3 min-h-[46px] text-sm"
              >
                Lihat Projek
              </a>

              <a
                href="#contact"
                className="neo-btn-dark inline-flex items-center justify-center px-6 py-3 min-h-[46px] text-sm"
              >
                Diskusi Proyek
              </a>

              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="neo-btn-white inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] text-sm"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>CV</span>
              </button>
            </div>
          </div>

          {/* Right: Interactive 3D Lanyard on Lilac Backdrop */}
          <div className="hero-visual shrink-0 w-full max-w-[360px] md:w-[320px] lg:w-[370px]">
            <div className="relative w-full h-[380px] sm:h-[430px] lg:h-[470px] rounded-3xl border-[3px] border-[#141414] shadow-[7px_7px_0_0_#141414] bg-[#D4B5FF] overflow-hidden flex items-center justify-center">
              {enable3D ? (
                <Suspense fallback={<StaticLanyardFallback label="Memuat kartu 3D..." />}>
                  <Lanyard
                    frontImage="/images/profile.webp"
                    position={[0, 0, 11]}
                    gravity={[0, -28, 0]}
                    fov={28}
                  />
                </Suspense>
              ) : (
                <StaticLanyardFallback />
              )}
              <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white border-2 border-[#141414] font-mono text-[11px] font-bold text-[#141414] whitespace-nowrap">
                Geser / putar kartu
              </span>
            </div>
          </div>

        </div>

        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      </section>

      {/* Single Playful Color-Coded Marquee Divider (with pause control per R-39) */}
      <div className="marquee-wrap relative bg-[#141414] text-white border-y-[3px] border-[#141414] py-3 overflow-hidden flex items-center">
        <div className={`marquee-track items-center gap-8 pr-8 ${marqueePaused ? 'marquee-paused' : ''}`}>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="inline-flex items-center gap-3 shrink-0">
              <span
                className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <span className="font-display text-sm sm:text-base tracking-tight whitespace-nowrap">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMarqueePaused((p) => !p)}
          className="absolute right-2 sm:right-3 z-10 w-8 h-8 rounded-full bg-white text-[#141414] border-2 border-[#141414] flex items-center justify-center shrink-0"
          aria-label={marqueePaused ? 'Putar teks berjalan' : 'Hentikan teks berjalan'}
          aria-pressed={marqueePaused}
        >
          {marqueePaused ? <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" /> : <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />}
        </button>
      </div>
    </>
  );
};
