import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { sectionHeaderVariants, staggeredCardVariants } from '../utils/animationVariants';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-transparent py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">

        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionHeaderVariants}
          className="flex flex-col gap-2"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display text-[#141414]">
            Tentang Saya
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            custom={0}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggeredCardVariants}
            className="lg:col-span-7 neo-card p-6 sm:p-8 flex flex-col justify-between gap-5"
          >
            <div className="flex items-center gap-3.5 pb-4 border-b-2 border-[#141414]">
              <div className="p-2.5 rounded-xl bg-[#FFD646] border-2 border-[#141414] shadow-[2px_2px_0_0_#141414]">
                <GraduationCap className="w-5 h-5 text-[#141414]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-display text-[#141414]">
                  Mahasiswa Teknik Informatika
                </h3>
                <p className="font-mono text-xs font-bold text-[#454545]">
                  Universitas Ahmad Dahlan (UAD), Yogyakarta
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#2B2B2B] leading-relaxed font-medium">
              Halo, saya <strong className="font-bold text-[#141414]">Danial Habib Abdillah</strong>. Sehari-hari saya menggabungkan pengembangan web &amp; mobile dengan produksi video konten. Terbiasa menangani proyek dari rancangan antarmuka, integrasi database realtime, sampai rilis yang siap dipakai pengguna.
            </p>
          </motion.div>

          <motion.div
            custom={1}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggeredCardVariants}
            className="lg:col-span-5 neo-card !bg-[#D4B5FF] p-6 sm:p-8 flex flex-col justify-between gap-4"
          >
            <span className="font-mono text-xs font-bold text-[#141414]">
              Prinsip Kerja
            </span>
            <blockquote className="text-base sm:text-lg lg:text-xl text-[#141414] font-display leading-snug">
              &ldquo;{PERSONAL_INFO.aboutQuote}&rdquo;
            </blockquote>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
