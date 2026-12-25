import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { CapabilitiesGrid } from "@/components/site/CapabilitiesGrid";
import { ViaTransition } from "@/components/site/ViaTransition";
import { ShoalSection } from "@/components/site/ShoalSection";
import { Modal } from "@/components/site/Modal";
import { InquiryForm } from "@/components/site/InquiryForm";
import { useT } from "@/i18n";

const SITE_URL = "https://deeplowlab.tech";
const ALT_LINKS = [
  { rel: "alternate", hrefLang: "en", href: `${SITE_URL}/en` },
  { rel: "alternate", hrefLang: "fr", href: `${SITE_URL}/fr` },
  { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/en` },
];

const DEFAULT_OG_IMAGE = "https://deeplowlab.tech/og-image.png";

export const Route = createFileRoute("/$lang/")({
  head: ({ params }) => {
    const locale = params.lang === "fr" ? "fr" : "en";
    const title =
      locale === "fr"
        ? "DeepLow Lab — Construire depuis le silicium"
        : "DeepLow Lab — Building From The Silicon Up";
    const description =
      locale === "fr"
        ? "DeepLow Lab conçoit du matériel embarqué, de la vision par ordinateur et de l'IA embarquée pour des systèmes physiques, plus des produits web via Shoal."
        : "DeepLow Lab builds embedded hardware, computer vision and edge AI for physical-world systems — plus web products through Shoal.";
    const ogDescription =
      locale === "fr"
        ? "Matériel embarqué, vision par ordinateur et IA embarquée, réunis en un seul pipeline pour des problèmes du monde physique."
        : "Embedded hardware, computer vision and edge AI, engineered as one pipeline for physical-world problems.";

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
        { property: "og:url", content: `${SITE_URL}/${locale}` },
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
      links: [{ rel: "canonical", href: `${SITE_URL}/${locale}` }, ...ALT_LINKS],
    };
  },
  component: Home,
});

function Home() {
  const [workOpen, setWorkOpen] = useState(false);
  const [startOpen, setStartOpen] = useState(false);
  const t = useT();

  return (
    <>
      <main>
        <Hero onViewWork={() => setWorkOpen(true)} onStartProject={() => setStartOpen(true)} />
        <CapabilitiesGrid />
        <ViaTransition />
        <ShoalSection />
      </main>
      <Footer />

      <Modal open={workOpen} onClose={() => setWorkOpen(false)} title={t.home.workModal.title}>
        <p className="text-[14px] font-light leading-[1.7] text-dim">{t.home.workModal.body}</p>
        <button type="button" className="btn-ghost-line mt-6 w-full" onClick={() => setWorkOpen(false)}>
          {t.home.workModal.close}
        </button>
      </Modal>

      <Modal open={startOpen} onClose={() => setStartOpen(false)} title={t.home.startModal.title}>
        <p className="mb-5 text-[13px] font-light leading-[1.6] text-dim">{t.home.startModal.body}</p>
        <InquiryForm division="core" sendEmail={true} />
      </Modal>
    </>
  );
}
