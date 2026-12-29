import React, { useState, useEffect } from 'react';
import { ExternalLink, CheckCircle2, ChevronRight, X, Smartphone, Globe, ArrowUpRight, Eye } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { TechIcon } from './TechIcons';
import { motion, AnimatePresence } from 'motion/react';
import { sectionHeaderVariants, featuredCardVariants, staggeredCardVariants, SMOOTH_EASE } from '../utils/animationVariants';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'apps' | 'creative' | 'lab'>('all');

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

  const matchCategory = (p: ProjectItem, cat: 'all' | 'apps' | 'creative' | 'lab') => {
    if (cat === 'all') return true;
    if (cat === 'apps') return p.category === 'Mobile App' || p.category === 'Web App';
    if (cat === 'creative') return p.category === 'Creative Web' || p.category === 'Agency Website';
    if (cat === 'lab') return p.category === 'Automation & AI';
    return true;
  };

  const categories = [
    { id: 'all' as const, label: 'Semua Karya', count: PROJECTS_DATA.length },
    { id: 'apps' as const, label: 'Mobile & Web Apps', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'apps')).length },
    { id: 'creative' as const, label: 'Creative & Media Web', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'creative')).length },
    { id: 'lab' as const, label: 'Otomasi & Lab', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'lab')).length }
  ];

  const tanabrew = PROJECTS_DATA.find((p) => p.id === 'tanabrew');

  const filteredProjects = PROJECTS_DATA.filter((p) => matchCategory(p, selectedCategory));

  const showFeatured = Boolean(
    tanabrew && (selectedCategory === 'all' || selectedCategory === 'apps') && filteredProjects.some((p) => p.id === 'tanabrew')
  );
  const gridProjects = filteredProjects.filter((p) => (showFeatured ? p.id !== 'tanabrew' : true));

  return (
    <section id="projects" className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[var(--theme-border-hairline)]">
      <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8">
        
        {/* Section Header */}
        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionHeaderVariants}
          className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6 border-b border-[var(--theme-border-hairline)] pb-4 sm:pb-5"
        >
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-xs text-[var(--theme-accent)] font-medium">
              <span>Selected Works and Systems</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-medium tracking-tight text-[var(--theme-text-primary)]">
              Selected Systems and Case Studies
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[var(--theme-text-secondary)] font-normal leading-relaxed">
            Platform operasional bisnis multi-platform hingga web agency modern. Dikembangkan dengan arsitektur bersih, performa tinggi, dan ketahanan sistem.
          </p>
        </motion.div>

        {/* Filter Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-0.5 pb-1">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 min-h-[44px] rounded-xl text-xs transition-colors flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'apple-glass-button-primary font-semibold'
                    : 'apple-glass-pill text-[var(--theme-text-secondary)] hover:text-[var(--theme-text-primary)]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-md text-[10px] font-bold ${
                    isActive ? 'bg-white/25 text-white' : 'bg-black/10 text-[var(--theme-text-muted)]'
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
          <motion.div
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.1 }}
            variants={featuredCardVariants}
            className="relative rounded-3xl apple-glass spotlight-card p-5 sm:p-8 shadow-2xl overflow-hidden group"
          >
          {/* Top Spec Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[var(--theme-border-hairline)] text-xs">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[var(--theme-accent-light)] text-[var(--theme-badge-text)] font-semibold text-[11px] border border-[var(--theme-border-subtle)]">
                Featured Case Study
              </span>
              <span className="text-[var(--theme-text-muted)] hidden sm:inline-block text-xs font-medium">
                Tanabrew (Multi-platform Ecosystem)
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[var(--theme-accent)] font-medium text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)]" />
              <span>Web App, Android, iOS Client</span>
            </div>
          </div>

          <div className="flex flex-col gap-5 sm:gap-6 mt-4 sm:mt-5">
            
            {/* 1. PROJECT HEADER & DESCRIPTION FIRST */}
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-[var(--theme-text-muted)]">
                  Operasional Bisnis: Roastery and Inventory Management
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-semibold text-[var(--theme-text-primary)] tracking-tight">
                  Tanabrew Platform
                </h3>
                <p className="text-xs sm:text-sm text-[var(--theme-accent)] font-medium">
                  {tanabrew.tagline}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] leading-relaxed font-normal max-w-4xl">
                {tanabrew.description}
              </p>

              {/* Technologies Pill Group */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {tanabrew.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="apple-glass-pill inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs"
                  >
                    <TechIcon name={tech} size={12} className="w-3 h-3 text-[var(--theme-accent)]" aria-hidden="true" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* 2. REAL UI SCREENSHOT MOCKUP */}
            <div className="w-full">
              <div className="relative rounded-2xl apple-glass-subtle p-3 sm:p-4 shadow-sm flex flex-col gap-3">
                
                {/* Simulated Browser Bar */}
                <div className="flex items-center justify-between pb-2 border-b border-[var(--theme-border-hairline)] text-xs text-[var(--theme-text-muted)]">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 shrink-0" />
                    <span className="ml-2 text-[var(--theme-text-secondary)] text-xs truncate">tanabrew.app/dashboard</span>
                  </div>
                  <span className="text-[var(--theme-accent)] font-semibold text-xs shrink-0">
                    v3.4.4 (Live Production)
                  </span>
                </div>

                {/* Screenshot Frame */}
                <motion.div 
                  whileHover={{ scale: 1.004 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="relative rounded-xl overflow-hidden border border-white/20 shadow-lg bg-black group/preview cursor-pointer"
                  onClick={() => setSelectedProject(tanabrew)}
                >
                  <img
                    src="/images/tanabrew-preview.webp"
                    alt="Tanabrew Dashboard System Preview"
                    loading="lazy"
                    width={1280}
                    height={720}
                    className="w-full h-auto max-h-[380px] object-cover object-top filter brightness-95 group-hover/preview:brightness-100 transition-[filter] duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-3 sm:p-4 opacity-0 group-hover/preview:opacity-100 transition-opacity">
                    <span className="text-xs text-white flex items-center gap-2">
                      <Eye className="w-4 h-4 text-[var(--theme-accent)]" aria-hidden="true" />
                      Klik untuk melihat studi kasus dan detail arsitektur Tanabrew
                    </span>
                  </div>
                </motion.div>

                {/* Architecture Modules Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-0.5">
                  <div className="p-2.5 rounded-xl apple-glass border border-[var(--theme-border-hairline)] flex flex-col gap-0.5">
                    <span className="text-[10px] text-[var(--theme-text-muted)] font-medium">Module 01</span>
                    <span className="text-xs font-semibold text-[var(--theme-text-primary)]">Stock Ledger System</span>
                    <span className="text-[11px] text-[var(--theme-text-secondary)]">Green and Roasted Beans</span>
                  </div>
                  <div className="p-2.5 rounded-xl apple-glass border border-[var(--theme-border-hairline)] flex flex-col gap-0.5">
                    <span className="text-[10px] text-[var(--theme-text-muted)] font-medium">Module 02</span>
                    <span className="text-xs font-semibold text-[var(--theme-text-primary)]">Auto Invoice Engine</span>
                    <span className="text-[11px] text-[var(--theme-text-secondary)]">Kasir dan Faktur Transaksi</span>
                  </div>
                  <div className="p-2.5 rounded-xl apple-glass border border-[var(--theme-border-hairline)] flex flex-col gap-0.5">
                    <span className="text-[10px] text-[var(--theme-text-muted)] font-medium">Module 03</span>
                    <span className="text-xs font-semibold text-[var(--theme-text-primary)]">Multi-Device Client</span>
                    <span className="text-[11px] text-[var(--theme-text-secondary)]">Web App and Mobile Sync</span>
                  </div>
                </div>

              </div>
            </div>

            {/* 3. KEY FEATURES CHECKLIST & ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-[var(--theme-text-secondary)] flex-1">
                <div className="flex items-center gap-1.5 p-2 rounded-xl apple-glass-subtle">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--theme-accent)] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium">Real-time Ledger</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl apple-glass-subtle">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--theme-accent)] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium">Auto Invoice</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl apple-glass-subtle">
                  <Smartphone className="w-3.5 h-3.5 text-[var(--theme-accent)] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium">Android and iOS</span>
                </div>
                <div className="flex items-center gap-1.5 p-2 rounded-xl apple-glass-subtle">
                  <Globe className="w-3.5 h-3.5 text-[var(--theme-accent)] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium">Cloud Firestore</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5 shrink-0">
                <motion.button
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => setSelectedProject(tanabrew)}
                  className="apple-glass-button-primary px-4 py-2.5 min-h-[44px] rounded-xl font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Baca Case Study</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </motion.button>

                {tanabrew.instagramUrl && (
                  <motion.a
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    href={tanabrew.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-glass-button-secondary px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-1.5"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="w-3 h-3 text-[var(--theme-accent)]" aria-hidden="true" />
                  </motion.a>
                )}
              </div>
            </div>

          </div>
        </motion.div>
        )}

        {/* PROJECTS GRID (Apple Glass Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {gridProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              custom={idx}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.12 }}
              variants={staggeredCardVariants}
              whileHover={{ y: -3 }}
              className="rounded-2xl apple-glass spotlight-card p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-xl transition-transform transition-colors duration-300 group"
            >
              <div className="flex flex-col gap-3">
                
                {/* Meta Top Line */}
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-md bg-[var(--theme-accent-light)] text-[var(--theme-badge-text)] text-xs font-medium border border-[var(--theme-border-subtle)]">
                    {project.category}
                  </span>
                  <span className="text-[var(--theme-text-muted)] text-xs">{project.statusText}</span>
                </div>

                {/* 1. PROJECT TITLE & DESCRIPTION FIRST */}
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg sm:text-xl font-display font-semibold text-[var(--theme-text-primary)] tracking-tight group-hover:text-[var(--theme-accent)] transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs text-[var(--theme-accent)] font-medium">
                    {project.tagline}
                  </span>
                  <p className="text-xs sm:text-sm text-[var(--theme-text-secondary)] leading-relaxed pt-1">
                    {project.description}
                  </p>
                </div>

                {/* 2. PROJECT SCREENSHOT BELOW DESCRIPTION */}
                {project.imageSrc && (
                  project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative rounded-xl overflow-hidden border border-white/20 bg-black aspect-[16/9] group/img cursor-pointer block shadow-md"
                    >
                      <img
                        src={project.imageSrc}
                        alt={project.title}
                        loading="lazy"
                        width={960}
                        height={540}
                        className="w-full h-full object-cover object-top filter brightness-95 group-hover/img:brightness-100 transition-[filter] duration-300"
                      />
                      <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-md bg-black/80 text-white text-[10px] font-medium flex items-center gap-1 opacity-0 group-hover/img:opacity-100 transition-opacity border border-white/20">
                        <span>Live Preview</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </div>
                    </a>
                  ) : (
                    <div 
                      onClick={() => setSelectedProject(project)}
                      className="relative rounded-xl overflow-hidden border border-white/20 bg-black aspect-[16/9] cursor-pointer group/img shadow-md"
                    >
                      <img
                        src={project.imageSrc}
                        alt={project.title}
                        loading="lazy"
                        width={960}
                        height={540}
                        className="w-full h-full object-cover object-top filter brightness-95 group-hover/img:brightness-100 transition-[filter] duration-300"
                      />
                    </div>
                  )
                )}

                {/* Tech Pills */}
                <div className="flex flex-wrap items-center gap-1 pt-0.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="apple-glass-pill inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs"
                    >
                      <TechIcon name={tech} size={11} className="w-3 h-3 text-[var(--theme-accent)]" aria-hidden="true" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-[var(--theme-border-hairline)]">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1 text-xs text-[var(--theme-text-primary)] hover:text-[var(--theme-accent)] font-semibold transition-colors cursor-pointer"
                >
                  <span>Lihat Detail</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--theme-accent)]" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="apple-glass-button-primary inline-flex items-center gap-1 text-xs px-3 py-2 min-h-[44px] rounded-lg font-medium"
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
                      className="apple-glass-button-secondary inline-flex items-center gap-1 text-xs px-3 py-1 rounded-lg font-medium"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="w-3 h-3 text-[var(--theme-accent)]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Case Study Modal (Apple Glass) */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ duration: 0.2, ease: SMOOTH_EASE }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto apple-glass rounded-3xl p-6 sm:p-8 flex flex-col gap-5 z-10 shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between border-b border-[var(--theme-border-hairline)] pb-3.5">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[var(--theme-accent-light)] text-[var(--theme-badge-text)] text-xs font-semibold border border-[var(--theme-border-subtle)]">
                      {selectedProject.category}
                    </span>
                    <span className="text-xs text-[var(--theme-text-muted)]">{selectedProject.statusText}</span>
                  </div>
                  <h3 id="project-modal-title" className="text-xl sm:text-2xl font-display font-bold text-[var(--theme-text-primary)]">
                    {selectedProject.title}
                  </h3>
                  <span className="text-xs text-[var(--theme-accent)] font-medium">{selectedProject.tagline}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-xl hover:bg-white/10 text-[var(--theme-text-muted)] hover:text-[var(--theme-text-primary)] transition-colors"
                  aria-label="Tutup"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex flex-col gap-4 text-sm text-[var(--theme-text-secondary)] leading-relaxed">
                <p>{selectedProject.description}</p>

                {selectedProject.detailedCaseStudy?.keyFeatures && (
                  <div className="flex flex-col gap-2 pt-1">
                    <span className="text-xs text-[var(--theme-text-primary)] font-semibold">
                      Fitur dan Arsitektur Unggulan:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.detailedCaseStudy.keyFeatures.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl apple-glass-subtle text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--theme-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech stack */}
                <div className="flex flex-col gap-2 pt-1">
                  <span className="text-xs text-[var(--theme-text-primary)] font-semibold">
                    Teknologi yang Digunakan:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="apple-glass-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs"
                      >
                        <TechIcon name={tech} size={13} className="w-3.5 h-3.5 text-[var(--theme-accent)]" aria-hidden="true" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 pt-3.5 border-t border-[var(--theme-border-hairline)]">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="apple-glass-button-secondary px-4 py-2 rounded-xl text-xs font-semibold"
                >
                  Tutup
                </button>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-glass-button-primary inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl text-xs font-semibold"
                  >
                    <span>Kunjungi Website</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
