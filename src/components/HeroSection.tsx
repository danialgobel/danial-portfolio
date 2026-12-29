import React, { useState, useEffect, Suspense } from 'react';
import { Download, Code2, Smartphone, Terminal, Film, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { SMOOTH_EASE } from '../utils/animationVariants';
import { ResumeModal } from './ResumeModal';

// Code-split heavy 3D Three.js & Rapier physics canvas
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
    const timer = window.setInterval(updateTime, 30000);
    return () => window.clearInterval(timer);
  }, []);

  if (!localTime) return null;
  return (
    <>
      <span className="text-[var(--theme-text-muted)]">/</span>
      <span className="text-[var(--theme-accent)] font-semibold tabular-nums">{localTime} WIB</span>
    </>
  );
};

const StaticLanyardFallback: React.FC<{ label?: string }> = ({ label }) => (
  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
    <div className="w-40 aspect-[3/4] rounded-2xl overflow-hidden border border-[var(--theme-border-subtle)] shadow-md mb-3 bg-slate-900 relative">
      <img
        src="/images/profile.webp"
        alt="Danial Habib Abdillah"
        width={320}
        height={427}
        fetchPriority="high"
        className="w-full h-full object-cover object-top"
      />
      <div className="absolute inset-x-0 bottom-0 py-1.5 bg-black/75 text-[11px] font-mono text-white">
        DanialGobel
      </div>
    </div>
    {label && (
      <span className="text-xs text-[var(--theme-text-muted)] font-medium">{label}</span>
    )}
  </div>
);

export const HeroSection: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    // Defer 3D chunk loading until after first paint so Hero text and photo appear instantly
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
      className="relative pt-24 sm:pt-32 pb-10 sm:pb-16 px-4 sm:px-6 lg:px-8 border-b border-[var(--theme-border-hairline)] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: SMOOTH_EASE }}
          className="apple-glass rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-10">

            <div className="flex flex-col gap-3 sm:gap-4 flex-1 text-left w-full">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold tracking-tight text-[var(--theme-text-primary)] leading-[0.98]">
                Danial Habib <br />
                <span className="text-[var(--theme-text-muted)] font-medium">Abdillah</span>
              </h1>

              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[var(--theme-accent)] font-medium">
                <span>Informatics Student</span>
                <span className="text-[var(--theme-text-muted)]">/</span>
                <span>Digital Creator</span>
                <span className="text-[var(--theme-text-muted)]">/</span>
                <span>CapCut Video Specialist</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <div className="apple-glass-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs">
                  <span className="w-2 h-2 rounded-full bg-[var(--theme-accent)] shrink-0" aria-hidden="true" />
                  <span className="text-[var(--theme-text-primary)] font-medium">Available for projects</span>
                  <LocalClock />
                </div>

                <div className="flex items-center gap-1.5 text-xs text-[var(--theme-text-muted)] font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[var(--theme-accent)]" aria-hidden="true" />
                  <span>Yogyakarta, ID (Universitas Ahmad Dahlan)</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[var(--theme-text-secondary)] font-normal leading-relaxed max-w-2xl pt-2">
                Mahasiswa Teknik Informatika di{' '}
                <strong className="text-[var(--theme-text-primary)] font-semibold">
                  Universitas Ahmad Dahlan (UAD)
                </strong>
                , Yogyakarta. Membangun aplikasi web, Android &amp; iOS, serta memproduksi video konten menggunakan CapCut Desktop selama 3+ tahun.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#projects"
                  className="apple-glass-button-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold"
                >
                  <span>Lihat Projek</span>
                </a>

                <a
                  href="#contact"
                  className="apple-glass-button-secondary inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold"
                >
                  <span>Hubungi Saya</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsResumeOpen(true)}
                  className="apple-glass-subtle inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold hover:border-[var(--theme-accent)] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[var(--theme-accent)]" aria-hidden="true" />
                  <span>Resume [CV]</span>
                </button>
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-center gap-2 w-full md:w-[320px] lg:w-[360px] xl:w-[380px]">
              <div className="relative w-full h-[360px] sm:h-[420px] md:h-[450px] lg:h-[480px] rounded-3xl overflow-hidden apple-glass-subtle flex items-center justify-center">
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
        </motion.div>

        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="apple-glass p-4 rounded-2xl flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-xs text-[var(--theme-accent)] font-semibold">
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Web Platform</span>
            </div>
            <span className="font-display text-sm sm:text-base font-bold text-[var(--theme-text-primary)]">React 19 &amp; TypeScript</span>
            <span className="text-[11px] text-[var(--theme-text-muted)]">Vite, Tailwind CSS</span>
          </div>

          <div className="apple-glass p-4 rounded-2xl flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-xs text-[var(--theme-accent)] font-semibold">
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mobile Apps</span>
            </div>
            <span className="font-display text-sm sm:text-base font-bold text-[var(--theme-text-primary)]">Android &amp; iOS</span>
            <span className="text-[11px] text-[var(--theme-text-muted)]">Client Ecosystem</span>
          </div>

          <div className="apple-glass p-4 rounded-2xl flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-xs text-[var(--theme-accent)] font-semibold">
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cloud &amp; DB</span>
            </div>
            <span className="font-display text-sm sm:text-base font-bold text-[var(--theme-text-primary)]">Firebase Realtime</span>
            <span className="text-[11px] text-[var(--theme-text-muted)]">Firestore, Auth</span>
          </div>

          <div className="apple-glass p-4 rounded-2xl flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-xs text-[var(--theme-accent)] font-semibold">
              <Film className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Video Editing</span>
            </div>
            <span className="font-display text-sm sm:text-base font-bold text-[var(--theme-text-primary)]">CapCut Desktop</span>
            <span className="text-[11px] text-[var(--theme-text-muted)]">3+ Tahun Pacing</span>
          </div>
        </div>

      </div>
    </section>
  );
};
