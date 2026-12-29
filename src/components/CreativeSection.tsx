import React from 'react';
import { CREATIVE_EXPERIENCE } from '../data/portfolioData';
import { TechIcon } from './TechIcons';
import { motion } from 'motion/react';
import { sectionHeaderVariants, featuredCardVariants } from '../utils/animationVariants';

export const CreativeSection: React.FC = () => {
  return (
    <section id="creative" className="bg-[#FFF0E9] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-[2.5px] border-[#141414]">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">

        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionHeaderVariants}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display text-[#141414]">
              Video &amp; Produksi Konten
            </h2>
            <p className="max-w-lg text-sm sm:text-base text-[#2B2B2B] font-medium leading-relaxed">
              3+ tahun pengalaman editing, sound design, dan motion pakai CapCut Desktop.
            </p>
          </div>
          <span className="neo-pill bg-[#FFA883] self-start md:self-auto px-3.5 py-1.5 text-xs shadow-[2px_2px_0_0_#141414]">
            100+ Video Produksi
          </span>
        </motion.div>

        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.12 }}
          variants={featuredCardVariants}
          className="neo-card overflow-hidden"
        >
          <div className="bg-[#FFA883] border-b-[2.5px] border-[#141414] px-5 sm:px-7 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold text-[#141414]">
            <div className="flex items-center gap-2">
              <TechIcon name="capcut" size={15} className="w-4 h-4" />
              <span>CapCut Desktop Workspace</span>
            </div>
            <span>4K 60FPS Draft</span>
          </div>

          <div className="p-5 sm:p-8 flex flex-col gap-6">
            <div className="rounded-2xl border-[2.5px] border-[#141414] shadow-[4px_4px_0_0_#141414] overflow-hidden bg-[#141414]">
              <img
                src="/images/capcut-project-preview.webp"
                alt="CapCut Desktop Real Video Editing Timeline"
                loading="lazy"
                width={1280}
                height={720}
                className="w-full h-auto max-h-[460px] object-cover object-top"
              />
            </div>

            <p className="text-sm sm:text-base text-[#2B2B2B] leading-relaxed max-w-3xl">
              {CREATIVE_EXPERIENCE.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {CREATIVE_EXPERIENCE.capabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#F7F3EB] border-2 border-[#141414] flex flex-col gap-1.5"
                >
                  <div className="font-display text-sm text-[#141414]">{cap.title}</div>
                  <p className="text-xs text-[#454545] leading-relaxed">{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
