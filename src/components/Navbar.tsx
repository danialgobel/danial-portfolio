import React, { useState, useEffect } from 'react';
import { Menu, X, Search } from 'lucide-react';
import { ResumeModal } from './ResumeModal';
import { CommandPalette } from './CommandPalette';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { label: 'Projek', href: '#projects', id: 'projects' },
  { label: 'Stack', href: '#skills', id: 'skills' },
  { label: 'Video', href: '#creative', id: 'creative' },
  { label: 'Tentang', href: '#about', id: 'about' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 pt-3"
        style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
      >
        <div className="max-w-6xl mx-auto neo-card px-4 py-2.5">
          <div className="flex items-center justify-between gap-3">
            {/* Brand */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-2.5 shrink-0"
              aria-label="Danial Habib Abdillah - Beranda"
            >
              <div className="w-9 h-9 rounded-xl border-2 border-[#141414] theme-accent-bg overflow-hidden shrink-0">
                <img
                  src="/images/profile.webp"
                  alt="Danial Habib"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <span className="font-display text-sm sm:text-base text-[#141414]">
                Danial Habib
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-3.5 py-2 rounded-xl text-sm font-bold border-2 transition-colors duration-300 ${
                      isActive
                        ? 'theme-accent-bg text-[#141414] border-[#141414] shadow-[2px_2px_0_0_#141414]'
                        : 'bg-transparent text-[#141414] border-transparent hover:bg-[#F7F3EB]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsCommandPaletteOpen(true)}
                className="neo-btn-white w-10 h-10 inline-flex items-center justify-center"
                aria-label="Buka pencarian cepat (Ctrl+K)"
                title="Cari cepat (Ctrl+K)"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="neo-btn-theme inline-flex items-center justify-center text-sm px-4 py-2 min-h-[40px]"
              >
                Hubungi
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border-2 border-[#141414] theme-accent-bg text-[#141414] shadow-[2px_2px_0_0_#141414] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              aria-label={mobileMenuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 stroke-[2.5]" aria-hidden="true" /> : <Menu className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-3 pt-3 border-t-2 border-[#141414] flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-3.5 py-2.5 min-h-[44px] rounded-xl text-sm font-bold border-2 flex items-center ${
                      isActive
                        ? 'theme-accent-bg text-[#141414] border-[#141414]'
                        : 'bg-white text-[#141414] border-transparent'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="pt-2 mt-1 border-t-2 border-[#141414] grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsResumeOpen(true);
                  }}
                  className="neo-btn-white min-h-[44px] text-sm px-3 py-2 flex items-center justify-center"
                >
                  Resume CV
                </button>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="neo-btn-theme min-h-[44px] text-sm px-3 py-2 flex items-center justify-center"
                >
                  Hubungi
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
      />
    </>
  );
};
