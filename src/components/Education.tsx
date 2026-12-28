import { education } from "@/data/cv";

export function Education() {
  return (
    <section
      id="education"
      className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mb-12 max-w-2xl">
        <p className="text-[0.75rem] font-medium tracking-[0.2em] text-forest uppercase">
          Education
        </p>
        <h2 className="display mt-3 text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl">
          Foundations in computer science.
        </h2>
      </div>

      <ul className="space-y-8">
        {education.map((item) => (
          <li
            key={item.degree}
            className="grid gap-2 border-t border-line pt-8 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] sm:items-baseline"
          >
            <div>
              <h3 className="display text-xl font-semibold tracking-tight text-ink">
                {item.degree}
              </h3>
              <p className="mt-1 text-ink-muted">{item.school}</p>
            </div>
            <p className="text-sm tracking-wide text-ink-muted sm:text-right">
              {item.period}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
