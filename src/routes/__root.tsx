import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { BootSequence, BOOT_SESSION_KEY } from "@/components/site/BootSequence";
import { NewYearEffects } from "@/components/site/NewYearEffects";
import { Nav } from "@/components/site/Nav";
import { PcbTraceProvider } from "@/components/pcb/PcbTraceProvider";
import { PcbTraceLayer } from "@/components/pcb/PcbTraceLayer";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { DEFAULT_LOCALE, getLocaleFromPathname } from "@/i18n/detect";
import { en, fr } from "@/i18n";

const SITE_URL = "https://deeplowlab.tech";
const SITE_NAME = "DeepLow Lab";
// Note: og-image.png should be a 1200x630 PNG for production.
// Create from official brand assets (icon-512.png as base).
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
const TWITTER_HANDLE = "@deeplowlab";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "DeepLow Lab — Building From The Silicon Up" },
      {
        name: "description",
        content: "Embedded hardware, software and edge AI, built from the silicon up.",
      },
      { name: "author", content: "DeepLow Lab" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "theme-color", content: "#0d0d0d", media: "(prefers-color-scheme: dark)" },
      { name: "theme-color", content: "#fafafa", media: "(prefers-color-scheme: light)" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "DeepLow Lab — Building From The Silicon Up" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: TWITTER_HANDLE },
      { name: "twitter:creator", content: TWITTER_HANDLE },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      { name: "twitter:image:alt", content: "DeepLow Lab — Building From The Silicon Up" },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "sitemap", href: `${SITE_URL}/sitemap.xml` },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { rel: "icon", href: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { rel: "icon", href: "/icon-512.png", type: "image/png", sizes: "512x512" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const locale = getLocaleFromPathname(pathname) ?? DEFAULT_LOCALE;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
    sameAs: [
      "https://github.com/deeplowlab",
      "https://twitter.com/deeplowlab",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-000-000-0000",
      contactType: "customer service",
      availableLanguage: ["English"],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang={locale}>
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isShoalPage = pathname.endsWith("/shoal");
  const locale = getLocaleFromPathname(pathname) ?? DEFAULT_LOCALE;
  const t = locale === "fr" ? fr : en;
  const [booting, setBooting] = useState(false);
  const [navRevealed, setNavRevealed] = useState(true);
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (isShoalPage) {
      setBooting(false);
      setNavRevealed(true);
      return;
    }

    if (sessionStorage.getItem(BOOT_SESSION_KEY)) return;
    setBooting(true);
    setNavRevealed(false);
  }, [isShoalPage]);

  const finishBoot = useCallback(() => {
    setBooting(false);
    setNavRevealed(true);
  }, []);

  const navLinks = isShoalPage
    ? [
        { label: t.nav.shoalLinks.home, href: "/", to: `/${locale}` },
        { label: t.nav.shoalLinks.pricing, href: "#pricing" },
        { label: t.nav.shoalLinks.contact, href: "#contact" },
      ]
    : [
        { label: t.nav.homeLinks.core, href: "#work" },
        { label: t.nav.homeLinks.shoal, href: "#shoal" },
        { label: t.nav.homeLinks.contact, href: "#contact" },
      ];

  return (
    <QueryClientProvider client={queryClient}>
      <LocaleProvider locale={locale}>
        <PcbTraceProvider parallax={!isShoalPage}>
          <div className="relative min-h-screen bg-void">
            {!isShoalPage && booting && <BootSequence onDone={finishBoot} />}
            <NewYearEffects />
            <PcbTraceLayer intensity={isShoalPage ? 0.45 : 1} />
            <Nav revealed={isShoalPage ? true : navRevealed} links={navLinks} />
            <Outlet />
          </div>
        </PcbTraceProvider>
      </LocaleProvider>
    </QueryClientProvider>
  );
}
