import { projects } from "@/data/cv";

const rowClass =
  "group grid gap-4 py-8 transition-colors sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)_auto] sm:items-baseline sm:gap-8 sm:py-10";

export function Projects() {
  return (
    <section
      id="work"
      className="relative border-y border-line bg-[color-mix(in_srgb,var(--bg-elevated)_70%,transparent)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-14 max-w-2xl">
          <p className="text-[0.75rem] font-medium tracking-[0.2em] text-forest uppercase">
            Selected work
          </p>
          <h2 className="display mt-3 text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl">
            Products shipped across accounting, hospitality, learning, and
            commerce.
          </h2>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {projects.map((project) => {
            const body = (
              <>
                <div>
                  <h3 className="display text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-forest">
                    {project.name}
                  </h3>
                  {project.note ? (
                    <p className="mt-1 text-sm text-ink-muted">{project.note}</p>
                  ) : null}
                </div>

                <p className="text-base leading-relaxed text-ink-muted">
                  {project.description}
                </p>

                <div className="flex flex-col items-start gap-3 sm:items-end">
                  <p className="max-w-[14rem] text-left text-xs leading-relaxed tracking-wide text-ink-muted sm:text-right">
                    {project.stack.join(" · ")}
                  </p>
                  {project.url ? (
                    <span className="text-[0.75rem] font-semibold tracking-[0.14em] text-forest uppercase transition-transform duration-300 group-hover:translate-x-1">
                      Visit →
                    </span>
                  ) : null}
                </div>
              </>
            );

            return (
              <li key={project.name}>
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${rowClass} hover:bg-[rgba(26,90,72,0.04)]`}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={rowClass}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
