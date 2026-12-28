import { experience } from "@/data/cv";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mb-14 max-w-2xl">
        <p className="text-[0.75rem] font-medium tracking-[0.2em] text-forest uppercase">
          Experience
        </p>
        <h2 className="display mt-3 text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl">
          Four years building and leading web platforms.
        </h2>
      </div>

      <ol className="relative space-y-0">
        {experience.map((job, index) => (
          <li
            key={`${job.company}-${job.period}`}
            className="relative grid gap-6 border-t border-line py-10 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-12"
          >
            <div>
              <p className="text-sm tracking-wide text-ink-muted">
                {job.period}
              </p>
              <h3 className="display mt-2 text-2xl font-semibold tracking-tight text-ink">
                {job.role}
              </h3>
              <p className="mt-2 text-base text-forest">
                {job.company}
                <span className="text-ink-muted"> · {job.location}</span>
              </p>
              {index === 0 ? (
                <span className="mt-4 inline-block text-[0.7rem] font-semibold tracking-[0.16em] text-sky uppercase">
                  Current
                </span>
              ) : null}
            </div>

            <ul className="space-y-3">
              {job.highlights.map((item) => (
                <li
                  key={item}
                  className="relative pl-5 text-base leading-relaxed text-ink-muted before:absolute before:top-[0.65em] before:left-0 before:h-1.5 before:w-1.5 before:bg-forest/70 before:content-['']"
                >
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
