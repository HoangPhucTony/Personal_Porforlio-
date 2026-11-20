import { motion } from "framer-motion";
import { FileText, GraduationCap } from "lucide-react";
import { projectsByRole, type Project } from "../data/profile";
import { ui } from "../data/ui";
import { useLang } from "../i18n";
import { Magnetic, SectionHeader } from "../components/ui";
import { CvButton } from "../components/Cv";
import ProjectCard from "../components/ProjectCard";

/** Business Analyst projects; the data work has its own section (DataSkills). */
export default function Projects() {
  const { t } = useLang();
  const list = projectsByRole("ba");
  // work projects first; coursework gets its own group underneath
  const work = list.filter((p) => !p.university);
  const uni = list.filter((p) => p.university);
  // a lone non-featured card at the end of a group stretches across the row instead of leaving a gap
  const loneLast = (group: Project[]) => {
    const regular = group.filter((p) => !p.featured);
    return regular.length % 2 === 1 ? regular[regular.length - 1] : null;
  };
  const lastWork = loneLast(work);
  const lastUni = loneLast(uni);

  return (
    <section id="projects" data-role="ba" className="scroll-mt-24">
      <SectionHeader n="03" title={t(ui.projectsTitle)} aside={<span className="label">{t(ui.projectsCount, { n: list.length })} · {t(ui.roleLabel.ba)}</span>} />

      <div className="mb-8 flex justify-end">
        <Magnetic>
          <CvButton role="ba" className="btn btn-accent w-full sm:w-auto" wrapClassName="w-full sm:w-auto">
            <FileText size={15} /> {t(ui.viewCv, { role: "BA" })}
          </CvButton>
        </Magnetic>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-4 md:grid-cols-2"
      >
        {work.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} wide={!!p.featured || p === lastWork} />
        ))}

        {uni.length > 0 && (
          <div className="mt-8 flex flex-wrap items-end justify-between gap-2 border-t border-line pt-6 md:col-span-2">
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
    </section>
  );
}
