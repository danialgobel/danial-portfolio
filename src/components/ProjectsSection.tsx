import React, { useState, useEffect } from 'react';
import { ExternalLink, CheckCircle2, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { TechIcon } from './TechIcons';
import { motion, AnimatePresence } from 'motion/react';
import { sectionHeaderVariants, featuredCardVariants, staggeredCardVariants, EASE_OUT } from '../utils/animationVariants';

type CategoryFilter = 'all' | 'apps' | 'creative' | 'lab';

const matchCategory = (p: ProjectItem, cat: CategoryFilter) => {
  if (cat === 'all') return true;
  if (cat === 'apps') return p.category === 'Mobile App' || p.category === 'Web App';
  if (cat === 'creative') return p.category === 'Creative Web' || p.category === 'Agency Website';
  if (cat === 'lab') return p.category === 'Automation & AI';
  return true;
};

const getCategoryColor = (category: ProjectItem['category']): string => {
  switch (category) {
    case 'Mobile App':
    case 'Web App':
      return '#7EE0A3'; // Mint
    case 'Creative Web':
      return '#D4B5FF'; // Lilac
    case 'Agency Website':
      return '#9EC5FE'; // Sky
    case 'Automation & AI':
      return '#FFD646'; // Yellow
    default:
      return '#FFD646';
  }
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const categories = [
    { id: 'all' as const, label: 'Semua', count: PROJECTS_DATA.length },
    { id: 'apps' as const, label: 'Apps', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'apps')).length },
    { id: 'creative' as const, label: 'Web & Kreatif', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'creative')).length },
    { id: 'lab' as const, label: 'Otomasi', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'lab')).length },
  ];

  const tanabrew = PROJECTS_DATA.find((p) => p.id === 'tanabrew');
  const filteredProjects = PROJECTS_DATA.filter((p) => matchCategory(p, selectedCategory));
  const showFeatured = Boolean(
    tanabrew && (selectedCategory === 'all' || selectedCategory === 'apps') && filteredProjects.some((p) => p.id === 'tanabrew')
  );
  const gridProjects = filteredProjects.filter((p) => (showFeatured ? p.id !== 'tanabrew' : true));

  return (
    <section id="projects" className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">

        {/* Header */}
        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionHeaderVariants}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display text-[#141414]">
              Projek Pilihan
            </h2>
            <p className="max-w-lg text-sm sm:text-base text-[#454545] font-medium leading-relaxed">
              Aplikasi bisnis multi-platform, website agensi, dan arsip kreatif yang pernah dibangun.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-full text-xs font-mono font-bold border-2 border-[#141414] flex items-center gap-1.5 transition-transform duration-100 active:translate-y-[2px] ${
                    isActive
                      ? 'bg-[#9EC5FE] text-[#141414] shadow-[2px_2px_0_0_#141414]'
                      : 'bg-[#F7F3EB] text-[#141414] hover:bg-[#ECF4FF]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="opacity-70">{cat.count}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* FEATURED: TANABREW (Mint theme, clean, no nested duplicate boxes) */}
        {showFeatured && tanabrew && (
          <motion.article
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.1 }}
            variants={featuredCardVariants}
            className="neo-card overflow-hidden"
          >
            <div className="bg-[#7EE0A3] border-b-[2.5px] border-[#141414] px-5 sm:px-7 py-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-[#141414]">
                Studi Kasus Utama · Mobile &amp; Web App
              </span>
              <span className="font-mono text-xs font-bold text-[#141414]">
                Tanabrew
              </span>
            </div>

            <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Screenshot */}
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setSelectedProject(tanabrew)}
                  className="block w-full rounded-2xl border-[2.5px] border-[#141414] shadow-[4px_4px_0_0_#141414] overflow-hidden bg-[#141414]"
                  aria-label="Baca studi kasus Tanabrew"
                >
                  <img
                    src="/images/tanabrew-preview.webp"
                    alt="Tanabrew Dashboard System Preview"
                    loading="lazy"
                    width={1280}
                    height={720}
                    className="w-full h-auto max-h-[380px] object-cover object-top"
                  />
                </button>
              </div>

              {/* Info */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-2xl sm:text-3xl font-display text-[#141414]">
                    Tanabrew Platform
                  </h3>
                  <p className="text-sm font-bold text-[#454545]">
                    {tanabrew.tagline}
                  </p>
                  <p className="text-sm text-[#2B2B2B] leading-relaxed pt-1">
                    {tanabrew.description}
                  </p>
                </div>

                {/* Single clean feature list (no duplicate Module 01/02/03) */}
                <ul className="grid grid-cols-2 gap-2 text-xs font-bold text-[#141414]">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#141414] shrink-0" aria-hidden="true" />
                    <span>Real-time Ledger</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#141414] shrink-0" aria-hidden="true" />
                    <span>Auto Invoice</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#141414] shrink-0" aria-hidden="true" />
                    <span>Android &amp; iOS</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#141414] shrink-0" aria-hidden="true" />
                    <span>Cloud Firestore</span>
                  </li>
                </ul>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(tanabrew)}
                    className="neo-btn-mint px-4 py-2.5 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                  >
                    <span>Baca Studi Kasus</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {tanabrew.instagramUrl && (
                    <a
                      href={tanabrew.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-white px-4 py-2.5 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* COLOR-CODED PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gridProjects.map((project, idx) => {
            const accent = getCategoryColor(project.category);
            return (
              <motion.article
                key={project.id}
                custom={idx}
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.12 }}
                variants={staggeredCardVariants}
                className="neo-card neo-lift overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Color-coded header strip */}
                  <div
                    className="border-b-[2.5px] border-[#141414] px-5 py-2.5 flex items-center justify-between gap-2"
                    style={{ backgroundColor: accent }}
                  >
                    <span className="font-mono text-xs font-bold text-[#141414]">
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#141414]/80 truncate">
                      {project.liveUrl ? 'Live Website' : project.statusText}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col gap-4">
                    {project.imageSrc && (
                      project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="relative rounded-xl border-2 border-[#141414] overflow-hidden bg-[#141414] aspect-[16/9] block"
                        >
                          <img
                            src={project.imageSrc}
                            alt={project.title}
                            loading="lazy"
                            width={960}
                            height={540}
                            className="w-full h-full object-cover object-top"
                          />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="rounded-xl border-2 border-[#141414] overflow-hidden bg-[#141414] aspect-[16/9] block w-full"
                        >
                          <img
                            src={project.imageSrc}
                            alt={project.title}
                            loading="lazy"
                            width={960}
                            height={540}
                            className="w-full h-full object-cover object-top"
                          />
                        </button>
                      )
                    )}

                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-xl sm:text-2xl font-display text-[#141414]">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#2B2B2B] leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F7F3EB] border border-[#141414] font-mono text-[11px] font-bold text-[#141414]"
                        >
                          <TechIcon name={tech} size={12} className="w-3 h-3 shrink-0" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-mono font-bold text-[#141414] underline underline-offset-4 decoration-2 hover:decoration-[#FFD646] min-h-[44px] inline-flex items-center gap-1"
                  >
                    <span>Lihat Detail</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-white px-3.5 py-2 min-h-[40px] text-xs inline-flex items-center gap-1.5"
                    >
                      <span>Buka Web</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/65"
            />

            <motion.div
              initial={{ opacity: 0, transform: 'scale(0.96) translateY(8px)' }}
              animate={{ opacity: 1, transform: 'scale(1) translateY(0px)' }}
              exit={{ opacity: 0, transform: 'scale(0.97) translateY(4px)' }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="relative w-full max-w-2xl max-h-[85dvh] overflow-y-auto scroll-contain neo-card z-10"
            >
              <div
                className="border-b-[2.5px] border-[#141414] p-5 sm:p-6 flex items-start justify-between gap-4"
                style={{ backgroundColor: getCategoryColor(selectedProject.category) }}
              >
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs font-bold text-[#141414]">
                    {selectedProject.category} · {selectedProject.statusText}
                  </span>
                  <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-display text-[#141414]">
                    {selectedProject.title}
                  </h3>
                  <span className="text-xs sm:text-sm font-bold text-[#141414]/85">
                    {selectedProject.tagline}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white border-2 border-[#141414] shadow-[2px_2px_0_0_#141414] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none shrink-0"
                  aria-label="Tutup"
                >
                  <X className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 sm:p-7 flex flex-col gap-5 text-sm text-[#2B2B2B] leading-relaxed">
                <p>{selectedProject.description}</p>

                {selectedProject.detailedCaseStudy?.keyFeatures && (
                  <div className="flex flex-col gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#141414]">
                      Fitur Utama
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.detailedCaseStudy.keyFeatures.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2 p-3 rounded-xl bg-[#F7F3EB] border-2 border-[#141414] text-xs font-medium text-[#141414]">
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs font-bold text-[#141414]">
                    Teknologi
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F3EB] border-2 border-[#141414] font-mono text-xs font-bold text-[#141414]"
                      >
                        <TechIcon name={tech} size={13} className="w-3.5 h-3.5 shrink-0" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t-2 border-[#141414]">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="neo-btn-white px-4 py-2.5 min-h-[44px] text-xs"
                  >
                    Tutup
                  </button>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-yellow inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs"
                    >
                      <span>Kunjungi Website</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
