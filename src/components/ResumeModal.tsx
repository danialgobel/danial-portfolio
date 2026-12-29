import React, { useEffect } from 'react';
import { X, Mail, GraduationCap, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EASE_OUT } from '../utils/animationVariants';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65"
          />

          <motion.div
            initial={{ opacity: 0, transform: 'scale(0.96) translateY(8px)' }}
            animate={{ opacity: 1, transform: 'scale(1) translateY(0px)' }}
            exit={{ opacity: 0, transform: 'scale(0.97) translateY(4px)' }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="relative w-full max-w-xl max-h-[85dvh] overflow-y-auto scroll-contain neo-card z-10"
          >
            <div className="bg-[#9EC5FE] border-b-[2.5px] border-[#141414] px-5 py-3.5 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-[#141414]">
                Curriculum Vitae
              </span>
              <button
                type="button"
                onClick={onClose}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white border-2 border-[#141414] shadow-[2px_2px_0_0_#141414] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                aria-label="Tutup jendela resume"
              >
                <X className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-7 flex flex-col gap-5">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl border-2 border-[#141414] shadow-[3px_3px_0_0_#141414] overflow-hidden shrink-0">
                  <img
                    src="/images/profile.webp"
                    alt="Danial Habib Abdillah"
                    width={64}
                    height={64}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <h3 id="resume-modal-title" className="text-xl font-display text-[#141414]">
                    Danial Habib Abdillah
                  </h3>
                  <p className="font-mono text-xs font-bold text-[#454545]">
                    Informatics Student · Digital Creator · Video Specialist
                  </p>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#141414] pt-0.5">
                    <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Teknik Informatika, UAD Yogyakarta</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F7F3EB] border-2 border-[#141414] flex flex-col gap-2.5">
                <span className="font-mono text-xs font-bold text-[#141414]">
                  Ringkasan Kompetensi
                </span>
                <ul className="text-xs sm:text-sm text-[#2B2B2B] space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#141414]" aria-hidden="true" />
                    <span><strong>Web Platform:</strong> React 19, TypeScript, Tailwind CSS, Vite</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#141414]" aria-hidden="true" />
                    <span><strong>Mobile &amp; Backend:</strong> Android &amp; iOS Client, Firebase Firestore &amp; Auth</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#141414]" aria-hidden="true" />
                    <span><strong>Creative Media:</strong> 3+ Tahun CapCut Desktop, Pacing Video, Motion</span>
                  </li>
                </ul>
              </div>

              <p className="text-xs text-[#454545] leading-relaxed">
                Untuk menjaga privasi kontak pribadi, dokumen PDF resume lengkap dapat diminta langsung melalui email resmi.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="mailto:danialgobel26@gmail.com?subject=Permintaan%20Dokumen%20Resume%20CV%20-%20Danial%20Habib"
                  className="neo-btn-yellow px-5 py-2.5 min-h-[44px] text-xs inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Minta CV via Email</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="neo-btn-white px-4 py-2.5 min-h-[44px] text-xs"
                >
                  Tutup
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
