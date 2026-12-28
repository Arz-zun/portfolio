import { profile } from "@/data/cv";

export function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <p className="text-[0.75rem] font-medium tracking-[0.2em] text-forest uppercase">
            About
          </p>
          <h2 className="display mt-3 text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl">
            Engineering products that stay fast, clear, and maintainable.
          </h2>
        </div>
        <div className="space-y-6 text-base leading-relaxed text-ink-muted sm:text-lg">
          <p>{profile.summary}</p>
          <p>
            Currently leading React / Next.js development at Sterling Wells
            Nepal, shipping accounting modules end-to-end — from Spring Boot
            APIs and data models to polished, responsive interfaces.
          </p>
        </div>
      </div>
    </section>
  );
}
