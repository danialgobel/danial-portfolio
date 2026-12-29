import React, { useState } from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { Send, Check, Copy, Loader2, ArrowUpRight } from 'lucide-react';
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
    <section id="contact" className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t-[2.5px] border-[#141414]">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">

        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionHeaderVariants}
          className="flex flex-col gap-2"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display text-[#141414]">
            Mulai Diskusi Proyek
          </h2>
          <p className="max-w-lg text-sm sm:text-base text-[#454545] font-medium leading-relaxed">
            Terbuka untuk kolaborasi web/mobile app, otomasi sistem, maupun kebutuhan video editing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* Direct Message Form */}
          <motion.div
            custom={0}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggeredCardVariants}
            className="lg:col-span-7 neo-card overflow-hidden"
          >
            <div className="bg-[#FFD646] border-b-[2.5px] border-[#141414] px-6 py-3">
              <span className="font-display text-sm text-[#141414]">
                Kirim Pesan Langsung
              </span>
            </div>

            <form onSubmit={handleSubmitMessage} className="p-5 sm:p-7 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="font-mono text-xs font-bold text-[#141414]">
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
                  <label htmlFor="contact-info" className="font-mono text-xs font-bold text-[#141414]">
                    WhatsApp atau Email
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
                <label htmlFor="contact-message" className="font-mono text-xs font-bold text-[#141414]">
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  maxLength={950}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Ceritakan singkat kebutuhan proyek atau kolaborasi yang ingin didiskusikan..."
                  className="neo-input px-3.5 py-2.5 text-base sm:text-sm placeholder-[#666] resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="neo-btn-yellow px-6 py-3 min-h-[46px] text-sm inline-flex items-center gap-2 disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Mengirim…</span>
                    </>
                  ) : formSubmitted ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Pesan Terkirim</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Kirim Pesan</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Email & Socials */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <motion.div
              custom={1}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggeredCardVariants}
              className="neo-card !bg-[#E8F9EE] p-5 sm:p-6 flex flex-col gap-4"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#141414]">
                <TechIcon name="gmail" size={18} className="w-4.5 h-4.5 shrink-0" />
                <span>Email Resmi</span>
              </div>

              <span className="text-base sm:text-lg font-display text-[#141414] break-all">
                {email}
              </span>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${email}?subject=Kolaborasi%20Proyek%20Digital%20-%20Danial%20Habib`}
                  className="neo-btn-dark px-4 py-2.5 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kirim Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="neo-btn-white px-4 py-2.5 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            <div className="flex flex-col gap-2.5">
              {SOCIAL_LINKS.filter((l) => l.platform !== 'Google Email').map((link) => (
                <a
                  key={link.platform}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-card-soft neo-lift p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-[#F7F3EB] border-2 border-[#141414] shrink-0">
                      <TechIcon name={link.iconName} size={16} className="w-4 h-4 text-[#141414]" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-display text-sm text-[#141414] truncate">
                        {link.platform}
                      </span>
                      <span className="font-mono text-xs text-[#454545] truncate">
                        {link.label}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#141414] shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
