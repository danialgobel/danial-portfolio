import React from 'react';
import { ArrowUp, Share2 } from 'lucide-react';
import { TechIcon } from './TechIcons';
import { useToast } from './Toast';

export const Footer: React.FC = () => {
  const { showToast } = useToast();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyLink = () => {
    const url = window.location.origin || 'https://danial-portfolio-inky.vercel.app';
    navigator.clipboard.writeText(url);
    showToast('Tautan portofolio berhasil disalin!');
  };

  return (
    <footer
      className="bg-[#141414] text-white py-10 px-4 sm:px-6 lg:px-8 border-t-[3px] border-[#141414]"
      style={{ paddingBottom: 'max(2.5rem, env(safe-area-inset-bottom))' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">

        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
          <span className="bg-[#FFD646] text-[#141414] px-3 py-1 rounded-xl font-display text-sm">
            Danial Habib
          </span>
          <span className="font-mono text-xs text-neutral-300">
            Informatics Student &amp; Digital Creator
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 font-mono text-xs font-bold">
          <a
            href="https://github.com/danialgobel"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#7EE0A3] transition-colors inline-flex items-center gap-1.5"
            aria-label="GitHub @danialgobel"
          >
            <TechIcon name="github" size={14} className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href="https://www.instagram.com/danialgobell/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#FFA883] transition-colors inline-flex items-center gap-1.5"
            aria-label="Instagram @danialgobell"
          >
            <TechIcon name="instagram" size={14} className="w-3.5 h-3.5" />
            <span>Instagram</span>
          </a>

          <a
            href="https://www.tiktok.com/@danialgobelll"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#9EC5FE] transition-colors inline-flex items-center gap-1.5"
            aria-label="TikTok @danialgobelll"
          >
            <TechIcon name="tiktok" size={14} className="w-3.5 h-3.5" />
            <span>TikTok</span>
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyLink}
            className="bg-white text-[#141414] border-2 border-white rounded-xl px-3.5 py-2 min-h-[44px] font-mono text-xs font-bold inline-flex items-center gap-1.5 active:translate-y-[1px]"
            aria-label="Salin tautan web portofolio"
            title="Salin Tautan Portofolio"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Bagikan</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="bg-[#FFD646] text-[#141414] border-2 border-[#FFD646] rounded-xl px-3.5 py-2 min-h-[44px] font-mono text-xs font-bold inline-flex items-center gap-1.5 active:translate-y-[1px]"
            aria-label="Kembali ke atas halaman"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

      </div>
    </footer>
  );
};
