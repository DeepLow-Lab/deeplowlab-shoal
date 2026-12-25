import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { Footer } from "@/components/site/Footer";
import { Modal } from "@/components/site/Modal";
import { InquiryForm } from "@/components/site/InquiryForm";
import { Reveal } from "@/components/site/Reveal";
import { SHOAL_SERVICES } from "@/config/shoalPricing";
import { useT } from "@/i18n";

const SITE_URL = "https://deeplowlab.tech";
const ALT_LINKS = [
  { rel: "alternate", hrefLang: "en", href: `${SITE_URL}/en/shoal` },
  { rel: "alternate", hrefLang: "fr", href: `${SITE_URL}/fr/shoal` },
  { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/en/shoal` },
];
const DEFAULT_OG_IMAGE = "https://deeplowlab.tech/og-image.png";

export const Route = createFileRoute("/$lang/shoal")({
  head: ({ params }) => {
    const locale = params.lang === "fr" ? "fr" : "en";
    const title =
      locale === "fr"
        ? "Shoal — Développement web par DeepLow Lab"
        : "Shoal — Web Development by DeepLow Lab";
    const description =
      locale === "fr"
        ? "Shoal propose des réalisations Surface, Systems, Automation et Custom — de la présence web aux applications et à l'automatisation."
        : "Shoal offers Surface, Systems, Automation and Custom builds — from presence to web applications to workflow automation.";
    const ogDescription =
      locale === "fr"
        ? "Réalisations web Surface, Systems, Automation et Custom, livrées par DeepLow Lab."
        : "Surface, Systems, Automation and Custom web builds, delivered by DeepLow Lab.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        {
          name: "robots",
          content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        },
        { property: "og:title", content: title },
        { property: "og:description", content: ogDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${SITE_URL}/${locale}/shoal` },
        { property: "og:image", content: DEFAULT_OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: title },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: ogDescription },
        { name: "twitter:image", content: DEFAULT_OG_IMAGE },
        { name: "twitter:image:alt", content: title },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/${locale}/shoal` }, ...ALT_LINKS],
    };
  },
  component: ShoalPage,
});

function ShoalPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [productsOpen, setProductsOpen] = useState(false);
  const { lang } = Route.useParams();
  const t = useT();
  const serviceCopy = t.shoalPage.services;
  const serviceDetails = {
    surface: serviceCopy.surface,
    systems: serviceCopy.systems,
    automation: serviceCopy.automation,
    custom: serviceCopy.custom,
  };

  return (
    <>
      <main>
        {/* HERO */}
        <section className="relative z-[2] px-4 py-16 sm:px-6 md:px-12 md:py-24">
          <Reveal>
            <div className="mx-auto max-w-[900px]">
              <div className="eyebrow-dot mb-6 flex items-center gap-[10px] font-mono text-[11px] tracking-[2px] text-surface md:text-[12px]">
                {t.shoalPage.hero.eyebrow}
              </div>
              <h1 className="dot text-[26px] leading-[1.3] tracking-[0.5px] md:text-[46px] md:leading-[1.25]">
                {t.shoalPage.hero.title1} <span className="text-surface">{t.shoalPage.hero.title2}</span>
              </h1>
              <p className="mt-5 max-w-[620px] text-[15px] font-light leading-[1.7] text-dim md:text-[18px]">
                {t.shoalPage.hero.body}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#pricing" className="btn-surface w-full text-center sm:w-auto">
                  {t.shoalPage.hero.seePricing}
                </a>
                <button
                  type="button"
                  className="btn-ghost-line w-full sm:w-auto"
                  onClick={() => setProductsOpen(true)}
                >
                  {t.shoalPage.hero.seeShoalProducts}
                </button>
                <Link to={`/${lang}`} className="btn-ghost-line w-full text-center sm:w-auto">
                  {t.shoalPage.hero.backToDeepLowLab}
                </Link>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="relative z-[2] px-4 py-12 sm:px-6 md:px-12 md:py-20">
          <div className="mx-auto max-w-[1100px]">
            <Reveal>
              <div className="mb-4 font-mono text-[10px] tracking-[2px] text-dim md:text-[12px]">
                <span className="text-surface">01</span> / {t.shoalPage.servicesIntro.eyebrow.split(" / ")[1]}
              </div>
              <h2 className="dot mb-3 text-[20px] leading-[1.4] md:text-[28px]">
                {t.shoalPage.servicesIntro.title}
              </h2>
              <p className="max-w-[560px] text-[14px] font-light leading-[1.7] text-dim md:text-[16px]">
                {t.shoalPage.servicesIntro.body}
              </p>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SHOAL_SERVICES.map((s, i) => (
                <Reveal key={s.id} delay={i * 0.06}>
                  <button
                    type="button"
                    onClick={() => setSelected(s.name)}
                    aria-label={`${t.shoalPage.servicesIntro.ariaPrefix} ${s.name}`}
                    className="flex h-full w-full flex-col border border-line bg-panel p-6 text-left transition-colors hover:border-surface focus:border-surface focus:outline-none"
                  >
                    <div className="font-mono text-[11px] tracking-[1px] text-surface">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="dot mt-3 text-[14px] tracking-[0.5px] md:text-[16px]">
                      {s.name}
                    </h3>
                    <p className="mt-3 text-[13px] font-light leading-[1.6] text-dim">
                      {serviceDetails[s.id as keyof typeof serviceDetails].blurb}
                    </p>
                    {serviceDetails[s.id as keyof typeof serviceDetails].features.length > 0 && (
                      <ul className="mt-5 space-y-2">
                        {serviceDetails[s.id as keyof typeof serviceDetails].features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-[13px] font-light text-dim">
                            <span className="mt-[7px] h-[5px] w-[5px] flex-none rounded-full bg-surface" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-auto pt-6 font-mono text-[12px] text-signal">{s.price}</div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative z-[2] px-4 pb-16 sm:px-6 md:px-12 md:pb-24">
          <Reveal>
            <div
              className="mx-auto max-w-[1100px] border border-line p-6 md:p-8"
              style={{ background: "linear-gradient(90deg, rgba(79,209,197,.06), transparent)" }}
            >
              <div className="font-mono text-[11px] tracking-[2px] text-surface">
                {t.shoalPage.maintenance.eyebrow}
              </div>
              <p className="mt-3 max-w-[720px] text-[14px] font-light leading-[1.7] text-signal md:text-[16px]">
                {t.shoalPage.maintenance.note}
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={`${t.shoalPage.inquiry.titlePrefix}${selected ?? ""}`}
        accent="surface"
      >
        <p className="mb-5 text-[13px] font-light leading-[1.6] text-dim">{t.shoalPage.inquiry.body}</p>
        <InquiryForm accent="surface" division="shoal" projectType={selected ?? ""} />
      </Modal>

      <Modal
        open={productsOpen}
        onClose={() => setProductsOpen(false)}
        title={t.shoalPage.inquiry.productsTitle}
        accent="surface"
      >
        <p className="text-[14px] font-light leading-[1.7] text-dim">{t.shoalPage.inquiry.productsBody}</p>
        <button type="button" className="btn-ghost-line mt-6 w-full" onClick={() => setProductsOpen(false)}>
          {t.shoalPage.inquiry.close}
        </button>
      </Modal>
    </>
  );
}
