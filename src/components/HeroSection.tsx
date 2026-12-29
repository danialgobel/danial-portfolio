import React, { useState, useEffect, Suspense } from 'react';
import { Download, Code2, Smartphone, Terminal, Film, MapPin } from 'lucide-react';
import { ResumeModal } from './ResumeModal';

const Lanyard = React.lazy(() =>
  import('./Lanyard/Lanyard').then((m) => ({ default: m.Lanyard }))
);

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
    <>
      <span className="opacity-50">/</span>
      <span className="font-mono font-bold tabular-nums">{localTime} WIB</span>
    </>
  );
};

const StaticLanyardFallback: React.FC<{ label?: string }> = ({ label }) => (
  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
    <div className="w-40 aspect-[3/4] border-[3px] border-black shadow-[5px_5px_0_0_#000] bg-white overflow-hidden mb-3 relative">
      <img
        src="/images/profile.webp"
        alt="Danial Habib Abdillah"
        width={320}
        height={427}
        fetchPriority="high"
        className="w-full h-full object-cover object-top"
      />
      <div className="absolute inset-x-0 bottom-0 py-1.5 bg-black text-[11px] font-mono font-bold text-[#FFDB33] uppercase">
        DanialGobel
      </div>
    </div>
    {label && (
      <span className="font-mono text-xs font-bold text-black">{label}</span>
    )}
  </div>
);

export const HeroSection: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [enable3D, setEnable3D] = useState(false);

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
    <section
      id="hero"
      className="relative pt-24 sm:pt-28 pb-10 sm:pb-14 px-3 sm:px-6 lg:px-8 border-b-[3px] border-black overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8">

        {/* Main Hero Block */}
        <div className="neo-card-lg p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-7 sm:gap-10">

            <div className="flex flex-col gap-4 flex-1 text-left w-full">
              {/* Headline (Lead) */}
              <h1 className="hero-lead text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display tracking-tight text-black leading-[0.98] uppercase">
                Danial Habib <br />
                <span className="inline-block bg-[#FFDB33] border-[3px] border-black px-2 py-0.5 mt-1.5 shadow-[4px_4px_0_0_#000]">
                  Abdillah
                </span>
              </h1>

              {/* Roles & Status (Support 1) */}
              <div className="hero-support-1 flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm font-bold text-black">
                  <span>Informatics Student</span>
                  <span className="text-[#4A4A4A]">/</span>
                  <span>Digital Creator</span>
                  <span className="text-[#4A4A4A]">/</span>
                  <span>CapCut Specialist</span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="neo-badge inline-flex items-center gap-2 px-3 py-1.5 text-xs">
                    <span className="w-2 h-2 bg-black shrink-0" aria-hidden="true" />
                    <span>Available for projects</span>
                    <LocalClock />
                  </div>

                  <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#4A4A4A]">
                    <MapPin className="w-3.5 h-3.5 text-black shrink-0" aria-hidden="true" />
                    <span>Yogyakarta, ID (UAD)</span>
                  </div>
                </div>
              </div>

              {/* Bio & CTAs (Support 2) */}
              <div className="hero-support-2 flex flex-col gap-4 pt-1">
                <p className="text-sm sm:text-base lg:text-lg text-[#1F1F1F] font-medium leading-relaxed max-w-2xl">
                  Mahasiswa Teknik Informatika di{' '}
                  <strong className="font-bold text-black underline decoration-[#FFDB33] decoration-4 underline-offset-2">
                    Universitas Ahmad Dahlan (UAD)
                  </strong>
                  , Yogyakarta. Membangun aplikasi web, Android &amp; iOS, serta memproduksi video konten menggunakan CapCut Desktop selama 3+ tahun.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#projects"
                    className="neo-btn-primary inline-flex items-center justify-center px-5 py-3 min-h-[44px] text-sm uppercase font-mono"
                  >
                    Lihat Projek
                  </a>

                  <a
                    href="#contact"
                    className="neo-btn-dark inline-flex items-center justify-center px-5 py-3 min-h-[44px] text-sm uppercase font-mono"
                  >
                    Hubungi Saya
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsResumeOpen(true)}
                    className="neo-btn-secondary inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-sm font-mono"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Resume CV</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive 3D Lanyard inside Neobrutalism Frame */}
            <div className="hero-lead shrink-0 w-full md:w-[310px] lg:w-[350px] xl:w-[380px]">
              <div className="relative w-full h-[360px] sm:h-[420px] md:h-[450px] lg:h-[470px] border-[3px] border-black shadow-[6px_6px_0_0_#000] bg-[#FFDB33] overflow-hidden flex items-center justify-center">
                <div className="absolute top-2.5 left-2.5 z-10 neo-badge-white px-2 py-0.5 text-[10px] uppercase pointer-events-none">
                  ID Card 3D: Drag
                </div>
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
              </div>
            </div>

          </div>
        </div>

        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

        {/* 4-Item Summary Strip */}
        <div className="hero-decor grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="neo-card p-4 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#4A4A4A]">
              <Code2 className="w-3.5 h-3.5 text-black" aria-hidden="true" />
              <span>Web Platform</span>
            </div>
            <span className="font-display text-sm sm:text-base text-black">React 19 &amp; TS</span>
            <span className="font-mono text-[11px] text-[#4A4A4A]">Vite, Tailwind CSS</span>
          </div>

          <div className="neo-card p-4 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#4A4A4A]">
              <Smartphone className="w-3.5 h-3.5 text-black" aria-hidden="true" />
              <span>Mobile Apps</span>
            </div>
            <span className="font-display text-sm sm:text-base text-black">Android &amp; iOS</span>
            <span className="font-mono text-[11px] text-[#4A4A4A]">Client Ecosystem</span>
          </div>

          <div className="neo-card p-4 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#4A4A4A]">
              <Terminal className="w-3.5 h-3.5 text-black" aria-hidden="true" />
              <span>Cloud &amp; DB</span>
            </div>
            <span className="font-display text-sm sm:text-base text-black">Firebase DB</span>
            <span className="font-mono text-[11px] text-[#4A4A4A]">Firestore, Auth</span>
          </div>

          <div className="neo-card-primary p-4 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-black">
              <Film className="w-3.5 h-3.5 text-black" aria-hidden="true" />
              <span>Video Editing</span>
            </div>
            <span className="font-display text-sm sm:text-base text-black">CapCut Desktop</span>
            <span className="font-mono text-[11px] text-black">3+ Tahun Pacing</span>
          </div>
        </div>

      </div>
    </section>
  );
};
