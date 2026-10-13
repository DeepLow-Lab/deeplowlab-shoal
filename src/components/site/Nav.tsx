import { Link, useRouterState } from "@tanstack/react-router";

import { getLocalizedPathname, setLocalePreference } from "@/i18n/detect";
import { useLocale } from "@/i18n/LocaleProvider";
import { useT } from "@/i18n";

type NavLink = { label: string; href: string; to?: string };

export function Nav({
  revealed,
  links = [
    { label: "CORE", href: "#work" },
    { label: "SHOAL", href: "#shoal" },
    { label: "CONTACT", href: "#contact" },
  ],
  accent = "trace",
}: {
  revealed: boolean;
  links?: NavLink[];
  accent?: "trace" | "surface";
}) {
  const locale = useLocale();
  const t = useT();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const hash = useRouterState({ select: (state) => state.location.hash });
  const frenchPath = getLocalizedPathname(pathname, "fr");
  const englishPath = getLocalizedPathname(pathname, "en");

  return (
    <nav
      className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line px-6 py-4 backdrop-blur-md transition-opacity duration-500 md:px-12 md:py-[22px]"
      style={{
        background: "rgba(11,13,15,0.85)",
        opacity: revealed ? 1 : 0,
      }}
    >
      <Link
        to={getLocalizedPathname("/", locale)}
        id="navWordmark"
        className="dot text-[12px] tracking-[1px] md:text-[15px]"
        style={{ color: accent === "trace" ? "var(--trace)" : "var(--surface)" }}
      >
        DEEPLOW<span className="text-dim">_LAB</span>
      </Link>
      <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.5px] text-dim md:gap-8 md:text-[12px]">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <Link
            to={frenchPath}
            hash={hash || undefined}
            resetScroll={false}
            aria-label={t.nav.switchToFrench}
            aria-current={locale === "fr" ? "page" : undefined}
            lang="fr"
            onClick={() => setLocalePreference("fr")}
            className={locale === "fr" ? "text-trace" : "transition-colors hover:text-signal"}
          >
            FR
          </Link>
          <span className="text-dim">/</span>
          <Link
            to={englishPath}
            hash={hash || undefined}
            resetScroll={false}
            aria-label={t.nav.switchToEnglish}
            aria-current={locale === "en" ? "page" : undefined}
            lang="en"
            onClick={() => setLocalePreference("en")}
            className={locale === "en" ? "text-trace" : "transition-colors hover:text-signal"}
          >
            EN
          </Link>
        </div>

        <div className="hidden gap-8 md:flex">
          {links.map((l) =>
            l.to ? (
              <Link key={l.label} to={l.to} className="transition-colors hover:text-signal">
                {l.label}
              </Link>
            ) : (
              <a key={l.label} href={l.href} className="transition-colors hover:text-signal">
                {l.label}
              </a>
            ),
          )}
        </div>
      </div>
    </nav>
  );
}
