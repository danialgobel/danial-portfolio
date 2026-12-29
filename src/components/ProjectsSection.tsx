import React, { useState, useEffect } from 'react';
import { ExternalLink, CheckCircle2, ChevronRight, X, Smartphone, Globe, ArrowUpRight, Eye } from 'lucide-react';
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
    { id: 'apps' as const, label: 'Mobile & Web Apps', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'apps')).length },
    { id: 'creative' as const, label: 'Creative & Web', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'creative')).length },
    { id: 'lab' as const, label: 'Otomasi & Lab', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'lab')).length },
  ];

  const tanabrew = PROJECTS_DATA.find((p) => p.id === 'tanabrew');
  const filteredProjects = PROJECTS_DATA.filter((p) => matchCategory(p, selectedCategory));
  const showFeatured = Boolean(
    tanabrew && (selectedCategory === 'all' || selectedCategory === 'apps') && filteredProjects.some((p) => p.id === 'tanabrew')
  );
  const gridProjects = filteredProjects.filter((p) => (showFeatured ? p.id !== 'tanabrew' : true));

  return (
    <section id="projects" className="py-12 sm:py-16 px-3 sm:px-6 lg:px-8 border-b-[3px] border-black">
      <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8">

        {/* Section Header */}
        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionHeaderVariants}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-[3px] border-black pb-5"
        >
          <div className="flex flex-col gap-2">
            <span className="neo-badge self-start px-2.5 py-1 text-xs uppercase">
              02 / Selected Works
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display tracking-tight text-black uppercase">
              Projek &amp; Studi Kasus
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#2A2A2A] font-medium leading-relaxed">
            Dari platform operasional bisnis multi-platform sampai website agensi dan arsip kreatif.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 min-h-[44px] text-xs font-mono font-bold flex items-center gap-2 border-[2.5px] border-black transition-transform duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                  isActive
                    ? 'bg-black text-[#FFDB33] shadow-[3px_3px_0_0_#FFDB33]'
                    : 'bg-white text-black shadow-[3px_3px_0_0_#000] hover:bg-[#FAE583]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`px-1.5 py-0.5 text-[10px] font-bold border ${
                    isActive ? 'bg-[#FFDB33] text-black border-[#FFDB33]' : 'bg-[#F5ECE7] text-black border-black'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* FEATURED PROJECT: TANABREW */}
        {showFeatured && tanabrew && (
          <motion.article
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.1 }}
            variants={featuredCardVariants}
            className="neo-card-lg overflow-hidden"
          >
            {/* Top Yellow Header Bar */}
            <div className="bg-[#FFDB33] border-b-[3px] border-black px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-bold">
              <div className="flex items-center gap-2.5">
                <span className="bg-black text-[#FFDB33] px-2 py-0.5 uppercase text-[11px]">
                  Featured
                </span>
                <span className="text-black">Tanabrew (Multi-platform Ecosystem)</span>
              </div>
              <span className="text-black">Web App, Android, iOS</span>
            </div>

            <div className="p-5 sm:p-8 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs font-bold uppercase text-[#4A4A4A]">
                  Operasional Bisnis: Roastery &amp; Inventory Management
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display text-black uppercase">
                  Tanabrew Platform
                </h3>
                <p className="text-sm text-black font-bold">{tanabrew.tagline}</p>
                <p className="text-sm sm:text-base text-[#2A2A2A] leading-relaxed max-w-4xl">
                  {tanabrew.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {tanabrew.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="neo-badge-white inline-flex items-center gap-1.5 px-2.5 py-1 text-xs"
                    >
                      <TechIcon name={tech} size={13} className="w-3.5 h-3.5 shrink-0" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Screenshot Frame */}
              <div className="border-[2.5px] border-black bg-[#F5ECE7] p-3 sm:p-4 shadow-[4px_4px_0_0_#000] flex flex-col gap-3">
                <div className="flex items-center justify-between pb-2 border-b-2 border-black font-mono text-xs font-bold">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-3 h-3 bg-[#FFDB33] border-2 border-black shrink-0" aria-hidden="true" />
                    <span className="truncate text-black">tanabrew.app/dashboard</span>
                  </div>
                  <span className="bg-black text-white px-2 py-0.5 text-[10px] shrink-0">
                    LIVE v3.4.4
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(tanabrew)}
                  className="relative border-2 border-black bg-black overflow-hidden group text-left block w-full"
                  aria-label="Lihat studi kasus Tanabrew"
                >
                  <img
                    src="/images/tanabrew-preview.webp"
                    alt="Tanabrew Dashboard System Preview"
                    loading="lazy"
                    width={1280}
                    height={720}
                    className="w-full h-auto max-h-[380px] object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-black/90 text-[#FFDB33] px-4 py-2.5 font-mono text-xs font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                    <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Klik untuk baca studi kasus &amp; arsitektur Tanabrew</span>
                  </div>
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="p-3 bg-white border-2 border-black">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#4A4A4A]">Module 01</span>
                    <div className="text-sm font-bold text-black">Stock Ledger System</div>
                    <div className="text-xs text-[#4A4A4A]">Green &amp; Roasted Beans</div>
                  </div>
                  <div className="p-3 bg-white border-2 border-black">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#4A4A4A]">Module 02</span>
                    <div className="text-sm font-bold text-black">Auto Invoice Engine</div>
                    <div className="text-xs text-[#4A4A4A]">Kasir &amp; Faktur Transaksi</div>
                  </div>
                  <div className="p-3 bg-white border-2 border-black">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#4A4A4A]">Module 03</span>
                    <div className="text-sm font-bold text-black">Multi-Device Client</div>
                    <div className="text-xs text-[#4A4A4A]">Web App &amp; Mobile Sync</div>
                  </div>
                </div>
              </div>

              {/* Checklist & Actions */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold text-black flex-1">
                  <div className="flex items-center gap-1.5 p-2.5 bg-[#F5ECE7] border-2 border-black">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Real-time Ledger</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2.5 bg-[#F5ECE7] border-2 border-black">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Auto Invoice</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2.5 bg-[#F5ECE7] border-2 border-black">
                    <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Android &amp; iOS</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2.5 bg-[#F5ECE7] border-2 border-black">
                    <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Cloud Firestore</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(tanabrew)}
                    className="neo-btn-primary px-4 py-2.5 min-h-[44px] text-xs font-mono uppercase inline-flex items-center gap-1.5"
                  >
                    <span>Baca Case Study</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {tanabrew.instagramUrl && (
                    <a
                      href={tanabrew.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-secondary px-4 py-2.5 min-h-[44px] text-xs font-mono uppercase inline-flex items-center gap-1.5"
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

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {gridProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              custom={idx}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.12 }}
              variants={staggeredCardVariants}
              className="neo-card p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="neo-badge px-2.5 py-0.5 text-[11px] uppercase">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#4A4A4A] truncate">
                    {project.statusText}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="text-xl sm:text-2xl font-display text-black uppercase">
                    {project.title}
                  </h3>
                  <span className="text-xs font-mono font-bold text-[#4A4A4A]">
                    {project.tagline}
                  </span>
                  <p className="text-sm text-[#2A2A2A] leading-relaxed pt-1">
                    {project.description}
                  </p>
                </div>

                {project.imageSrc && (
                  project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative border-2 border-black bg-black aspect-[16/9] overflow-hidden group block shadow-[3px_3px_0_0_#000]"
                    >
                      <img
                        src={project.imageSrc}
                        alt={project.title}
                        loading="lazy"
                        width={960}
                        height={540}
                        className="w-full h-full object-cover object-top"
                      />
                      <span className="absolute top-2 right-2 bg-[#FFDB33] text-black border-2 border-black px-2 py-0.5 font-mono text-[10px] font-bold inline-flex items-center gap-1">
                        <span>Live</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="relative border-2 border-black bg-black aspect-[16/9] overflow-hidden block w-full shadow-[3px_3px_0_0_#000]"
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

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="neo-badge-white inline-flex items-center gap-1 px-2 py-0.5 text-[11px]"
                    >
                      <TechIcon name={tech} size={12} className="w-3 h-3 shrink-0" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t-2 border-black">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="neo-btn-secondary inline-flex items-center gap-1 text-xs font-mono uppercase px-3 py-2 min-h-[44px]"
                >
                  <span>Detail</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-primary inline-flex items-center gap-1 text-xs font-mono uppercase px-3.5 py-2 min-h-[44px]"
                    >
                      <span>Demo</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}

                  {project.instagramUrl && (
                    <a
                      href={project.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-dark inline-flex items-center gap-1 text-xs font-mono uppercase px-3.5 py-2 min-h-[44px]"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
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
              transition={{ duration: 0.18 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/70"
            />

            <motion.div
              initial={{ opacity: 0, transform: 'scale(0.96) translateY(8px)' }}
              animate={{ opacity: 1, transform: 'scale(1) translateY(0px)' }}
              exit={{ opacity: 0, transform: 'scale(0.97) translateY(4px)' }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="relative w-full max-w-2xl max-h-[85dvh] overflow-y-auto scroll-contain neo-card-lg z-10"
            >
              <div className="bg-[#FFDB33] border-b-[3px] border-black p-5 flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-black text-[#FFDB33] px-2 py-0.5 font-mono text-[11px] font-bold uppercase">
                      {selectedProject.category}
                    </span>
                    <span className="font-mono text-xs font-bold text-black">
                      {selectedProject.statusText}
                    </span>
                  </div>
                  <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-display text-black uppercase">
                    {selectedProject.title}
                  </h3>
                  <span className="text-xs font-bold text-black">{selectedProject.tagline}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center bg-white border-2 border-black shadow-[2px_2px_0_0_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none shrink-0"
                  aria-label="Tutup"
                >
                  <X className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 sm:p-7 flex flex-col gap-5 text-sm text-[#1F1F1F] leading-relaxed">
                <p>{selectedProject.description}</p>

                {selectedProject.detailedCaseStudy?.keyFeatures && (
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-xs font-bold uppercase text-black">
                      Fitur &amp; Arsitektur Unggulan
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.detailedCaseStudy.keyFeatures.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 p-3 bg-[#F5ECE7] border-2 border-black text-xs font-medium">
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <span className="font-mono text-xs font-bold uppercase text-black">
                    Teknologi yang Digunakan
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="neo-badge-white inline-flex items-center gap-1.5 px-2.5 py-1 text-xs"
                      >
                        <TechIcon name={tech} size={13} className="w-3.5 h-3.5 shrink-0" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t-2 border-black">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="neo-btn-secondary px-4 py-2.5 min-h-[44px] text-xs font-mono uppercase"
                  >
                    Tutup
                  </button>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-primary inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs font-mono uppercase"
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
