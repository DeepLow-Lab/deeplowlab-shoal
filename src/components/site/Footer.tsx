import { Github, Instagram, Linkedin, Mail, Twitter } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useT } from "@/i18n";
import { getLocalizedPathname } from "@/i18n/detect";
import { useLocale } from "@/i18n/LocaleProvider";

const SOCIALS = [
  { key: "github", href: "https://github.com/DeepLow-Lab", Icon: Github },
  { key: "linkedin", href: "https://linkedin.com", Icon: Linkedin },
  { key: "x", href: "https://x.com", Icon: Twitter },
  { key: "instagram", href: "https://instagram.com", Icon: Instagram },
  { key: "email", href: "mailto:deeplowlab@gmail.com", Icon: Mail },
];

export function Footer() {
  const t = useT();
  const locale = useLocale();

  return (
    <footer
      id="contact"
      className="relative z-[2] border-t border-line px-4 pb-8 pt-10 font-mono text-[10px] text-dim sm:px-6 md:px-12 md:pb-10 md:pt-[60px] md:text-[12px]"
    >
      <div className="grid gap-10 md:grid-cols-3">
        <div>
          <div className="dot text-[14px] tracking-[1px] text-trace">
            DEEPLOW<span className="text-dim">_LAB</span>
          </div>
          <p className="mt-4 max-w-[280px] font-sans text-[13px] font-light leading-[1.7] text-dim">
            {t.footer.blurb}
          </p>
        </div>

        <div>
          <div className="mb-4 tracking-[2px] text-dim">{t.footer.navigate}</div>
          <ul className="space-y-2">
            <li>
              <a href="#work" className="transition-colors hover:text-signal">
                {t.nav.homeLinks.core}
              </a>
            </li>
            <li>
              <a href="#shoal" className="transition-colors hover:text-signal">
                {t.nav.homeLinks.shoal}
              </a>
            </li>
            <li>
              <Link to={getLocalizedPathname("/shoal", locale)} className="transition-colors hover:text-surface">
                {t.footer.shoalLink}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="mb-4 tracking-[2px] text-dim">{t.footer.signalOut}</div>
          <div className="flex gap-2">
            {SOCIALS.map(({ key, href, Icon }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={t.footer.socials[key as keyof typeof t.footer.socials]}
                className="flex h-9 w-9 items-center justify-center border border-line text-dim transition-colors hover:border-trace hover:text-trace"
              >
                <Icon className="h-4 w-4" strokeWidth={1.5} />
              </a>
            ))}
          </div>
          <div className="mt-5 tracking-[1px]">{t.footer.city}</div>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
        <div>{t.footer.copyright}</div>
        <div>{t.footer.footerTag}</div>
      </div>
    </footer>
  );
}
