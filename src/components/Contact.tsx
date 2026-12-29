import { profile } from "@/data/cv";
import { publicPath } from "@/lib/paths";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_0%,rgba(58,107,140,0.18),transparent_50%),radial-gradient(ellipse_at_90%_80%,rgba(26,90,72,0.16),transparent_45%),linear-gradient(180deg,#1a3d34,#123029)]" />

      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <p className="text-[0.75rem] font-medium tracking-[0.2em] text-[#9fd4bf] uppercase">
          Contact
        </p>
        <h2 className="display mt-4 max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight text-[#f3f6f4] sm:text-5xl md:text-6xl">
          Let&apos;s build something durable.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#b7c7bf]">
          Open to collaborations, product engineering roles, and thoughtful
          conversations about React, Next.js, and Java systems.
        </p>

        <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-10">
          <a
            href={`mailto:${profile.email}`}
            className="display text-xl font-semibold text-[#9fd4bf] underline decoration-[#9fd4bf]/40 underline-offset-8 transition-colors hover:text-[#f3f6f4] hover:decoration-[#f3f6f4]"
          >
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone}`}
            className="text-base tracking-wide text-[#c5d4cb] transition-colors hover:text-[#f3f6f4]"
          >
            {profile.phone}
          </a>
          <a
            href={publicPath("/Arjun_Chaudhary_CV.pdf")}
            download
            className="inline-flex w-fit items-center justify-center border border-[rgba(159,212,191,0.4)] px-6 py-3.5 text-[0.8rem] font-semibold tracking-[0.14em] text-[#9fd4bf] uppercase transition-[background,border-color,color] duration-300 hover:border-[#9fd4bf] hover:bg-[#9fd4bf] hover:text-ink"
          >
            Download CV
          </a>
        </div>

        <p className="mt-16 text-sm text-[#7aa892]">{profile.location}</p>
      </div>
    </section>
  );
}
