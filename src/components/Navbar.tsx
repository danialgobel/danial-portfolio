import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Search } from 'lucide-react';
import { ResumeModal } from './ResumeModal';
import { CommandPalette } from './CommandPalette';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { label: 'Overview', code: '01', href: '#hero', id: 'hero' },
  { label: 'Projects', code: '02', href: '#projects', id: 'projects' },
  { label: 'Stack', code: '03', href: '#skills', id: 'skills' },
  { label: 'Video', code: '04', href: '#creative', id: 'creative' },
  { label: 'About', code: '05', href: '#about', id: 'about' },
  { label: 'Contact', code: '06', href: '#contact', id: 'contact' },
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
        <div className="max-w-7xl mx-auto neo-card px-3.5 sm:px-5 py-2.5">
          <div className="flex items-center justify-between gap-2">
            {/* Brand Lockup */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-2.5 min-w-0 shrink-0"
              aria-label="Danial Habib Abdillah - Home"
            >
              <div className="w-9 h-9 border-2 border-black bg-[#FFDB33] overflow-hidden shrink-0">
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

              <div className="flex flex-col leading-tight min-w-0">
                <span className="font-display text-sm sm:text-base tracking-tight text-black truncate">
                  Danial Habib
                </span>
                <span className="font-mono text-[10px] font-bold text-[#4A4A4A] uppercase truncate">
                  Dev &amp; Creator
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-3 py-1.5 text-xs font-mono font-bold border-2 transition-colors ${
                      isActive
                        ? 'bg-[#FFDB33] text-black border-black shadow-[2px_2px_0_0_#000]'
                        : 'bg-transparent text-black border-transparent hover:border-black hover:bg-[#FAE583]'
                    }`}
                  >
                    <span className="mr-1 opacity-70">{link.code}</span>
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Right Action Buttons */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsCommandPaletteOpen(true)}
                className="neo-btn-secondary inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-2"
                aria-label="Buka Command Palette (Ctrl+K)"
                title="Buka Command Palette (Ctrl+K)"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <kbd className="text-[10px] font-bold">Ctrl K</kbd>
              </button>

              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="neo-btn-secondary inline-flex items-center gap-1.5 text-xs px-3 py-2"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>CV</span>
              </button>

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="neo-btn-primary inline-flex items-center gap-1.5 text-xs px-3.5 py-2"
              >
                <span>Hubungi</span>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center border-2 border-black bg-[#FFDB33] text-black shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              aria-label={mobileMenuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 stroke-[2.5]" aria-hidden="true" /> : <Menu className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />}
            </button>
          </div>

          {/* Mobile Drawer (transform + opacity only, zero height layout reflow) */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-3 pt-3 border-t-2 border-black flex flex-col gap-1.5 pb-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-3 py-2.5 min-h-[44px] text-sm font-bold border-2 flex items-center justify-between ${
                      isActive
                        ? 'bg-[#FFDB33] text-black border-black shadow-[2px_2px_0_0_#000]'
                        : 'bg-white text-black border-transparent hover:border-black'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs">{link.code}</span>
                  </a>
                );
              })}

              <div className="pt-2 mt-1 border-t-2 border-black grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsResumeOpen(true);
                  }}
                  className="neo-btn-secondary min-h-[44px] text-xs px-3 py-2 flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume CV</span>
                </button>

                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="neo-btn-primary min-h-[44px] text-xs px-3 py-2 flex items-center justify-center"
                >
                  Hubungi Saya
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
