import { PORTFOLIO_IMAGES } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section className="border-b border-light-border dark:border-dark-border">
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="md:col-span-7 p-gutter-md md:p-gutter-lg lg:p-gutter-xl border-b md:border-b-0 md:border-r border-light-border dark:border-dark-border flex flex-col justify-between gap-gutter-md lg:gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-xs border-b border-light-border dark:border-dark-border pb-gutter-sm md:pb-gutter-md">
              <span className="font-label text-label-sm sm:text-label-lg text-light-accent dark:text-dark-accent uppercase">
                B.TECH CSE // PARUL UNIVERSITY
              </span>
              <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase">
                VADODARA, INDIA
              </span>
            </div>

            {/* Mobile-only compact profile card so photo & identity appear above the fold */}
            <div className="md:hidden flex items-center gap-gutter-md border border-light-border dark:border-dark-border rounded-none bg-light-surface dark:bg-dark-surface p-gutter-sm">
              <ResilientImage
                src={PORTFOLIO_IMAGES.portrait}
                alt="Zaw Moe Hein (Rohan Btr) portrait"
                fallbackTitle="ZMH"
                className="w-16 h-20 object-cover object-top shrink-0 border border-light-border dark:border-dark-border rounded-none"
              />
              <div className="min-w-0">
                <span className="font-title text-title-md uppercase block text-balance">
                  Zaw Moe Hein
                </span>
                <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase block">
                  Rohan Btr // 2023–2027
                </span>
              </div>
            </div>

            <h1 className="font-display text-headline-lg-mobile sm:text-display-xl-mobile md:text-headline-lg lg:text-display-xl uppercase text-balance">
              FULL-STACK DEVELOPER &amp; CS STUDENT.
            </h1>

            <p className="font-body text-body-md sm:text-body-lg text-light-secondary dark:text-dark-secondary max-w-prose text-pretty">
              I&apos;m Zaw Moe Hein (Rohan Btr), a B.Tech Computer Science student at Parul University (2023–2027). I build web apps with the MERN stack and Python.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm min-h-11 px-gutter-sm sm:px-gutter-lg py-gutter-sm sm:py-gutter-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border border-light-border dark:border-dark-border rounded-none font-label text-label-sm sm:text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-light-accent dark:hover:bg-dark-accent hover:text-light-on-accent dark:hover:text-dark-on-accent hover:border-light-accent dark:hover:border-dark-accent"
              >
                <span>View Projects</span>
                <span className="material-symbols-outlined text-body-md sm:text-title-md" aria-hidden="true">
                  south_east
                </span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-gutter-sm min-h-11 px-gutter-sm sm:px-gutter-lg py-gutter-sm sm:py-gutter-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border rounded-none font-label text-label-sm sm:text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors duration-state-change hover:bg-light-primary dark:hover:bg-dark-primary hover:text-light-on-primary dark:hover:text-dark-on-primary"
              >
                <span>Get in Touch</span>
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-light-border dark:border-dark-border pt-gutter-sm md:pt-gutter-md gap-gutter-sm md:gap-gutter-md">
              <div>
                <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase block">
                  Online Alias
                </span>
                <span className="font-label text-label-lg uppercase text-balance">Rohan Btr</span>
              </div>
              <div>
                <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase block">
                  Graduation
                </span>
                <span className="font-label text-label-lg uppercase text-balance">May 2027</span>
              </div>
              <div>
                <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase block">
                  Code
                </span>
                <a
                  href="https://github.com/Rohan-Btr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs py-gutter-xs font-label text-label-lg uppercase underline underline-offset-4 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-state-change"
                >
                  <span>GitHub</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_outward
                  </span>
                </a>
              </div>
              <div>
                <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase block">
                  Network
                </span>
                <a
                  href="https://www.linkedin.com/in/rohan-btr-550972268/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs py-gutter-xs font-label text-label-lg uppercase underline underline-offset-4 hover:text-light-accent dark:hover:text-dark-accent transition-colors duration-state-change"
                >
                  <span>LinkedIn</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Portrait Column (Tablet & Desktop side-by-side) */}
        <div className="hidden md:flex md:col-span-5 bg-light-surface-alt dark:bg-dark-surface-alt items-center justify-center p-gutter-md lg:p-gutter-lg">
          <div className="w-full max-w-md border-2 border-light-border dark:border-dark-border rounded-none bg-light-surface dark:bg-dark-surface relative overflow-hidden group">
            <ResilientImage
              src={PORTFOLIO_IMAGES.portrait}
              alt="Zaw Moe Hein (Rohan Btr) portrait"
              fallbackTitle="Zaw Moe Hein (Rohan Btr)"
              fallbackMeta="B.Tech CSE // Parul University"
              className="w-full aspect-4/5 object-cover object-top transition-transform duration-surface-enter group-hover:scale-102"
            />
            <div className="border-t border-light-border dark:border-dark-border px-gutter-md py-gutter-sm bg-light-surface dark:bg-dark-surface flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm uppercase">ZAW MOE HEIN (ROHAN BTR)</span>
              <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase shrink-0">
                2023–2027
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
