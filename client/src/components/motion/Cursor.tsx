import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorState = "default" | "link" | "label" | "text" | "hidden";

/**
 * Context-aware cursor for fine-pointer devices only.
 * - Never renders on touch / coarse pointers or with reduced motion.
 * - Native cursor is restored over form fields (see index.css).
 * - Purely decorative: aria-hidden, pointer-events: none.
 * Elements can opt into a label with data-cursor="View" etc.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>("hidden");
  const [label, setLabel] = useState("");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove("has-custom-cursor");
      return;
    }
    root.classList.add("has-custom-cursor");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: Event) => {
      const t = e.target as HTMLElement | null;
      if (!t || !t.closest) return;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setLabel(labelled.dataset.cursor ?? "");
        setState("label");
        return;
      }
      if (t.closest("input, textarea, select, [contenteditable='true']")) {
        setState("text");
        return;
      }
      if (t.closest("a, button, [role='button'], label[for], summary")) {
        setState("link");
        return;
      }
      setState("default");
    };
    const onLeave = () => setState("hidden");
    const onDown = () => document.body.classList.add("cursor-down");
    const onUp = () => document.body.classList.remove("cursor-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ring = {
    default: { width: 34, height: 34, opacity: 1, backgroundColor: "rgba(216,90,48,0)" },
    link: { width: 64, height: 64, opacity: 1, backgroundColor: "rgba(216,90,48,0.12)" },
    label: { width: 96, height: 96, opacity: 1, backgroundColor: "rgba(216,90,48,1)" },
    text: { width: 6, height: 6, opacity: 0, backgroundColor: "rgba(216,90,48,0)" },
    hidden: { width: 34, height: 34, opacity: 0, backgroundColor: "rgba(216,90,48,0)" },
  }[state];

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[200]">
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border border-coral mix-blend-normal"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={ring}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      >
        {state === "label" && (
          <span className="t-mono whitespace-nowrap text-[0.65rem] text-obsidian">{label}</span>
        )}
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-coral"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: state === "default" || state === "link" ? 1 : 0, scale: state === "link" ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
