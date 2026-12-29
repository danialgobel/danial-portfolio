import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GraduationCap, MapPin, Film, Terminal, Code2 } from 'lucide-react';
import { motion } from 'motion/react';
import { sectionHeaderVariants, staggeredCardVariants } from '../utils/animationVariants';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-12 sm:py-16 px-3 sm:px-6 lg:px-8 border-b-[3px] border-black">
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
              05 / Background
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display tracking-tight text-black uppercase">
              Latar Belakang &amp; Fokus
            </h2>
          </div>
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#4A4A4A]">
            <MapPin className="w-3.5 h-3.5 text-black shrink-0" aria-hidden="true" />
            <span>Yogyakarta, ID (Universitas Ahmad Dahlan)</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">

          <div className="lg:col-span-7 flex flex-col gap-5">
            <motion.div
              custom={0}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggeredCardVariants}
              className="neo-card p-6 sm:p-8 flex flex-col gap-4"
            >
              <div className="flex items-center gap-3 pb-4 border-b-2 border-black">
                <div className="p-2.5 bg-[#FFDB33] border-2 border-black shadow-[2px_2px_0_0_#000]">
                  <GraduationCap className="w-5 h-5 text-black" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-display text-black uppercase">
                    Mahasiswa Teknik Informatika
                  </h3>
                  <p className="font-mono text-xs font-bold text-[#4A4A4A]">
                    Universitas Ahmad Dahlan (UAD), Yogyakarta
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#1F1F1F] leading-relaxed font-medium">
                Halo, saya <strong className="font-bold text-black">Danial Habib Abdillah</strong>. Fokus saya ada di pengembangan web, aplikasi mobile (Android &amp; iOS), otomasi alur kerja, dan video editing. Terbiasa mengerjakan proyek dari rancangan antarmuka, database realtime, sampai rilis yang siap dipakai.
              </p>
            </motion.div>

            <motion.div
              custom={1}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggeredCardVariants}
              className="neo-card-primary p-6 sm:p-8 flex flex-col gap-2.5"
            >
              <span className="font-mono text-xs font-bold uppercase text-black">
                Prinsip Kerja
              </span>
              <blockquote className="text-base sm:text-lg text-black font-display leading-snug">
                &ldquo;{PERSONAL_INFO.aboutQuote}&rdquo;
              </blockquote>
            </motion.div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <motion.div
              custom={0}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggeredCardVariants}
              className="neo-card p-5 flex flex-col gap-2"
            >
              <div className="flex items-center gap-2 font-display text-sm text-black uppercase">
                <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Web Platform Engineering</span>
              </div>
              <p className="text-xs sm:text-sm text-[#2A2A2A] leading-relaxed">
                Frontend React 19, TypeScript, dan Tailwind CSS yang terhubung ke Firebase Firestore dengan latensi rendah.
              </p>
            </motion.div>

            <motion.div
              custom={1}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggeredCardVariants}
              className="neo-card p-5 flex flex-col gap-2"
            >
              <div className="flex items-center gap-2 font-display text-sm text-black uppercase">
                <Terminal className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Mobile Client Integration</span>
              </div>
              <p className="text-xs sm:text-sm text-[#2A2A2A] leading-relaxed">
                Menghubungkan web admin dengan klien Android dan iOS dalam satu database cloud terpusat.
              </p>
            </motion.div>

            <motion.div
              custom={2}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggeredCardVariants}
              className="neo-card p-5 flex flex-col gap-2"
            >
              <div className="flex items-center gap-2 font-display text-sm text-black uppercase">
                <Film className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Creative Motion &amp; Video</span>
              </div>
              <p className="text-xs sm:text-sm text-[#2A2A2A] leading-relaxed">
                Pacing video dan editing rapi di CapCut Desktop untuk konten sosial media dan promosi brand.
              </p>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
