"use client";

import NextLink from "next/link";
import { useLocale } from "next-intl";
import ThemeSwitcher from "@/components/ThemeSwitcher";

interface SiteNavLinksProps {
  isHome?: boolean;
  variant?: "themed" | "dark";
  activeBlog?: boolean;
  showThemeSwitcher?: boolean;
  locale?: string;
}

export default function SiteNavLinks({
  isHome = false,
  variant = "themed",
  showThemeSwitcher = false,
  locale: propLocale,
}: SiteNavLinksProps) {
  const hookLocale = useLocale();
  const locale = propLocale || hookLocale;
  const isFr = locale === "fr";

  const linkCls =
    variant === "dark"
      ? "text-gray-300 hover:text-white transition-colors"
      : "text-gray-700 dark:text-gray-200 hover:text-accent transition-colors";

  const links = [
    {
      id: "about",
      label: isFr ? "À propos" : "About",
    },
    {
      id: "skills",
      label: isFr ? "Compétences" : "Skills",
    },
    {
      id: "projects",
      label: isFr ? "Projets" : "Projects",
    },
    {
      id: "education",
      label: isFr ? "Formation" : "Education",
    },
    {
      id: "certifications",
      label: isFr ? "Certifications" : "Certifications",
    },
    {
      id: "contact",
      label: "Contact",
    },
  ];

  return (
    <div className="hidden md:flex items-center gap-5 lg:gap-7">
      {links.map((link) =>
        isHome ? (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`${linkCls} text-sm lg:text-base whitespace-nowrap`}
          >
            {link.label}
          </a>
        ) : (
          <NextLink
            key={link.id}
            href={`/${locale}#${link.id}`}
            className={`${linkCls} text-sm lg:text-base whitespace-nowrap`}
          >
            {link.label}
          </NextLink>
        ),
      )}

      {showThemeSwitcher && <ThemeSwitcher />}
    </div>
  );
}
