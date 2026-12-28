import { profile } from "@/data/cv";

export function Hero() {
  const parts = profile.name.split(" ");
  const first = parts.slice(0, -1).join(" ");
  const last = parts.at(-1) ?? "";

  return (
    <section
      id="top"
      className="hero relative isolate flex min-h-[100svh] items-end overflow-hidden sm:items-center"
    >
      <div aria-hidden className="hero-stage pointer-events-none absolute inset-0 -z-10">
        <div className="hero-wash" />
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-a" />
        <div className="hero-orb hero-orb-b" />
        <div className="hero-orb hero-orb-c" />

        <div className="hero-mark-wrap">
          <svg
            className="hero-mark"
            viewBox="0 0 640 640"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="hero-spin-cw">
              <circle
                cx="320"
                cy="320"
                r="248"
                stroke="rgba(26, 90, 72, 0.35)"
                strokeWidth="1.25"
              />
              <circle cx="320" cy="72" r="6" fill="var(--forest)" opacity="0.7" />
              <circle cx="568" cy="320" r="6" fill="var(--forest)" opacity="0.7" />
              <circle cx="320" cy="568" r="6" fill="var(--forest)" opacity="0.7" />
              <circle cx="72" cy="320" r="6" fill="var(--forest)" opacity="0.7" />
            </g>
            <g className="hero-spin-ccw">
              <circle
                cx="320"
                cy="320"
                r="168"
                stroke="rgba(58, 107, 140, 0.3)"
                strokeWidth="1.25"
                strokeDasharray="18 14"
              />
            </g>
            <circle
              cx="320"
              cy="320"
              r="72"
              stroke="rgba(26, 90, 72, 0.55)"
              strokeWidth="1.25"
              fill="rgba(159, 212, 191, 0.12)"
            />
            <path
              d="M320 48v544M48 320h544"
              stroke="rgba(13, 27, 34, 0.12)"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path
              d="M152 152l336 336M488 152L152 488"
              stroke="rgba(13, 27, 34, 0.06)"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <p className="hero-watermark display">{profile.shortName}</p>
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32">
        <div className="max-w-3xl">
          <p className="animate-rise delay-1 mb-6 inline-flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.22em] text-forest uppercase">
            <span className="hero-pulse h-1.5 w-1.5 rounded-[1px] bg-forest" />
            {profile.location}
          </p>

          <h1 className="display animate-rise delay-2 text-[clamp(3.2rem,11vw,6.75rem)] leading-[0.9] font-semibold tracking-[-0.04em] text-ink">
            <span className="block">{first}</span>
            <span className="mt-1 block text-forest sm:mt-2">{last}</span>
          </h1>

          <div className="animate-rise delay-3 mt-8 h-px w-24 origin-left animate-draw bg-forest/50" />

          <p className="animate-rise delay-3 mt-8 max-w-lg text-xl leading-snug font-medium tracking-tight text-ink sm:text-2xl">
            {profile.title}
            <span className="mx-2 text-forest/50">/</span>
            {profile.focus}
          </p>

          <p className="animate-rise delay-4 mt-4 max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
            {profile.heroLine}
          </p>

          <div className="animate-rise delay-5 mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#work"
              className="inline-flex items-center justify-center bg-forest px-6 py-3.5 text-[0.8rem] font-semibold tracking-[0.14em] text-[#f3f6f4] uppercase transition-[background,transform] duration-300 hover:bg-forest-deep hover:translate-y-[-1px]"
            >
              View work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center border border-ink/15 bg-[rgba(255,255,255,0.28)] px-6 py-3.5 text-[0.8rem] font-semibold tracking-[0.14em] text-ink uppercase backdrop-blur-sm transition-[border-color,background,transform] duration-300 hover:border-forest/40 hover:bg-[rgba(255,255,255,0.5)] hover:translate-y-[-1px]"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
