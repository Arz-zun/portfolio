import Image from "next/image";
import { profile } from "@/data/cv";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="/arjun.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-ken object-cover object-[62%_18%] sm:object-[70%_20%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(13,27,34,0.88)_0%,rgba(13,27,34,0.72)_38%,rgba(18,61,50,0.35)_62%,rgba(13,27,34,0.2)_100%)] sm:bg-[linear-gradient(100deg,rgba(13,27,34,0.9)_0%,rgba(13,27,34,0.78)_42%,rgba(18,61,50,0.28)_68%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,transparent_20%,rgba(13,27,34,0.45)_100%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:justify-center sm:px-8 sm:pb-24 sm:pt-32">
        <div className="max-w-xl text-[#f3f6f4]">
          <p className="animate-rise delay-1 mb-5 text-[0.75rem] font-medium tracking-[0.22em] text-[#c5d4cb] uppercase">
            {profile.location}
          </p>

          <h1 className="display animate-rise delay-2 text-[clamp(2.75rem,9vw,5.5rem)] leading-[0.92] font-semibold tracking-[-0.03em]">
            {profile.name.split(" ").slice(0, 2).join(" ")}
            <br />
            <span className="text-[#9fd4bf]">
              {profile.name.split(" ").slice(2).join(" ")}
            </span>
          </h1>

          <p className="animate-rise delay-3 mt-6 max-w-md text-lg leading-relaxed text-[#d5e0da] sm:text-xl">
            {profile.title}
            <span className="mx-2 text-[#7aa892]">·</span>
            {profile.focus}
          </p>

          <p className="animate-rise delay-4 mt-4 max-w-md text-base leading-relaxed text-[#b7c7bf]">
            {profile.heroLine}
          </p>

          <div className="animate-rise delay-5 mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center justify-center bg-[#9fd4bf] px-6 py-3.5 text-[0.8rem] font-semibold tracking-[0.14em] text-ink uppercase transition-[background,transform] duration-300 hover:bg-[#b8e4d0] hover:translate-y-[-1px]"
            >
              View work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center border border-[rgba(243,246,244,0.35)] px-6 py-3.5 text-[0.8rem] font-semibold tracking-[0.14em] text-[#f3f6f4] uppercase transition-[border-color,background] duration-300 hover:border-[#9fd4bf] hover:bg-[rgba(159,212,191,0.08)]"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--bg)] to-transparent" />
    </section>
  );
}
