import React, { useState, useEffect, useRef } from 'react';
import { Search, ArrowRight, ExternalLink, Copy, Share2, FileText, X, FolderGit2, Code2, Film, User, Send } from 'lucide-react';
import { useToast } from './Toast';

interface CommandItem {
  id: string;
  title: string;
  category: 'Navigasi' | 'Aksi' | 'Tautan Luar';
  icon: React.ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onOpenResume }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  const commands: CommandItem[] = [
    {
      id: 'nav-projects',
      title: 'Projek Pilihan (Tanabrew, Nostra, dll)',
      category: 'Navigasi',
      icon: <FolderGit2 className="w-4 h-4" aria-hidden="true" />,
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'nav-skills',
      title: 'Tech Stack & Tools',
      category: 'Navigasi',
      icon: <Code2 className="w-4 h-4" aria-hidden="true" />,
      action: () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'nav-creative',
      title: 'Video & Produksi Konten (CapCut)',
      category: 'Navigasi',
      icon: <Film className="w-4 h-4" aria-hidden="true" />,
      action: () => {
        document.getElementById('creative')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'nav-about',
      title: 'Tentang Saya',
      category: 'Navigasi',
      icon: <User className="w-4 h-4" aria-hidden="true" />,
      action: () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'nav-contact',
      title: 'Kontak & Kirim Pesan',
      category: 'Navigasi',
      icon: <Send className="w-4 h-4" aria-hidden="true" />,
      action: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    },
    {
      id: 'act-resume',
      title: 'Buka Resume CV',
      category: 'Aksi',
      icon: <FileText className="w-4 h-4" aria-hidden="true" />,
      action: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: 'act-copy-email',
      title: 'Salin Email (danialgobel26@gmail.com)',
      category: 'Aksi',
      icon: <Copy className="w-4 h-4" aria-hidden="true" />,
      action: () => {
        navigator.clipboard.writeText('danialgobel26@gmail.com');
        showToast('Alamat email berhasil disalin!');
        onClose();
      },
    },
    {
      id: 'act-copy-url',
      title: 'Salin Tautan Portofolio',
      category: 'Aksi',
      icon: <Share2 className="w-4 h-4" aria-hidden="true" />,
      action: () => {
        navigator.clipboard.writeText(window.location.origin || 'https://danial-portfolio-inky.vercel.app');
        showToast('Tautan portofolio berhasil disalin!');
        onClose();
      },
    },
    {
      id: 'link-github',
      title: 'GitHub (@danialgobel)',
      category: 'Tautan Luar',
      icon: <ExternalLink className="w-4 h-4" aria-hidden="true" />,
      action: () => {
        window.open('https://github.com/danialgobel', '_blank');
        onClose();
      },
    },
    {
      id: 'link-instagram',
      title: 'Instagram (@danialgobell)',
      category: 'Tautan Luar',
      icon: <ExternalLink className="w-4 h-4" aria-hidden="true" />,
      action: () => {
        window.open('https://www.instagram.com/danialgobell/', '_blank');
        onClose();
      },
    },
    {
      id: 'link-tiktok',
      title: 'TikTok (@danialgobelll)',
      category: 'Tautan Luar',
      icon: <ExternalLink className="w-4 h-4" aria-hidden="true" />,
      action: () => {
        window.open('https://www.tiktok.com/@danialgobelll', '_blank');
        onClose();
      },
    },
  ];

  const filteredCommands = commands.filter(
    (cmd) =>
      cmd.title.toLowerCase().includes(query.toLowerCase()) ||
      cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setSelectedIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = globalThis.setTimeout(() => inputRef.current?.focus(), 0);
    return () => {
      document.body.style.overflow = prevOverflow;
      globalThis.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + (filteredCommands.length || 1)) % (filteredCommands.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        filteredCommands[selectedIndex]?.action();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-start justify-center pt-16 sm:pt-24 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div onClick={onClose} className="absolute inset-0 bg-black/65" />

      <div className="relative w-full max-w-xl neo-card z-10 overflow-hidden flex flex-col">
        <div className="flex items-center gap-3 px-4 py-3 border-b-[2.5px] border-[#141414] bg-[#FFD646]">
          <Search className="w-4 h-4 text-[#141414] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari navigasi atau perintah..."
            enterKeyHint="search"
            className="w-full bg-transparent text-base sm:text-sm font-bold text-[#141414] placeholder-[#141414]/60 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl bg-white border-2 border-[#141414] shrink-0"
            aria-label="Tutup Command Palette"
          >
            <X className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto scroll-contain p-2 flex flex-col gap-1 bg-white">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center font-mono text-xs font-bold text-[#454545]">
              Tidak ada hasil untuk &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={cmd.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full px-3 py-2.5 min-h-[44px] rounded-xl flex items-center justify-between text-left border-2 ${
                    isSelected
                      ? 'bg-[#9EC5FE] text-[#141414] border-[#141414] shadow-[2px_2px_0_0_#141414]'
                      : 'bg-white text-[#141414] border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-1.5 rounded-lg bg-white border-2 border-[#141414] shrink-0">
                      {cmd.icon}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs sm:text-sm font-bold truncate">{cmd.title}</span>
                      <span className="font-mono text-[10px] font-bold text-[#454545]">
                        {cmd.category}
                      </span>
                    </div>
                  </div>
                  {isSelected && <ArrowRight className="w-4 h-4 shrink-0 ml-2" aria-hidden="true" />}
                </button>
              );
            })
          )}
        </div>

        <div className="hidden sm:flex px-4 py-2 border-t-2 border-[#141414] bg-[#F7F3EB] items-center justify-between font-mono text-[11px] font-bold text-[#141414]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigasi</span>
            <span>Enter Pilih</span>
            <span>Esc Tutup</span>
          </div>
          <span>DanialGobel</span>
        </div>
      </div>
    </div>
  );
};
