import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ui } from "../data/ui";
import { useLang } from "../i18n";
import { useReducedMotion } from "../hooks";

type View = "asis" | "tobe";
type Kind = "start" | "end" | "task" | "manual" | "gateway";
type Pos = [number, number] | null; // null: the node is not part of that view

// an illustrative retail purchasing flow, drawn in a 500 × 260 box
const NODES: { id: string; kind: Kind; label?: keyof typeof ui.intro.nodes; at: Record<View, Pos> }[] = [
  { id: "start", kind: "start", at: { asis: [24, 130], tobe: [24, 130] } },
  { id: "store", kind: "task", label: "store", at: { asis: [98, 62], tobe: [100, 130] } },
  { id: "mail1", kind: "manual", label: "email", at: { asis: [176, 168], tobe: null } },
  { id: "excel", kind: "manual", label: "excel", at: { asis: [248, 60], tobe: null } },
  { id: "merch", kind: "task", label: "merch", at: { asis: [322, 150], tobe: [196, 130] } },
  { id: "mail2", kind: "manual", label: "email", at: { asis: [392, 58], tobe: null } },
  { id: "gate", kind: "gateway", label: "inStock", at: { asis: null, tobe: [278, 130] } },
  { id: "wh", kind: "task", label: "warehouse", at: { asis: [430, 196], tobe: [366, 72] } },
  { id: "po", kind: "task", label: "supplier", at: { asis: null, tobe: [366, 190] } },
  { id: "end", kind: "end", at: { asis: [478, 112], tobe: [474, 130] } },
];
// [from, to, bend]: an edge with a bend is rework, drawn as a dashed curve (the sign picks the side it bows to)
const EDGES: Record<View, [string, string, number?][]> = {
  asis: [
    ["start", "store"], ["store", "mail1"], ["mail1", "excel"], ["excel", "merch"], ["merch", "store", -0.2],
    ["merch", "mail2"], ["mail2", "wh"], ["wh", "mail1", -0.35], ["wh", "end"],
  ],
  tobe: [["start", "store"], ["store", "merch"], ["merch", "gate"], ["gate", "wh"], ["gate", "po"], ["wh", "end"], ["po", "end"]],
};
const HOLD = 3200;
const MOVE = 1.1;

const SIZE: Record<Kind, [number, number]> = { start: [10, 10], end: [11, 11], gateway: [18, 18], task: [40, 15], manual: [30, 13] };
const at = (id: string, v: View) => NODES.find((n) => n.id === id)!.at[v]!;
const kind = (id: string) => NODES.find((n) => n.id === id)!.kind;

/** Line from the edge of one node to the edge of the next, so the arrowhead stays visible. */
function edgePath(a: string, b: string, bend: number | undefined, v: View) {
  const [x1, y1] = at(a, v);
  const [x2, y2] = at(b, v);
  const trim = (x: number, y: number, dx: number, dy: number, k: Kind) => {
    const [hw, hh] = SIZE[k];
    const s = Math.min(hw / Math.abs(dx || 1e-6), hh / Math.abs(dy || 1e-6));
    return [x + dx * s, y + dy * s];
  };
  const [dx, dy] = [x2 - x1, y2 - y1];
  const [sx, sy] = trim(x1, y1, dx, dy, kind(a));
  const [ex, ey] = trim(x2, y2, -dx, -dy, kind(b));
  if (bend === undefined) return `M${sx},${sy} L${ex},${ey}`;
  const [mx, my] = [(sx + ex) / 2 - dy * bend, (sy + ey) / 2 + dx * bend];
  return `M${sx},${sy} Q${mx},${my} ${ex},${ey}`;
}

function stats(v: View) {
  const nodes = NODES.filter((n) => n.at[v]);
  const edges = EDGES[v];
  const ends = new Set(["start", "end"]);
  return [
    [ui.intro.stats.steps, nodes.filter((n) => n.kind === "task" || n.kind === "manual").length],
    [ui.intro.stats.handoffs, edges.filter(([a, b]) => !ends.has(a) && !ends.has(b)).length],
    [ui.intro.stats.loops, edges.filter(([, , bend]) => bend !== undefined).length],
    [ui.intro.stats.manual, nodes.filter((n) => n.kind === "manual").length],
  ] as const;
}

/**
 * Cover figure: the same purchasing work as a tangled AS-IS process (email, Excel, rework loops)
 * and as a clean TO-BE flow with one decision. It switches on its own; the chips pick a view.
 */
