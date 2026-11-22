import { allSkills, profile } from "../data/profile";
import { ui } from "../data/ui";
import { useLang } from "../i18n";
import { Reveal, SectionHeader } from "../components/ui";
import SkillChip from "../components/SkillChip";

/** Skills grouped by area; each one filters the projects below (see SkillChip). */
export default function Skills() {
  const { t } = useLang();

  return (
    <section id="skills" className="scroll-mt-24">
      <SectionHeader n="03" title={t(ui.nav.skills)} aside={<span className="label">{t(ui.skillsAside, { n: allSkills.length })}</span>} />
      <p className="mb-8 max-w-3xl text-muted-fg">{t(ui.skillsIntro)}</p>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {profile.skills.map((g, i) => (
          <Reveal key={g.group.en} delay={i * 0.05} className="tile p-5">
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted-fg">0{i + 1}</p>
            <h3 className="mt-2 font-display text-lg font-semibold">{t(g.group)}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s.id}>
                  <SkillChip skill={s} count className="!px-3 !py-1.5 !text-xs" />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
