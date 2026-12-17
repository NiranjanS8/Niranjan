"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { scrollToSection } from "@/lib/utils";
import { flushSync } from "react-dom";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
    const isDark = document.documentElement.classList.contains("dark-theme");
    setTheme(isDark ? "dark" : "light");

    const updateScroll = () => {
      setScrolled(window.scrollY > 50);

      const scrollPosition = window.scrollY + 180;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (!element) continue;
        const offsetTop = element.offsetTop;
        const offsetHeight = element.offsetHeight;
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateScroll();
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    updateScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const toggleTheme = (e: React.MouseEvent) => {
    const nextTheme = theme === "light" ? "dark" : "light";

    const updateThemeClass = () => {
      if (nextTheme === "dark") {
        document.documentElement.classList.add("dark-theme");
      } else {
        document.documentElement.classList.remove("dark-theme");
      }
      localStorage.setItem("theme", nextTheme);
      setTheme(nextTheme);
    };

    if (reduceMotion || !(document as any).startViewTransition) {
      updateThemeClass();
      return;
    }

    if (e && e.clientX !== undefined && e.clientY !== undefined) {
      document.documentElement.style.setProperty("--clip-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--clip-y", `${e.clientY}px`);
    } else {
      document.documentElement.style.setProperty("--clip-x", "50%");
      document.documentElement.style.setProperty("--clip-y", "50%");
    }

    (document as any).startViewTransition(() => {
      flushSync(() => {
        updateThemeClass();
      });
    });
  };

  return (
    <>
      <motion.nav
        layoutRoot
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "border-b-2 border-dashed border-foreground bg-background/90" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <button
            onClick={() => scrollToSection("home")}
            className="sketch-chip px-4 py-1.5 text-xl transition-transform duration-100 hover:rotate-[-1deg] hover:bg-[var(--post-it)] sm:text-2xl"
          >
            Niranjan
          </button>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-6 lg:flex lg:gap-8">
              {sections.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  aria-current={activeSection === item.id ? "location" : undefined}
                  className={`relative text-lg transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                    activeSection === item.id ? "text-accent" : "text-foreground"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1 left-0 h-1.5 w-full origin-left text-accent"
                      initial={{ scaleX: reduceMotion ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.45,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                    >
                      <svg className="h-full w-full" viewBox="0 0 100 6" fill="none" preserveAspectRatio="none">
                        <path d="M2 4Q27 1 51 3T98 2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                      </svg>
                    </motion.span>
                  )}
                </button>
              ))}
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={(e) => toggleTheme(e)}
              className="sketch-chip flex h-11 w-11 cursor-pointer items-center justify-center p-0 transition-transform duration-100 hover:rotate-[-3deg]"
              style={{ borderRadius: "55% 45% 52% 48% / 44% 54% 46% 56%" }}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {mounted ? (
                <span className="relative block h-5 w-5" aria-hidden="true">
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={theme}
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0, rotate: reduceMotion ? 0 : -60, scale: reduceMotion ? 1 : 0.75 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: reduceMotion ? 0 : 60, scale: reduceMotion ? 1 : 0.75 }}
                      transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {theme === "dark" ? (
                        <Sun className="h-5 w-5 text-accent" />
                      ) : (
                        <Moon className="h-5 w-5 text-[var(--secondary-accent)]" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                </span>
              ) : (
                <div className="h-5 w-5" />
              )}
            </button>

            <button
              className="z-50 flex h-11 w-11 items-center justify-center border-2 border-foreground bg-card p-2 text-[var(--secondary-accent)] shadow-[3px_3px_0px_0px_var(--foreground)] transition-transform duration-100 hover:rotate-[-2deg] lg:hidden"
              style={{ borderRadius: "55% 45% 52% 48% / 44% 54% 46% 56%" }}
              onClick={() => setMobileMenuOpen((value) => !value)}
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            id="mobile-navigation"
            className="fixed inset-0 z-40 overflow-y-auto bg-background/95 lg:hidden"
          >
            <div className="flex min-h-full flex-col items-center justify-center gap-3 px-6 pb-6 pt-24">
              {sections.map((item, index) => (
                <motion.button
                  key={item.id}
                  aria-current={activeSection === item.id ? "location" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  onClick={() => {
                    scrollToSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`sketch-card w-full max-w-xs px-5 py-3 text-2xl transition-transform duration-100 hover:rotate-1 hover:bg-[var(--post-it)] ${
                    activeSection === item.id ? "text-accent" : "text-foreground"
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
