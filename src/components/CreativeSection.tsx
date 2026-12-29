import React from 'react';
import { CREATIVE_EXPERIENCE } from '../data/portfolioData';
import { TechIcon } from './TechIcons';
import { motion } from 'motion/react';
import { sectionHeaderVariants, featuredCardVariants } from '../utils/animationVariants';

export const CreativeSection: React.FC = () => {
  return (
    <section id="creative" className="py-12 sm:py-16 px-3 sm:px-6 lg:px-8 border-b-[3px] border-black">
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
              04 / Creative Media
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display tracking-tight text-black uppercase">
              Video &amp; Produksi Konten
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#2A2A2A] font-medium leading-relaxed">
            3+ tahun pengalaman editing, sound design, dan motion menggunakan CapCut Desktop.
          </p>
        </motion.div>

        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.12 }}
          variants={featuredCardVariants}
          className="neo-card-lg overflow-hidden"
        >
          <div className="bg-black text-[#FFDB33] border-b-[3px] border-black px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold">
            <div className="flex items-center gap-2">
              <TechIcon name="capcut" size={14} className="w-3.5 h-3.5" />
              <span>CapCut Desktop Production Workspace</span>
            </div>
            <span>4K 60FPS Draft</span>
          </div>

          <div className="p-5 sm:p-8 flex flex-col gap-6">
            <div className="border-[2.5px] border-black bg-black shadow-[4px_4px_0_0_#000] overflow-hidden">
              <img
                src="/images/capcut-project-preview.webp"
                alt="CapCut Desktop Real Video Editing Timeline"
                loading="lazy"
                width={1280}
                height={720}
                className="w-full h-auto max-h-[480px] object-cover object-top"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="neo-badge inline-flex items-center gap-2 px-3 py-1.5 text-xs uppercase">
                <TechIcon name="capcut" size={15} className="w-3.5 h-3.5" />
                <span>CapCut Desktop Specialist · 3+ Tahun</span>
              </div>
              <span className="font-mono text-xs font-bold text-[#4A4A4A]">
                100+ Video Produksi
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-xl sm:text-2xl font-display text-black uppercase">
                Pacing Presisi, Motion &amp; Storytelling
              </h3>
              <p className="text-sm sm:text-base text-[#2A2A2A] leading-relaxed max-w-4xl">
                {CREATIVE_EXPERIENCE.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-1">
              {CREATIVE_EXPERIENCE.capabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#F5ECE7] border-2 border-black shadow-[3px_3px_0_0_#000] flex flex-col gap-1.5"
                >
                  <div className="font-display text-sm text-black uppercase">{cap.title}</div>
                  <p className="text-xs text-[#2A2A2A] leading-relaxed">{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
