import { PORTFOLIO_IMAGES } from '../data/portfolioData';
import { resolveAssetUrl } from '../utils/assetUrl';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-light-border dark:border-dark-border">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-4 p-gutter-md md:p-gutter-xl border-b lg:border-b-0 lg:border-r border-light-border dark:border-dark-border flex flex-col justify-between gap-gutter-lg bg-light-surface-alt dark:bg-dark-surface-alt">
          <div>
            <span className="font-section text-section-num-mobile md:text-section-num text-light-accent dark:text-dark-accent block tabular-nums">
              01
            </span>
            <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase block mt-gutter-xs">
              BACKGROUND
            </span>
          </div>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-balance">
            ABOUT ME.
          </h2>
        </div>

        <div className="lg:col-span-8 p-gutter-md md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <div className="border border-light-border dark:border-dark-border rounded-none p-gutter-lg bg-light-surface dark:bg-dark-surface">
              <span className="font-label text-label-sm text-light-accent dark:text-dark-accent uppercase block mb-gutter-sm">
                EDUCATION // 2023 — MAY 2027
              </span>
              <h3 className="font-title text-title-md uppercase mb-gutter-sm text-balance">
                B.Tech Computer Science &amp; Engineering
              </h3>
              <p className="font-body text-body-md text-light-secondary dark:text-dark-secondary text-pretty">
                Studying at Parul University in Vadodara, Gujarat (graduating May 2027), with coursework and academic focus on AI and automation.
              </p>
            </div>

            <div className="border border-light-border dark:border-dark-border rounded-none p-gutter-lg bg-light-surface dark:bg-dark-surface">
              <span className="font-label text-label-sm text-light-accent dark:text-dark-accent uppercase block mb-gutter-sm">
                TECHNICAL STACK
              </span>
              <h3 className="font-title text-title-md uppercase mb-gutter-sm text-balance">
                MERN Stack &amp; Python
              </h3>
              <p className="font-body text-body-md text-light-secondary dark:text-dark-secondary text-pretty">
                Working primarily with React, Node.js, Express, MongoDB, and Python to build full-stack web applications and REST APIs.
              </p>
            </div>
          </div>

          <div className="border border-light-border dark:border-dark-border rounded-none px-gutter-lg py-gutter-md bg-light-surface dark:bg-dark-surface flex flex-wrap items-center justify-between gap-gutter-sm">
            <p className="font-body text-body-md text-light-secondary dark:text-dark-secondary">
              I go by <strong className="text-light-on-surface dark:text-dark-on-surface font-semibold">Zaw Moe Hein</strong> on academic records and certificates, and <strong className="text-light-on-surface dark:text-dark-on-surface font-semibold">Rohan Btr</strong> on developer platforms.
            </p>
            <div className="flex items-center gap-gutter-md shrink-0">
              <a
                href={resolveAssetUrl(PORTFOLIO_IMAGES.resumePdf)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-sm uppercase text-light-accent dark:text-dark-accent underline underline-offset-4 hover:opacity-80 transition-opacity duration-state-change whitespace-nowrap"
              >
                Resume (PDF)
              </a>
              <a
                href="https://github.com/Rohan-Btr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-sm uppercase underline underline-offset-4 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-state-change whitespace-nowrap"
              >
                @Rohan-Btr
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
