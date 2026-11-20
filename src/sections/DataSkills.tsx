import { Link } from "react-router-dom";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { projectsByRole } from "../data/profile";
import { ui } from "../data/ui";
import { useLang } from "../i18n";
import { Reveal, SectionHeader } from "../components/ui";

/** The data case studies as a supporting skill: compact cards, each with its headline number, in the DA colour. */
export default function DataSkills() {
  const { t } = useLang();
  const list = projectsByRole("da");

  return (
    <section id="data" data-role="da" className="scroll-mt-24">
      <SectionHeader n="04" title={t(ui.nav.data)} aside={<span className="label">{t(ui.dataAside, { n: list.length })}</span>} />
      <p className="mb-8 max-w-3xl text-muted-fg">{t(ui.dataIntro)}</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => {
          const m = p.metrics?.[0];
          return (
            <Reveal key={p.slug} delay={i * 0.05}>
              <Link
                to={`/projects/${p.slug}`}
                className="tile group flex h-full flex-col p-5 hover:border-accent/40 hover:shadow-[0_30px_60px_-30px_hsl(var(--accent)/0.35)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted-fg">Fig. 4.{i + 1}</span>
                  {p.university && (
                    <span className="label inline-flex items-center gap-1.5 rounded-full border border-fg/20 px-2.5 py-1 !text-fg/80">
                      <GraduationCap size={12} /> {t(ui.universityProject)}
                    </span>
                  )}
                </div>
                {m && (
                  <>
                    <p className="heading mt-4 text-4xl text-accent">{m.value}</p>
                    <p className="mt-1 text-xs leading-snug text-muted-fg">{t(m.label)}</p>
                  </>
                )}
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug transition-colors duration-300 group-hover:text-accent">{t(p.title)}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 3).map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
                <span className="link-arrow mt-auto self-start pt-5">
                  {t(ui.viewCase)} <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
