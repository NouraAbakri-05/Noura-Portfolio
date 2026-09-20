"use client";

import { useLocale } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { Link } from "@/i18n/routing";

interface MobileMenuProps {
  isHome?: boolean;
  hideAbout?: boolean;
  hideProjects?: boolean;
  hideBlog?: boolean;
  locale?: string;
}

export default function MobileMenu({ isHome = false, locale: propLocale }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const hookLocale = useLocale();
  const locale = propLocale || hookLocale;
  const isFr = locale === "fr";

  const menuRef = useRef<HTMLDivElement>(null);
  const menuPanelId = useId();
  const closeIconTitleId = useId();
  const menuIconTitleId = useId();

  const links = [
    { id: "about", label: isFr ? "À propos" : "About" },
    { id: "skills", label: isFr ? "Compétences" : "Skills" },
    { id: "projects", label: isFr ? "Projets" : "Projects" },
    { id: "education", label: isFr ? "Formation" : "Education" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    if (open) {
      document.addEventListener("keydown", onKeyDown);
    }

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open || !menuRef.current) return;

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      const focusableElements = menuRef.current!.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement?.focus();
      }
    };

    document.addEventListener("keydown", handleTabKey);

    return () => document.removeEventListener("keydown", handleTabKey);
  }, [open]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);

    element?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setOpen(false);
  };

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={menuPanelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center justify-center rounded-md p-2 min-h-[44px] min-w-[44px] text-gray-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)]"
      >
        {open ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6"
            role="img"
            aria-labelledby={closeIconTitleId}
          >
            <title id={closeIconTitleId}>Close menu</title>
            <path
              fillRule="evenodd"
              d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z"
              clipRule="evenodd"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6"
            role="img"
            aria-labelledby={menuIconTitleId}
          >
            <title id={menuIconTitleId}>Open menu</title>
            <path
              fillRule="evenodd"
              d="M3.75 6.75A.75.75 0 0 1 4.5 6h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Zm0 5.25a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Zm.75 4.5a.75.75 0 0 0 0 1.5h15a.75.75 0 0 0 0-1.5h-15Z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </button>

      {open && (
        <div id={menuPanelId} className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />

          <div
            ref={menuRef}
            className="relative ml-auto h-full w-64 sm:w-72 max-w-[75%] theme-panel p-5 shadow-xl overflow-y-auto"
          >
            <nav className="space-y-1 flex flex-col items-end text-right">
              {links.map((item) =>
                isHome ? (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="block rounded px-2 py-2 text-base text-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    key={item.id}
                    href={{ pathname: "/", hash: item.id }}
                    onClick={() => setOpen(false)}
                    className="block rounded px-2 py-2 text-base text-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    {item.label}
                  </Link>
                ),
              )}

              <div className="h-px my-3 w-full bg-[var(--panel-border)]" />

              <div className="w-full flex justify-end mb-2">
                <LanguageSwitcher />
              </div>

              <div className="w-full flex justify-end">
                <ThemeSwitcher variant="mobile" />
              </div>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
