import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ExternalLink,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowUpRight,
  Download,
  Pause,
  Play,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { TechIcon } from './TechIcons';
import { motion, AnimatePresence } from 'motion/react';
import {
  sectionHeaderVariants,
  featuredCardVariants,
  staggeredCardVariants,
  EASE_OUT,
} from '../utils/animationVariants';

type CategoryFilter = 'all' | 'tanabrew' | 'apps' | 'creative' | 'lab';

// Top 5 most technically complex builds, ordered for the auto-slide showcase.
const SHOWCASE_IDS = [
  'tanabrew',
  'bitchord',
  'glucoplan',
  'tanabrew-finance',
  'khazna',
] as const;

const SHOWCASE_INTERVAL_MS = 4800;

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

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDocHidden, setIsDocHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const pointerStartX = useRef<number | null>(null);
  const swipedRef = useRef(false);

  const showcaseProjects = SHOWCASE_IDS
    .map((id) => PROJECTS_DATA.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % showcaseProjects.length);
  }, [showcaseProjects.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + showcaseProjects.length) % showcaseProjects.length);
  }, [showcaseProjects.length]);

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
    const shouldAutoAdvance =
      !isPaused &&
      !isHovered &&
      !isFocused &&
      !isDocHidden &&
      !reducedMotion &&
      !selectedProject &&
      showcaseProjects.length > 1;
    if (!shouldAutoAdvance) return undefined;

    const timer = globalThis.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseProjects.length);
    }, SHOWCASE_INTERVAL_MS);
    return () => globalThis.clearInterval(timer);
  }, [
    activeIndex,
    isPaused,
    isHovered,
    isFocused,
    isDocHidden,
    reducedMotion,
    selectedProject,
    showcaseProjects.length,
  ]);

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

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointerStartX.current = e.clientX;
    swipedRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) >= 50) {
      swipedRef.current = true;
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  };

  const handleCarouselKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    }
  };

  const activeProject = showcaseProjects[activeIndex];
  const activeAccent = activeProject ? getProjectAccent(activeProject) : '#FFD646';

  const categories: { id: CategoryFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Semua', count: PROJECTS_DATA.length },
    { id: 'tanabrew', label: 'Tanabrew', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'tanabrew')).length },
    { id: 'apps', label: 'Apps', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'apps')).length },
    { id: 'creative', label: 'Web & Kreatif', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'creative')).length },
    { id: 'lab', label: 'Otomasi & Rust', count: PROJECTS_DATA.filter((p) => matchCategory(p, 'lab')).length },
  ];

  const filteredProjects = PROJECTS_DATA.filter((p) => matchCategory(p, selectedCategory));

  return (
    <section id="projects" className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">

        {/* Header */}
        <motion.div
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionHeaderVariants}
          className="flex flex-col gap-2"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display text-[#141414]">
            Projek Pilihan
          </h2>
          <p className="max-w-xl text-sm sm:text-base text-[#454545] font-medium leading-relaxed">
            Ekosistem aplikasi bisnis, Android native, tools otomasi, custom Rust client, sampai web kreatif.
          </p>
        </motion.div>

        {/* SHOWCASE AUTO-SLIDE CAROUSEL (Top 5 Hardest Builds) */}
        {activeProject && (
          <motion.div
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.1 }}
            variants={featuredCardVariants}
            role="region"
            aria-roledescription="carousel"
            aria-label="Sorotan 5 Karya Paling Kompleks"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsFocused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setIsFocused(false);
              }
            }}
            onKeyDown={handleCarouselKeyDown}
            className="neo-card overflow-hidden"
          >
            {/* Top Status & Pause Bar */}
            <div
              className="border-b-[2.5px] border-[#141414] px-4 sm:px-7 py-2.5 flex flex-wrap items-center justify-between gap-2 transition-colors duration-200"
              style={{ backgroundColor: activeAccent }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-1 rounded-full bg-white border-[1.5px] border-[#141414] font-mono text-[11px] font-bold text-[#141414] shrink-0">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(showcaseProjects.length).padStart(2, '0')}
                </span>
                <span className="font-mono text-xs font-bold text-[#141414] truncate">
                  Sorotan Kompleks · {activeProject.category}
                </span>
              </div>

              <button
                type="button"
                aria-pressed={isPaused || reducedMotion}
                disabled={reducedMotion}
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={
                  reducedMotion
                    ? 'Auto-slide dimatikan karena preferensi kurangi animasi'
                    : isPaused
                      ? 'Lanjutkan slide otomatis'
                      : 'Jeda slide otomatis'
                }
                className="min-h-[44px] px-3 rounded-xl bg-white border-2 border-[#141414] shadow-[2px_2px_0_0_#141414] font-mono text-xs font-bold text-[#141414] inline-flex items-center gap-1.5 shrink-0 transition-transform duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-65"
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
            </div>

            {/* Sliding Track */}
            <div className="overflow-hidden bg-white">
              <div
                className="flex"
                style={{
                  transform: `translateX(-${activeIndex * 100}%)`,
                  transition: reducedMotion
                    ? 'none'
                    : 'transform 480ms cubic-bezier(0.23, 1, 0.32, 1)',
                  touchAction: 'pan-y',
                }}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => {
                  pointerStartX.current = null;
                }}
              >
                {showcaseProjects.map((project, idx) => {
                  const isSlideActive = idx === activeIndex;
                  return (
                    <div
                      key={project.id}
                      aria-hidden={!isSlideActive}
                      className="w-full shrink-0 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
                    >
                      <div className="lg:col-span-7">
                        <button
                          type="button"
                          tabIndex={isSlideActive ? undefined : -1}
                          onClick={() => {
                            if (swipedRef.current) {
                              swipedRef.current = false;
                              return;
                            }
                            setSelectedProject(project);
                          }}
                          className="preview-zoom block w-full aspect-[16/9] rounded-2xl border-[2.5px] border-[#141414] shadow-[4px_4px_0_0_#141414] overflow-hidden bg-[#141414]"
                          aria-label={`Baca studi kasus ${project.title}`}
                        >
                          <img
                            src={project.imageSrc}
                            alt={`${project.title} Preview`}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            width={1280}
                            height={720}
                            className="w-full h-full object-cover object-center"
                          />
                        </button>
                      </div>

                      <div className="lg:col-span-5 flex flex-col gap-3.5">
                        <div className="flex flex-col gap-1.5">
                          <span className="font-mono text-[11px] font-bold text-[#454545]">
                            {project.statusText}
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-display text-[#141414]">
                            {project.title}
                          </h3>
                          <p className="text-sm font-bold text-[#454545]">{project.tagline}</p>
                          <p className="text-sm text-[#2B2B2B] leading-relaxed pt-1">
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

                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          <button
                            type="button"
                            tabIndex={isSlideActive ? undefined : -1}
                            onClick={() => setSelectedProject(project)}
                            className="neo-btn-yellow px-4 py-2.5 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                          >
                            <span>Baca Detail</span>
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>

                          {project.downloadUrl && (
                            <a
                              href={project.downloadUrl}
                              download
                              tabIndex={isSlideActive ? undefined : -1}
                              className="neo-btn-white px-4 py-2.5 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                            >
                              <Download className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{project.downloadLabel || 'Download'}</span>
                            </a>
                          )}

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isSlideActive ? undefined : -1}
                              className="neo-btn-white px-4 py-2.5 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                            >
                              <span>Buka Web</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}

                          {!project.downloadUrl && !project.liveUrl && project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isSlideActive ? undefined : -1}
                              className="neo-btn-white px-4 py-2.5 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                            >
                              <TechIcon name="github" size={13} className="w-3.5 h-3.5" />
                              <span>GitHub</span>
                            </a>
                          )}

                          {!project.downloadUrl && !project.liveUrl && !project.githubUrl && project.instagramUrl && (
                            <a
                              href={project.instagramUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isSlideActive ? undefined : -1}
                              className="neo-btn-white px-4 py-2.5 min-h-[44px] text-xs inline-flex items-center gap-1.5"
                            >
                              <span>Instagram</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Navigation Controls */}
            <div className="border-t-[2.5px] border-[#141414] bg-[#F7F3EB] px-4 sm:px-7 py-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Slide sebelumnya"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white border-2 border-[#141414] shadow-[2px_2px_0_0_#141414] text-[#141414] transition-transform duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none shrink-0"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-1" aria-label="Pilih sorotan proyek">
                {showcaseProjects.map((project, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      aria-current={isCurrent ? 'true' : undefined}
                      aria-label={`Tampilkan ${project.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className="min-w-[32px] min-h-[44px] flex items-center justify-center px-1"
                    >
                      <span
                        className={`block h-2.5 rounded-full border-[1.5px] border-[#141414] transition-colors duration-150 ${
                          isCurrent ? 'w-8 sm:w-10' : 'w-2.5 bg-white'
                        }`}
                        style={isCurrent ? { backgroundColor: activeAccent } : undefined}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Slide berikutnya"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white border-2 border-[#141414] shadow-[2px_2px_0_0_#141414] text-[#141414] transition-transform duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none shrink-0"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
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

        {/* UNIFORM 2-COLUMN PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => {
            const accent = getProjectAccent(project);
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
                  <div
                    className="border-b-[2.5px] border-[#141414] px-5 py-2.5 flex items-center justify-between gap-2"
                    style={{ backgroundColor: accent }}
                  >
                    <span className="font-mono text-xs font-bold text-[#141414]">
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#141414]/85 truncate">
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

                <div className="px-5 sm:px-6 pb-5 flex flex-wrap items-center justify-between gap-2">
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
                        className="neo-btn-yellow px-3.5 py-2 min-h-[44px] text-xs inline-flex items-center gap-1.5"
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
                        className="neo-btn-white px-3.5 py-2 min-h-[44px] text-xs inline-flex items-center gap-1.5"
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
                        className="neo-btn-white px-3.5 py-2 min-h-[44px] text-xs inline-flex items-center gap-1.5"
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
                        className="neo-btn-white px-3.5 py-2 min-h-[44px] text-xs inline-flex items-center gap-1.5"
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
