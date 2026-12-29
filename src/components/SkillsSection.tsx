import React from 'react';
import { SKILLS_CATEGORIES } from '../data/portfolioData';
import { TechIcon } from './TechIcons';
import { Layers, Cpu, Code2 } from 'lucide-react';
import { motion } from 'motion/react';
import { sectionHeaderVariants, staggeredCardVariants } from '../utils/animationVariants';

const CARD_COLORS = ['#9EC5FE', '#7EE0A3', '#FFA883'];

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="bg-[#ECF4FF] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-y-[2.5px] border-[#141414]">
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
              Tech Stack &amp; Tools
            </h2>
            <p className="max-w-lg text-sm sm:text-base text-[#2B2B2B] font-medium leading-relaxed">
              Perangkat yang saya pakai sehari-hari untuk membangun web, aplikasi mobile, cloud, dan produksi video.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILLS_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.categoryName}
              custom={idx}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggeredCardVariants}
              className="neo-card overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div
                  className="px-5 py-3.5 border-b-[2.5px] border-[#141414] flex items-center gap-2.5"
                  style={{ backgroundColor: CARD_COLORS[idx] || '#FFD646' }}
                >
                  {idx === 0 && <Code2 className="w-4 h-4 shrink-0 text-[#141414]" aria-hidden="true" />}
                  {idx === 1 && <Cpu className="w-4 h-4 shrink-0 text-[#141414]" aria-hidden="true" />}
                  {idx === 2 && <Layers className="w-4 h-4 shrink-0 text-[#141414]" aria-hidden="true" />}
                  <h3 className="font-display text-base text-[#141414]">
                    {category.categoryName}
                  </h3>
                </div>

                <div className="p-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F7F3EB] border-2 border-[#141414] font-mono text-xs font-bold text-[#141414]"
                    >
                      <TechIcon name={skill.iconKey} size={14} className="w-3.5 h-3.5 shrink-0" />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-5 pb-5">
                <p className="text-xs text-[#454545] font-medium leading-relaxed">
                  {category.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
