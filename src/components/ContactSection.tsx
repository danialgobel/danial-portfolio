import React, { useState } from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { MapPin, Send, Check, Copy, MessageSquare, Loader2, Share2, ArrowUpRight } from 'lucide-react';
import { TechIcon } from './TechIcons';
import { motion } from 'motion/react';
import { sectionHeaderVariants, staggeredCardVariants } from '../utils/animationVariants';
import { useToast } from './Toast';

export const ContactSection: React.FC = () => {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', contact: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const email = PERSONAL_INFO.email;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    showToast('Alamat email berhasil disalin!');
    globalThis.setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPortfolioLink = () => {
    const url = window.location.origin || 'https://danial-portfolio-inky.vercel.app';
    navigator.clipboard.writeText(url);
    showToast('Tautan portofolio berhasil disalin!');
  };

  const handleShareWhatsApp = () => {
    const url = window.location.origin || 'https://danial-portfolio-inky.vercel.app';
    const text = encodeURIComponent(`Halo! Cek web portofolio Danial Habib Abdillah (Informatics Student, Digital Creator & Video Editor): ${url}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleSubmitMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.contact.trim() || !formData.message.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'MESSAGE',
          senderName: formData.name.trim(),
          senderContact: formData.contact.trim(),
          senderMessage: formData.message.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
      }

      setFormSubmitted(true);
      setFormData({ name: '', contact: '', message: '' });
      showToast('Pesan berhasil terkirim langsung ke Danial!');
      globalThis.setTimeout(() => setFormSubmitted(false), 4000);
    } catch {
      showToast('Gagal mengirim pesan. Silakan hubungi via email langsung.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 px-3 sm:px-6 lg:px-8 border-b-[3px] border-black">
      <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8">

        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionHeaderVariants}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-[3px] border-black pb-5"
        >
          <div className="flex flex-col gap-2">
            <span className="neo-badge self-start px-2.5 py-1 text-xs uppercase">
              06 / Contact
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display tracking-tight text-black uppercase">
              Mulai Diskusi Proyek
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#2A2A2A] font-medium leading-relaxed">
            Terbuka untuk kolaborasi web/mobile app, otomasi sistem, maupun kebutuhan video editing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">

          {/* Left Column: Direct Message Form */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <motion.div
              custom={0}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggeredCardVariants}
              className="neo-card-lg overflow-hidden"
            >
              <div className="bg-[#FFDB33] border-b-[3px] border-black px-5 py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-black">
                  <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Kirim Pesan Langsung</span>
                </div>
                <span className="bg-black text-[#FFDB33] px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
                  Direct Inbox
                </span>
              </div>

              <div className="p-5 sm:p-8 flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg sm:text-xl font-display text-black uppercase">
                    Ada Rencana Proyek atau Pertanyaan?
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2A2A2A] leading-relaxed">
                    Tulis pesanmu di bawah. Notifikasi masuk langsung ke ponsel saya.
                  </p>
                </div>

                <form onSubmit={handleSubmitMessage} className="flex flex-col gap-4 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-name" className="font-mono text-xs font-bold uppercase text-black">
                        Nama
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={120}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Nama kamu"
                        className="neo-input px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm placeholder-[#666]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-info" className="font-mono text-xs font-bold uppercase text-black">
                        WhatsApp / Email
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        required
                        maxLength={160}
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                        placeholder="0812xxxx atau email@domain.com"
                        className="neo-input px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm placeholder-[#666]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-message" className="font-mono text-xs font-bold uppercase text-black">
                      Pesan / Ringkasan Proyek
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      maxLength={950}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Ceritakan gambaran kebutuhan proyek, video editing, atau sistem yang ingin dibuat..."
                      className="neo-input px-3.5 py-2.5 text-base sm:text-sm placeholder-[#666] resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="neo-btn-primary px-5 py-3 min-h-[44px] font-mono uppercase text-xs flex items-center gap-2 disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Mengirim…</span>
                        </>
                      ) : formSubmitted ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Terkirim</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" aria-hidden="true" />
                          <span>Kirim Pesan</span>
                        </>
                      )}
                    </button>

                    <span className="font-mono text-[11px] font-bold text-[#4A4A4A]">
                      Dikirim aman via endpoint server
                    </span>
                  </div>
                </form>
              </div>
            </motion.div>

            <motion.div
              custom={1}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggeredCardVariants}
              className="neo-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
            >
              <div className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-black shrink-0" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-display text-sm text-black uppercase">Yogyakarta, Indonesia</span>
                  <span className="font-mono text-xs text-[#4A4A4A]">Universitas Ahmad Dahlan (UAD)</span>
                </div>
              </div>
              <span className="neo-badge px-2.5 py-1 text-[11px] uppercase self-start sm:self-auto">
                Base
              </span>
            </motion.div>
          </div>

          {/* Right Column: Email, Share & Social */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <motion.div
              custom={2}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggeredCardVariants}
              className="neo-card p-5 sm:p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between pb-3 border-b-2 border-black">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-black">
                  <TechIcon name="gmail" size={18} className="w-4.5 h-4.5 shrink-0" />
                  <span>Google Gmail</span>
                </div>
                <span className="neo-badge px-2 py-0.5 text-[10px] uppercase">Respon Cepat</span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] font-bold uppercase text-[#4A4A4A]">
                  Email Resmi
                </span>
                <span className="text-base sm:text-lg font-display text-black break-all">
                  {email}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={`mailto:${email}?subject=Kolaborasi%20Proyek%20Digital%20-%20Danial%20Habib`}
                  className="neo-btn-primary px-4 py-2.5 min-h-[44px] font-mono uppercase text-xs inline-flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kirim Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="neo-btn-secondary px-4 py-2.5 min-h-[44px] font-mono uppercase text-xs inline-flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            <motion.div
              custom={3}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggeredCardVariants}
              className="neo-card p-5 flex flex-col gap-3"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-black pb-2.5 border-b-2 border-black">
                <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Bagikan Portofolio</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="neo-btn-primary inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] text-xs font-mono uppercase"
                >
                  <TechIcon name="whatsapp" size={14} className="w-3.5 h-3.5 shrink-0" />
                  <span>WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyPortfolioLink}
                  className="neo-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] text-xs font-mono uppercase"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Salin Tautan</span>
                </button>
              </div>
            </motion.div>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-bold uppercase text-[#4A4A4A]">
                Social &amp; Repos
              </span>

              <div className="flex flex-col gap-2.5">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.platform}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-card neo-interactive p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 bg-[#F5ECE7] border-2 border-black shrink-0">
                        <TechIcon name={link.iconName} size={16} className="w-4 h-4 text-black" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-display text-sm text-black uppercase truncate">
                          {link.platform}
                        </span>
                        <span className="font-mono text-xs text-[#4A4A4A] truncate">
                          {link.label}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight className="w-4 h-4 text-black shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
