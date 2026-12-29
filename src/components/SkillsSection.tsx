import React from 'react';
import { SKILLS_CATEGORIES } from '../data/portfolioData';
import { TechIcon } from './TechIcons';
import { Layers, Cpu, Code2 } from 'lucide-react';
import { motion } from 'motion/react';
import { sectionHeaderVariants, staggeredCardVariants } from '../utils/animationVariants';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-12 sm:py-16 px-3 sm:px-6 lg:px-8 border-b-[3px] border-black">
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
              03 / Tech Stack
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display tracking-tight text-black uppercase">
              Arsitektur &amp; Stack
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#2A2A2A] font-medium leading-relaxed">
            Kombinasi teknologi untuk Web Apps, Mobile Systems (Android &amp; iOS), Firebase Cloud, serta produksi video kreatif.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {SKILLS_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.categoryName}
              custom={idx}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.15 }}
              variants={staggeredCardVariants}
              className="neo-card flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className={`px-5 py-3.5 border-b-[2.5px] border-black flex items-center justify-between gap-2 ${idx === 2 ? 'bg-[#FFDB33]' : 'bg-[#F5ECE7]'}`}>
                  <div className="flex items-center gap-2 min-w-0">
                    {idx === 0 && <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    {idx === 1 && <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    {idx === 2 && <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    <h3 className="font-display text-base text-black uppercase truncate">
                      {category.categoryName}
                    </h3>
                  </div>
                  <span className="bg-black text-white font-mono text-xs font-bold px-2 py-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                </div>

                <div className="p-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="neo-badge-white inline-flex items-center gap-2 px-3 py-1.5 text-xs shadow-[2px_2px_0_0_#000]"
                    >
                      <TechIcon name={skill.iconKey} size={14} className="w-3.5 h-3.5 shrink-0" />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-5 py-4 border-t-2 border-black bg-[#FAF6F3]">
                <p className="text-xs text-[#2A2A2A] font-medium leading-relaxed">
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
