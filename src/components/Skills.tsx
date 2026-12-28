import { skills } from "@/data/cv";

export function Skills() {
  const entries = Object.entries(skills);

  return (
    <section
      id="skills"
      className="relative border-y border-line bg-[linear-gradient(180deg,rgba(26,90,72,0.06),transparent_40%),color-mix(in_srgb,var(--bg-elevated)_55%,transparent)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-14 max-w-2xl">
          <p className="text-[0.75rem] font-medium tracking-[0.2em] text-forest uppercase">
            Skills
          </p>
          <h2 className="display mt-3 text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl">
            Full-stack depth with a frontend core.
          </h2>
        </div>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map(([group, items]) => (
            <div key={group}>
              <h3 className="display text-lg font-semibold tracking-tight text-ink">
                {group}
              </h3>
              <div className="mt-3 h-px w-10 origin-left animate-draw bg-forest/60" />
              <ul className="mt-4 space-y-1.5">
                {items.map((skill) => (
                  <li key={skill} className="text-sm leading-relaxed text-ink-muted">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
