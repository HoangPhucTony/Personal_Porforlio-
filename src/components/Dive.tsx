import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ui } from "../data/ui";
import { useLang } from "../i18n";
import { useScrollLock } from "../hooks";

type Step = { x: number; y: number; kind: "start" | "task" | "gateway" | "corner" | "end"; label?: keyof typeof ui.intro.flow };

// the TO-BE flow across the screen, in percent; the end event is where we dive in
const STEPS: Step[] = [
  { x: 8, y: 62, kind: "start" },
  { x: 24, y: 62, kind: "task", label: "request" },
  { x: 41, y: 62, kind: "task", label: "approve" },
  { x: 57, y: 62, kind: "gateway" },
  { x: 57, y: 38, kind: "corner" },
  { x: 73, y: 38, kind: "task", label: "transfer" },
  { x: 89, y: 38, kind: "end" },
];
const END = STEPS[STEPS.length - 1];

const DRAW = 0.9; // seconds for the flow
const DIVE = 0.55; // seconds for the end event to open onto the site

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Second intro screen, about a second and a half: the TO-BE flow draws across the screen,
 * each step lights up as the flow reaches it, and the end event opens up into the site.
 * Any click or key skips it.
 */
export default function Dive({ onDone }: { onDone: () => void }) {
  const { t } = useLang();
  const finished = useRef(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useScrollLock(true);

  // the path is drawn in real pixels: a stretched viewBox breaks the dash trick behind pathLength
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const on = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  const px = STEPS.map((s) => [(s.x / 100) * size.w, (s.y / 100) * size.h]);
  const path = "M" + px.map(([x, y]) => `${x},${y}`).join(" L");
  // each step lights up when the line reaches it, so its delay follows the length drawn so far
  const seg = px.slice(1).map(([x, y], i) => Math.hypot(x - px[i][0], y - px[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  const reach = px.map((_, i) => (seg.slice(0, i).reduce((a, b) => a + b, 0) / total) * DRAW);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    doneRef.current();
  };

  useEffect(() => {
    const id = setTimeout(finish, (DRAW + DIVE + 0.1) * 1000);
    // no wheel here: momentum from the scroll that left the cover would skip this screen at once
    const onKey = (e: KeyboardEvent) => ["Enter", " ", "Escape", "ArrowDown", "PageDown"].includes(e.key) && finish();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 cursor-pointer overflow-hidden bg-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      onClick={finish}
    >
      <svg aria-hidden viewBox={`0 0 ${size.w} ${size.h}`} className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="dive-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="hsl(var(--ba))" stopOpacity="0.25" />
            <stop offset="1" stopColor="hsl(var(--ba))" />
          </linearGradient>
        </defs>
        <motion.path
          d={path}
          fill="none"
          stroke="url(#dive-line)"
          strokeWidth={2}
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: DRAW, ease: "linear" }}
        />
      </svg>

      {/* BPMN shapes light up as the flow reaches them (HTML, so they stay crisp on any screen) */}
      {STEPS.map((s, i) =>
        s.kind === "corner" || s.kind === "end" ? null : (
          <motion.div
            key={i}
            aria-hidden
            className="absolute flex h-0 w-0 items-center justify-center"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, delay: reach[i], ease }}
          >
            {s.kind === "start" && <span className="h-4 w-4 shrink-0 rounded-full border-2 border-fg/70 bg-bg" />}
            {s.kind === "gateway" && <span className="h-5 w-5 shrink-0 rotate-45 border-2 border-ba bg-bg" />}
            {s.kind === "task" && s.label && (
              <span className="shrink-0 whitespace-nowrap rounded-lg border border-ba/80 bg-card px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-fg shadow-[0_0_24px_-6px_hsl(var(--ba)/0.6)]">
                {t(ui.intro.flow[s.label])}
              </span>
            )}
          </motion.div>
        ),
      )}

      {/* the end event: pops, then grows past the edges of the screen */}
      <div aria-hidden className="absolute flex h-0 w-0 items-center justify-center" style={{ left: `${END.x}%`, top: `${END.y}%` }}>
        <motion.span
          className="h-[300vmax] w-[300vmax] shrink-0 rounded-full border-2 border-ba bg-[radial-gradient(circle,hsl(var(--ba)/0.35),hsl(var(--bg))_70%)] shadow-[0_0_40px_hsl(var(--ba))]"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 0.012, 0.007, 1] }}
          transition={{ duration: DIVE + 0.2, delay: DRAW - 0.1, times: [0, 0.2, 0.3, 1], ease }}
        />
      </div>
    </motion.div>
  );
}
