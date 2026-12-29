import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  CheckCircle2,
  ChevronRight,
  X,
  ArrowUpRight,
  Download,
  Pause,
  Play,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { TechIcon } from './TechIcons';
import { motion, AnimatePresence } from 'motion/react';
import {
  sectionHeaderVariants,
  staggeredCardVariants,
  EASE_OUT,
} from '../utils/animationVariants';

type CategoryFilter = 'all' | 'tanabrew' | 'apps' | 'creative' | 'lab';

const MOBILE_INITIAL_COUNT = 4;

const matchCategory = (p: ProjectItem, cat: CategoryFilter) => {
  if (cat === 'all') return true;
  if (cat === 'tanabrew') return p.id.startsWith('tanabrew');
  if (cat === 'apps') return p.category === 'Mobile App' || p.category === 'Web App';
  if (cat === 'creative') return p.category === 'Creative Web' || p.category === 'Agency Website';
  if (cat === 'lab') return p.category === 'Automation & AI';
  return true;
};

const getProjectAccent = (p: ProjectItem): string => {
  if (p.id === 'glucoplan') return '#FFD646';
  if (p.id === 'bitchord') return '#D4B5FF';
  if (p.id === 'tanabrew-finance') return '#9EC5FE';
  if (p.id === 'khazna') return '#FFA883';
  if (p.id === 'tiktok-scraping') return '#FFA883';
  if (p.id === 'anisatu-shine') return '#FFA883';
  switch (p.category) {
    case 'Mobile App':
    case 'Web App':
      return '#7EE0A3';
    case 'Creative Web':
      return '#D4B5FF';
    case 'Agency Website':
      return '#9EC5FE';
    case 'Automation & AI':
      return '#FFD646';
    default:
      return '#FFD646';
  }
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDocHidden, setIsDocHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    return undefined;
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => setIsDocHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;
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

  const categories: { id: CategoryFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Semua', count: PROJECTS_DATA.length },
    { id: 'tanabrew', label: 'Tanabrew', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'tanabrew')).length },
    { id: 'apps', label: 'Apps', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'apps')).length },
    { id: 'creative', label: 'Web & Kreatif', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'creative')).length },
    { id: 'lab', label: 'Otomasi & Rust', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'lab')).length },
  ];

  const half = Math.ceil(PROJECTS_DATA.length / 2);
  const marqueeRowOne = PROJECTS_DATA.slice(0, half);
  const marqueeRowTwo = PROJECTS_DATA.slice(half);

  const filteredProjects = PROJECTS_DATA.filter((p) => matchCategory(p, selectedCategory));
  const shouldPauseMarquee = isPaused || isFocused || isDocHidden || Boolean(selectedProject);
  const hiddenMobileCount =
    selectedCategory === 'all' ? Math.max(0, filteredProjects.length - MOBILE_INITIAL_COUNT) : 0;

  const renderMarqueeRow = (items: ProjectItem[], reverse: boolean, rowKey: string) => {
    const loopItems = reducedMotion ? items : [...items, ...items];
    const trackClass = reducedMotion
      ? 'flex gap-3.5 sm:gap-5 w-max'
      : reverse
        ? `projects-marquee-track-reverse gap-3.5 sm:gap-5 pr-3.5 sm:pr-5 ${shouldPauseMarquee ? 'marquee-paused' : ''}`
        : `projects-marquee-track gap-3.5 sm:gap-5 pr-3.5 sm:pr-5 ${shouldPauseMarquee ? 'marquee-paused' : ''}`;

    return (
      <div className={trackClass}>
        {loopItems.map((project, idx) => {
          const isClone = !reducedMotion && idx >= items.length;
          const accent = getProjectAccent(project);
          return (
            <article
              key={`${rowKey}-${project.id}-${idx}`}
              aria-hidden={isClone ? true : undefined}
              className="w-[228px] sm:w-[300px] lg:w-[340px] shrink-0 neo-card neo-lift overflow-hidden flex flex-col"
            >
              <div
                className="border-b-2 border-[#141414] px-3 sm:px-4 py-1.5 flex items-center justify-between gap-2"
                style={{ backgroundColor: accent }}
              >
                <span className="font-mono text-[10px] sm:text-[11px] font-bold text-[#141414] truncate">
                  {project.category}
                </span>
                <span className="font-mono text-[10px] font-bold text-[#141414]/85 shrink-0">
                  {project.liveUrl ? 'Live' : project.downloadUrl ? 'Download' : 'Internal'}
                </span>
              </div>

              <button
                type="button"
                tabIndex={isClone ? -1 : undefined}
                onClick={() => setSelectedProject(project)}
                aria-label={`Lihat detail ${project.title}`}
                className="preview-zoom block w-full text-left flex-1 flex flex-col"
              >
                {project.imageSrc && (
                  <div className="w-full aspect-[16/9] overflow-hidden border-b-2 border-[#141414] bg-[#141414]">
                    <img
                      src={project.imageSrc}
                      alt={isClone ? '' : project.title}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      width={1280}
                      height={720}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                <div className="px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 bg-white">
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-display text-[#141414] truncate">
                      {project.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#454545] font-medium truncate">
                      {project.statusText}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 shrink-0 text-[#141414]" aria-hidden="true" />
                </div>
              </button>
            </article>
          );
        })}
      </div>
    );
  };

  return (
    <section id="projects" className="bg-transparent py-14 sm:py-20 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-5">
        {/* Header & Marquee Control */}
        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionHeaderVariants}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display text-[#141414]">
              Projek Pilihan
            </h2>
            <p className="max-w-xl text-sm sm:text-base text-[#2B2B2B] font-medium leading-relaxed">
              Ekosistem aplikasi bisnis, Android native, tools otomasi, custom Rust client, sampai web kreatif.
            </p>
          </div>

          <button
            type="button"
            aria-pressed={isPaused || reducedMotion}
            disabled={reducedMotion}
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={
              reducedMotion
                ? 'Animasi geser dimatikan karena preferensi kurangi animasi'
                : isPaused
                  ? 'Lanjutkan geser otomatis'
                  : 'Jeda geser otomatis'
            }
            className="self-start sm:self-end min-h-[44px] px-4 rounded-xl bg-white border-2 border-[#141414] shadow-[2px_2px_0_0_#141414] font-mono text-xs font-bold text-[#141414] inline-flex items-center gap-2 shrink-0 transition-transform duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-65"
          >
            {isPaused || reducedMotion ? (
              <>
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>{reducedMotion ? 'Statis' : 'Lanjut'}</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Jeda</span>
              </>
            )}
          </button>
        </motion.div>
      </div>

      {/* FULL-BLEED 2-ROW OPPOSING INFINITE SMOOTH MARQUEE */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Galeri berjalan 2 baris 12 projek"
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocused(false);
          }
        }}
        className={`projects-marquee-wrap relative w-full mt-6 mb-8 sm:mb-10 py-2 flex flex-col gap-3.5 sm:gap-5 ${
          reducedMotion ? 'overflow-x-auto px-4 sm:px-6' : 'overflow-hidden projects-marquee-mask'
        }`}
      >
        {renderMarqueeRow(marqueeRowOne, false, 'row1')}
        {renderMarqueeRow(marqueeRowTwo, true, 'row2')}
      </div>

      {/* Category Filter Pills & Compact Mobile / Uniform Desktop 2-Column Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-5 sm:gap-7">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 min-h-[44px] rounded-full text-xs font-mono font-bold border-2 border-[#141414] flex items-center gap-1.5 transition-transform duration-100 active:translate-y-[2px] ${
                  isActive
                    ? 'theme-accent-bg text-[#141414] shadow-[2px_2px_0_0_#141414]'
                    : 'bg-white text-[#141414] hover:bg-[#ECF4FF]'
                }`}
              >
                <span>{cat.label}</span>
                <span className="opacity-70">{cat.count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {filteredProjects.map((project, idx) => {
            const accent = getProjectAccent(project);
            const isHiddenOnMobile =
              selectedCategory === 'all' && !showAllMobile && idx >= MOBILE_INITIAL_COUNT;
            return (
              <motion.article
                key={project.id}
                custom={idx}
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.1 }}
                variants={staggeredCardVariants}
                className={`neo-card neo-lift overflow-hidden flex-col justify-between ${
                  isHiddenOnMobile ? 'hidden md:flex' : 'flex'
                }`}
              >
                <div>
                  <div
                    className="border-b-[2px] sm:border-b-[2.5px] border-[#141414] px-4 sm:px-5 py-2 flex items-center justify-between gap-2"
                    style={{ backgroundColor: accent }}
                  >
                    <span className="font-mono text-[11px] sm:text-xs font-bold text-[#141414]">
                      {project.category}
                    </span>
                    <span className="font-mono text-[10.5px] sm:text-[11px] font-bold text-[#141414]/85 truncate">
                      {project.liveUrl ? 'Live Website' : project.statusText}
                    </span>
                  </div>

                  <div className="p-3.5 sm:p-6 flex flex-col gap-3 sm:gap-4">
                    {project.imageSrc && (
                      project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="preview-zoom rounded-xl border-2 border-[#141414] overflow-hidden bg-[#141414] aspect-[16/9] block"
                        >
                          <img
                            src={project.imageSrc}
                            alt={project.title}
                            loading="lazy"
                            width={1280}
                            height={720}
                            className="w-full h-full object-cover object-center"
                          />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="preview-zoom rounded-xl border-2 border-[#141414] overflow-hidden bg-[#141414] aspect-[16/9] block w-full"
                        >
                          <img
                            src={project.imageSrc}
                            alt={project.title}
                            loading="lazy"
                            width={1280}
                            height={720}
                            className="w-full h-full object-cover object-center"
                          />
                        </button>
                      )
                    )}

                    <div className="flex flex-col gap-1">
                      <h3 className="text-lg sm:text-2xl font-display text-[#141414]">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#2B2B2B] leading-relaxed line-clamp-2 md:line-clamp-none">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.technologies.slice(0, 5).map((tech, tIdx) => (
                        <span
                          key={tech}
                          className={`items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#F7F3EB] border border-[#141414] font-mono text-[10.5px] sm:text-[11px] font-bold text-[#141414] ${
                            tIdx >= 3 ? 'hidden sm:inline-flex' : 'inline-flex'
                          }`}
                        >
                          <TechIcon name={tech} size={12} className="w-3 h-3 shrink-0" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-3.5 sm:px-6 pb-3.5 sm:pb-5 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-mono font-bold text-[#141414] underline underline-offset-4 decoration-2 hover:decoration-[#FFD646] min-h-[44px] inline-flex items-center gap-1"
                  >
                    <span>Detail</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.downloadUrl && (
                      <a
                        href={project.downloadUrl}
                        download
                        className="neo-btn-yellow px-3 sm:px-3.5 py-2 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{project.downloadLabel || 'Download'}</span>
                      </a>
                    )}

                    {project.githubUrl && !project.liveUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neo-btn-white px-3 sm:px-3.5 py-2 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                      >
                        <TechIcon name="github" size={13} className="w-3.5 h-3.5" />
                        <span>Repo</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neo-btn-white px-3 sm:px-3.5 py-2 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                      >
                        <span>Buka Web</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {!project.downloadUrl && !project.githubUrl && !project.liveUrl && project.instagramUrl && (
                      <a
                        href={project.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neo-btn-white px-3 sm:px-3.5 py-2 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                      >
                        <span>Instagram</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Mobile-only expand/collapse button to cut initial scroll length */}
        {hiddenMobileCount > 0 && (
          <div className="md:hidden pt-1 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="neo-btn-white w-full min-h-[48px] px-4 py-3 text-xs font-mono inline-flex items-center justify-center gap-2"
            >
              {showAllMobile ? (
                <>
                  <span>Ringkas tampilan</span>
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>Lihat semua projek (+{hiddenMobileCount})</span>
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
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
                style={{ backgroundColor: getProjectAccent(selectedProject) }}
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
                {selectedProject.imageSrc && (
                  <div className="rounded-xl border-2 border-[#141414] overflow-hidden bg-[#141414] aspect-[16/9]">
                    <img
                      src={selectedProject.imageSrc}
                      alt={selectedProject.title}
                      width={1280}
                      height={720}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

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
                  {selectedProject.downloadUrl && (
                    <a
                      href={selectedProject.downloadUrl}
                      download
                      className="neo-btn-mint inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{selectedProject.downloadLabel || 'Download'}</span>
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn-white inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs"
                    >
                      <TechIcon name="github" size={14} className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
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
