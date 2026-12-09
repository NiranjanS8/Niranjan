"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import SketchHeading from "@/components/SketchHeading";
import { ArrowRight, ExternalLink, FolderGit2, Github } from "lucide-react";
import { projects, getAlternatingProjects } from "@/lib/projects";

type CategoryFilter = "all" | "ai" | "backend" | "frontend";

const filterOptions: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "ai", label: "AI / GenAI" },
  { value: "backend", label: "Backend" },
  { value: "frontend", label: "Frontend" },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [showAll, setShowAll] = useState(false);
  const [openingSlug, setOpeningSlug] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const [gridHeight, setGridHeight] = useState<number | null>(null);
  const returnToGridAfterCollapse = useRef(false);

  function scrollToProjectGrid() {
    const grid = gridRef.current;
    if (!grid) return;
    grid.focus({ preventScroll: true });
    window.scrollTo({
      top: Math.max(0, window.scrollY + grid.getBoundingClientRect().top - 120),
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  function toggleProjects() {
    returnToGridAfterCollapse.current = showAll && !reduceMotion;
    if (showAll) {
      if (reduceMotion) scrollToProjectGrid();
    }
    setShowAll((expanded) => !expanded);
  }

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !("ResizeObserver" in window)) return;
    const observer = new ResizeObserver(([entry]) => {
      setGridHeight(entry.contentRect.height);
    });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  const filteredProjects =
    activeFilter === "all"
      ? getAlternatingProjects(projects)
      : projects.filter((p) => p.category === activeFilter);
  
  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6);

  return (
    <section id="projects" className="paper-band relative px-4 py-20 sm:px-6">
      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-center gap-3 sm:mb-12 md:justify-start"
        >
          <span className="icon-badge h-12 w-12">
            <FolderGit2 className="h-6 w-6" />
          </span>
          <SketchHeading>Featured Projects</SketchHeading>
        </motion.div>

        {/* Category Filter Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              aria-pressed={activeFilter === option.value}
              onClick={() => {
                returnToGridAfterCollapse.current = false;
                setActiveFilter(option.value);
                setShowAll(false);
              }}
              className={`sketch-chip cursor-pointer px-4 py-1.5 text-lg font-medium transition-all duration-100 hover:rotate-[-1deg] ${
                activeFilter === option.value
                  ? "!text-accent !border-accent !shadow-[3px_3px_0px_0px_var(--accent)] dark:!shadow-[3px_3px_0px_0px_#2A2E33]"
                  : "bg-card text-foreground hover:bg-[var(--post-it)]"
              }`}
            >
              {option.label}
              <span className="ml-1.5 text-sm opacity-70">
                ({option.value === "all"
                  ? projects.length
                  : projects.filter((p) => p.category === option.value).length})
              </span>
            </button>
          ))}
        </div>

        <motion.div
          initial={false}
          animate={{ height: gridHeight === null ? "auto" : gridHeight + 40 }}
          transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          onAnimationComplete={() => {
            if (returnToGridAfterCollapse.current) {
              returnToGridAfterCollapse.current = false;
              scrollToProjectGrid();
            }
          }}
          className="-m-5 overflow-hidden p-5"
        >
        <div id="project-grid" ref={gridRef} tabIndex={-1} className="relative grid gap-7 outline-none md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {displayedProjects.map((project, index) => (
              <motion.article
                key={project.slug}
                layout={reduceMotion ? false : "position"}
                initial={{ opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: reduceMotion ? 0 : -8,
                  pointerEvents: "none",
                  transition: { duration: reduceMotion ? 0 : 0.18, delay: 0 },
                }}
                transition={{
                  opacity: {
                    duration: reduceMotion ? 0 : 0.25,
                    delay: reduceMotion || !showAll ? 0 : Math.min(Math.max(index - 6, 0) * 0.045, 0.24),
                  },
                  y: {
                    duration: reduceMotion ? 0 : 0.3,
                    delay: reduceMotion || !showAll ? 0 : Math.min(Math.max(index - 6, 0) * 0.045, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  },
                  layout: {
                    duration: reduceMotion ? 0 : 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  },
                }}
                className="min-w-0"
              >
                <div className={`sketch-card project-paper-card group flex h-full flex-col space-y-4 p-5 sm:p-6 ${
                  projects.indexOf(project) % 3 === 1 ? "post-it-card tack" : "tape"
                }`}>
                  <div className="flex items-start justify-between">
                    <span className="icon-badge h-12 w-12 bg-card">
                      <FolderGit2 className="h-6 w-6" />
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`sketch-chip px-2 py-0.5 text-xs font-semibold uppercase tracking-wider ${
                          project.category === "ai"
                            ? "bg-[var(--post-it)] text-foreground"
                            : "bg-card text-foreground"
                        }`}
                      >
                        {project.category === "ai" ? "AI" : project.category === "backend" ? "Backend" : "Frontend"}
                      </span>
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="icon-badge h-10 w-10 bg-card transition-transform duration-100 hover:rotate-[-3deg]" aria-label={`${project.title} GitHub`}>
                        <Github className="h-5 w-5" />
                      </a>
                      {project.demo ? (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="icon-badge h-10 w-10 bg-card transition-transform duration-100 hover:rotate-3" aria-label={`${project.title} live demo`}>
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <Link
                      href={`/projects/${project.slug}`}
                      prefetch={true}
                      onClick={() => setOpeningSlug(project.slug)}
                      className="mb-2 block text-2xl font-bold leading-tight text-foreground transition-colors group-hover:text-accent"
                    >
                      {project.title}
                    </Link>
                    <p className="line-clamp-3 text-lg leading-7 text-foreground/75">{project.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span key={tech} className="sketch-chip px-2.5 py-1 text-sm">
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 5 ? (
                      <span className="sketch-chip px-2.5 py-1 text-sm">
                        +{project.techStack.length - 5}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex-1 space-y-1 pt-2">
                    {project.features.slice(0, 3).map((feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <span className="mt-[0.55rem] h-2 w-2 shrink-0 rounded-full border border-foreground bg-accent" />
                        <p className="text-base leading-6 text-foreground/75">{feature}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                    <Link
                      href={`/projects/${project.slug}#readme`}
                      prefetch={true}
                      scroll={false}
                      onClick={() => setOpeningSlug(project.slug)}
                      className={`primary-button px-4 py-2 text-base ${project.demo ? "sm:col-span-2" : ""}`}
                    >
                      {openingSlug === project.slug ? (
                        <span className="inline-flex items-center gap-1.5">
                          <span>Opening</span>
                          <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                            <span className="sketch-dot-bounce h-1.5 w-1.5 rounded-full bg-current" />
                            <span
                              className="sketch-dot-bounce h-1.5 w-1.5 rounded-full bg-current"
                              style={{ animationDelay: "0.18s" }}
                            />
                            <span
                              className="sketch-dot-bounce h-1.5 w-1.5 rounded-full bg-current"
                              style={{ animationDelay: "0.36s" }}
                            />
                          </span>
                        </span>
                      ) : (
                        <>
                          Details
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </>
                      )}
                    </Link>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="outline-button px-4 py-2 text-base"
                    >
                      <Github className="mr-1 h-4 w-4" />
                      Code
                    </a>
                    {project.demo ? (
                      <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="outline-button px-4 py-2 text-base"
                    >
                        <ExternalLink className="mr-1 h-4 w-4" />
                        Live
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        </motion.div>

        {filteredProjects.length > 6 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={toggleProjects}
              aria-expanded={showAll}
              aria-controls="project-grid"
              className="outline-button px-8 py-3 text-lg"
            >
              {showAll ? "Show Less" : `View All Projects (${filteredProjects.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
