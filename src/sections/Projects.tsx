import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, GraduationCap, X } from "lucide-react";
import { projectsByRole, skillById, skillsOf, type Project } from "../data/profile";
import { ui } from "../data/ui";
import { useLang } from "../i18n";
import { Magnetic, Reveal, SectionHeader, cardLink } from "../components/ui";
import { CvButton } from "../components/Cv";
import ProjectCard from "../components/ProjectCard";
import SkillChip, { SkillLink } from "../components/SkillChip";

const fadeIn = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10% 0px" },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
} as const;

/** All projects: Business Analysis first, then the data work. ?skill=<id> shows only the projects that used that skill. */
export default function Projects() {
  const { t } = useLang();
  const skill = skillById(new URLSearchParams(useLocation().search).get("skill"));
  const shown = (p: Project) => !skill || skill.projects.includes(p.slug);
  const ba = projectsByRole("ba").filter(shown);
  const da = projectsByRole("da").filter(shown);
  // work projects first; coursework gets its own group underneath
  const work = ba.filter((p) => !p.university);
  const uni = ba.filter((p) => p.university);
  // a lone non-featured card at the end of a group stretches across the row instead of leaving a gap
  const loneLast = (group: Project[]) => {
    const regular = group.filter((p) => !p.featured);
    return regular.length % 2 === 1 ? regular[regular.length - 1] : null;
  };
  const lastWork = loneLast(work);
  const lastUni = loneLast(uni);
  const n = ba.length + da.length;

  return (
    <section id="projects" className="scroll-mt-24">
      <SectionHeader n="04" title={t(ui.projectsTitle)} aside={<span className="label">{t(ui.projectsCount, { n })}</span>} />

      {skill && (
        <div role="status" className="mb-10 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-accent/40 bg-accent/[0.06] px-4 py-3">
          <span className="label">{t(ui.filterBy)}</span>
          <span className="font-display text-lg font-semibold text-accent">{t(skill.name)}</span>
          <span className="label">· {t(ui.projectsCount, { n })}</span>
          <SkillLink id={null} className="btn btn-ghost ml-auto !min-h-[2.25rem] !px-3">
            <X size={14} /> {t(ui.clearFilter)}
          </SkillLink>
        </div>
      )}

      {ba.length > 0 && (
        <div data-role="ba">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <GroupTitle text={t(ui.projectGroup.ba)} />
            <Magnetic>
              <CvButton role="ba" className="btn btn-accent w-full sm:w-auto" wrapClassName="w-full sm:w-auto">
                <FileText size={15} /> {t(ui.viewCv, { role: "BA" })}
              </CvButton>
            </Magnetic>
          </div>

          {/* keyed by the filter so a new filter fades the cards in again */}
          <motion.div key={skill?.id ?? "all"} {...fadeIn} className="grid gap-4 md:grid-cols-2">
            {work.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} wide={!!p.featured || p === lastWork} />
            ))}

            {uni.length > 0 && (
              <div className={`flex flex-wrap items-end justify-between gap-2 md:col-span-2 ${work.length ? "mt-8 border-t border-line pt-6" : ""}`}>
                <p className="flex items-center gap-2 font-display text-xl font-semibold">
                  <GraduationCap size={18} className="text-accent" /> {t(ui.universityProjects)}
                </p>
                <span className="label">{t(ui.universityHint)}</span>
              </div>
            )}
            {uni.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={work.length + i} wide={!!p.featured || p === lastUni} />
            ))}
          </motion.div>
        </div>
      )}

      {da.length > 0 && (
        <div data-role="da" className={ba.length ? "mt-16" : ""}>
          <GroupTitle text={t(ui.projectGroup.da)} />
          <p className="mb-8 mt-3 max-w-3xl text-muted-fg">{t(ui.dataIntro)}</p>
          <motion.div key={skill?.id ?? "all"} {...fadeIn} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {da.map((p, i) => (
              <DataCard key={p.slug} p={p} n={ba.length + i + 1} />
            ))}
          </motion.div>
        </div>
      )}
    </section>
  );
}

function GroupTitle({ text }: { text: string }) {
  return (
    <h3 className="flex items-center gap-3 font-display text-2xl font-semibold">
      <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_10px_hsl(var(--accent))]" />
      {text}
    </h3>
  );
}

/** Compact data case study: its headline number, title and skills. */
function DataCard({ p, n }: { p: Project; n: number }) {
  const { t } = useLang();
  const m = p.metrics?.[0];
  return (
    <Reveal className="h-full">
      <div className="tile group flex h-full flex-col p-5 hover:border-accent/40 hover:shadow-[0_30px_60px_-30px_hsl(var(--accent)/0.35)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted-fg">Fig. 4.{n}</span>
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
        <h4 className="mt-4 font-display text-lg font-semibold leading-snug transition-colors duration-300 group-hover:text-accent">
          <Link to={`/projects/${p.slug}`} className={cardLink}>
            {t(p.title)}
          </Link>
        </h4>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {skillsOf(p.slug).map((s) => (
            <li key={s.id}>
              <SkillChip skill={s} />
            </li>
          ))}
        </ul>
        <span className="link-arrow mt-auto self-start pt-5">
          {t(ui.viewCase)} <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Reveal>
  );
}