export default function ProcessFlow() {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const [view, setView] = useState<View>("asis");

  useEffect(() => {
    if (reduced) return;
    const id = setTimeout(() => setView((v) => (v === "asis" ? "tobe" : "asis")), HOLD + MOVE * 1000);
    return () => clearTimeout(id);
  }, [view, reduced]);

  const move = { duration: reduced ? 0 : MOVE, ease: [0.22, 1, 0.36, 1] as const };
  const tobe = view === "tobe";

  return (
    <figure className="tile overflow-hidden p-4 sm:p-5">
      <figcaption className="mb-3 flex items-center justify-between gap-3">
        <span className="label">Fig. 0 · {tobe ? "TO-BE" : "AS-IS"}</span>
        <span className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-ba">{t(ui.intro.sameWork)}</span>
      </figcaption>

      <svg viewBox="0 0 500 260" role="img" aria-label={t(tobe ? ui.intro.altTobe : ui.intro.altAsis)} className="h-auto w-full">
        <defs>
          <marker id="pf-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L8,4 L0,8 z" fill="hsl(var(--fg) / 0.55)" />
          </marker>
          <marker id="pf-arrow-back" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L8,4 L0,8 z" fill="#fb7185" />
          </marker>
        </defs>

        {/* edges of the current view draw in once the nodes have moved */}
        <AnimatePresence mode="wait">
          <motion.g key={view} exit={{ opacity: 0, transition: { duration: reduced ? 0 : 0.25 } }}>
            {EDGES[view].map(([a, b, bend]) => {
              const back = bend !== undefined;
              return (
              <motion.path
                key={`${a}-${b}`}
                d={edgePath(a, b, bend, view)}
                fill="none"
                stroke={back ? "#fb7185" : "hsl(var(--fg) / 0.45)"}
                strokeWidth={back ? 1.6 : 1.4}
                strokeDasharray={back ? "5 4" : undefined}
                markerEnd={`url(#${back ? "pf-arrow-back" : "pf-arrow"})`}
                initial={{ pathLength: reduced ? 1 : 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : MOVE * 0.75 }}
              />
              );
            })}
          </motion.g>
        </AnimatePresence>

        {NODES.map((n) => {
          const pos = n.at[view] ?? n.at[view === "asis" ? "tobe" : "asis"]!;
          const shown = !!n.at[view];
          const [w, h] = SIZE[n.kind];
          const label = n.label ? t(ui.intro.nodes[n.label]) : "";
          return (
            <motion.g
              key={n.id}
              initial={false}
              animate={{ x: pos[0], y: pos[1], opacity: shown ? 1 : 0, scale: shown ? 1 : 0.6 }}
              transition={move}
            >
              {n.kind === "start" && <circle r={w} fill="hsl(var(--card))" stroke="hsl(var(--fg) / 0.7)" strokeWidth={1.5} />}
              {n.kind === "end" && <circle r={w} fill="hsl(var(--card))" stroke="hsl(var(--ba))" strokeWidth={3.5} />}
              {n.kind === "gateway" && (
                <>
                  <rect x={-12.7} y={-12.7} width={25.4} height={25.4} transform="rotate(45)" fill="hsl(var(--card))" stroke="hsl(var(--ba))" strokeWidth={1.6} />
                  <text y={30} textAnchor="middle" className="fill-fg font-mono text-[10px]">
                    {label}
                  </text>
                </>
              )}
              {(n.kind === "task" || n.kind === "manual") && (
                <>
                  <rect
                    x={-w}
                    y={-h}
                    width={w * 2}
                    height={h * 2}
                    rx={n.kind === "task" ? 7 : 3}
                    fill="hsl(var(--card))"
                    stroke={n.kind === "manual" ? "#fb7185" : tobe ? "hsl(var(--ba))" : "hsl(var(--fg) / 0.5)"}
                    strokeDasharray={n.kind === "manual" ? "3 3" : undefined}
                    strokeWidth={1.4}
                  />
                  <text y={4} textAnchor="middle" className={`font-mono text-[11px] ${n.kind === "manual" ? "fill-rose-300" : "fill-fg"}`}>
                    {label}
                  </text>
                </>
              )}
            </motion.g>
          );
        })}
      </svg>

      <dl className="mt-3 hidden grid-cols-4 gap-1 border-t border-line pt-3 sm:grid">
        {stats(view).map(([k, v]) => (
          <div key={k.en} className="text-center">
            <dt className="font-mono text-[0.625rem] uppercase text-muted-fg">{t(k)}</dt>
            <dd className={`font-mono text-sm tabular-nums ${v === 0 ? "text-ba" : ""}`}>{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={t(ui.intro.pickView)}>
        {(["asis", "tobe"] as View[]).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            aria-pressed={v === view}
            className={`cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-wider transition-all duration-300 ${
              v === view ? "border-ba bg-ba/15 text-fg" : "border-line text-muted-fg hover:border-fg/40 hover:text-fg"
            }`}
          >
            {v === "asis" ? "AS-IS" : "TO-BE"}
          </button>
        ))}
      </div>
      <p className="mt-3 hidden font-mono text-[0.5625rem] uppercase tracking-[0.15em] text-muted-fg/70 sm:block">{t(ui.intro.credit)}</p>
    </figure>
  );
}
