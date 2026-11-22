import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import type { Skill } from "../data/profile";
import { ui } from "../data/ui";
import { useLang } from "../i18n";
import { scrollToTarget } from "../hooks";

/** Link to the home page's projects filtered by a skill (null clears the filter), keeping other params such as ?lang. */
export function SkillLink({ id, className, title, current, children }: { id: string | null; className?: string; title?: string; current?: boolean; children: ReactNode }) {
  const { pathname, search } = useLocation();
  const home = pathname === "/";
  const params = new URLSearchParams(search);
  if (id) params.set("skill", id);
  else params.delete("skill");
  const q = params.toString();
  return (
    <Link
      to={{ pathname: "/", search: q ? `?${q}` : "", hash: "#projects" }}
      // on the home page a filter change replaces the history entry and glides back to the top of the projects
      replace={home}
      onClick={() => home && setTimeout(() => scrollToTarget("#projects"), 80)}
      className={className}
      title={title}
      aria-current={current || undefined}
    >
      {children}
    </Link>
  );
}

/** Filters the projects by this skill, or clears the filter when it is already the active one. */
export default function SkillChip({ skill: s, count = false, className = "" }: { skill: Skill; count?: boolean; className?: string }) {
  const { t } = useLang();
  const { pathname, search } = useLocation();
  const name = t(s.name);

  if (!s.projects.length) {
    return (
      <span className={`chip inline-flex items-center gap-1.5 border-dashed hover:!border-line hover:!text-muted-fg ${className}`} title={t(ui.skillElsewhere, { where: s.note ?? "" })}>
        {name}
        {s.note && <span className="opacity-60">· {s.note}</span>}
      </span>
    );
  }

  const on = pathname === "/" && new URLSearchParams(search).get("skill") === s.id;
  return (
    // z-[2] keeps the chip clickable above a card's full-size link
    <SkillLink
      id={on ? null : s.id}
      current={on}
      title={t(ui.skillCount, { name, n: s.projects.length })}
      className={`chip relative z-[2] inline-flex items-center gap-1.5 ${on ? "!border-accent !bg-accent/15 !text-accent" : ""} ${className}`}
    >
      {name}
      {count && <span className={on ? "" : "text-accent"}>{s.projects.length}</span>}
    </SkillLink>
  );
}
