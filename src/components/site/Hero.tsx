import { Reveal } from "./Reveal";
import { useT } from "@/i18n";

export function Hero({
  onViewWork,
  onStartProject,
}: {
  onViewWork: () => void;
  onStartProject: () => void;
}) {
  const t = useT();
  const title2 = t.home.hero.title2;
  const accentWord = title2.includes("SILICIUM") ? "SILICIUM" : "SILICON";
  const [title2Before, title2After] = title2.split(accentWord);

  return (
    <section
      data-parallax-section
      className="relative z-[2] flex min-h-[70vh] items-center px-4 py-14 sm:px-6 md:min-h-screen md:justify-start md:px-12 md:py-20"
      style={{ transform: "none" }}
    >
      <div
        data-parallax-block
        className="relative w-full max-w-[820px] md:ml-[clamp(32px,7vw,120px)]"
        style={{ transform: "none" }}
      >
        <Reveal>
          <div className="eyebrow-dot mb-7 flex items-center gap-[10px] font-mono text-[11px] tracking-[2px] text-trace md:text-[12px]">
            {t.home.hero.eyebrow}
          </div>
          <h1 className="dot text-[28px] leading-[1.3] tracking-[0.5px] sm:text-[40px] md:text-[56px] md:leading-[1.25]">
            {t.home.hero.title1}
            <br />
            {title2Before}
            <span className="text-trace">{accentWord}</span>
            {title2After}
          </h1>
          <p className="mt-5 max-w-[560px] text-[15px] font-light leading-[1.6] text-dim md:mt-7 md:text-[19px]">
            {t.home.hero.body}
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row md:mt-11 md:gap-4">
            <button type="button" className="btn-trace w-full sm:w-auto" onClick={onViewWork}>
              {t.home.hero.viewWork}
            </button>
            <button
              type="button"
              className="btn-ghost-line w-full sm:w-auto"
              onClick={onStartProject}
            >
              {t.home.hero.startProject}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
