import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { easeOut, Arrow } from "./motion.jsx";
import { SCAN, TOOLS, MISSING } from "./data.js";

function Swap() {
  const [i, set] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => { if (reduce) return; const id = setInterval(() => set((n) => (n + 1) % MISSING.length), 2200); return () => clearInterval(id); }, [reduce]);
  return (
    <span className="relative inline-block min-w-[4ch] align-baseline">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={i} className="it inline-block text-iris"
          initial={{ opacity: 0, y: "0.3em", filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: "-0.3em", filter: "blur(10px)" }} transition={{ duration: 0.55, ease: easeOut }}>
          {MISSING[i].name}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// Replays the real scan, line by line, like a terminal.
const LINES = [
  `GET zuddl.com/sitemap.xml`,
  `${SCAN.storiesScanned} customer stories found`,
  ...TOOLS.map((t) => `migrated from ${t.name.padEnd(13)} ${t.stories.length} ${t.stories.length > 1 ? "stories" : "story  "}  ${t.hasCompare ? "compare page ✓" : "no page"}`),
  `${MISSING.length} switch pages ready to draft`,
];

function Scanner() {
  const reduce = useReducedMotion();
  const [n, set] = useState(reduce ? LINES.length : 1);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => set((k) => (k >= LINES.length + 6 ? 1 : k + 1)), 520);
    return () => clearInterval(id);
  }, [reduce]);
  const shown = LINES.slice(0, Math.min(n, LINES.length));
  return (
    <div className="overflow-hidden rounded-2xl bg-night shadow-[0_40px_90px_-40px_#320972cc] text-[12px] leading-[1.7] text-lilac sm:text-[13px]" aria-label="A replay of the scan of zuddl.com">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="mono ml-3 text-[11px] text-white/50">python tools/switch_pages.py</span>
      </div>
      <div className="mono h-[300px] overflow-hidden px-4 py-3 sm:h-[330px]">
        {shown.map((l, i) => (
          <div key={i} className={`whitespace-pre-wrap sm:whitespace-pre ${/no page/.test(l) ? "text-orange" : /✓/.test(l) ? "text-mint" : i === LINES.length - 1 ? "text-white" : ""}`}>
            <span className="text-white/30">$ </span>{l}
          </div>
        ))}
        <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-lilac" />
      </div>
    </div>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 120]);
  const y2 = useTransform(scrollY, [0, 700], [0, -60]);
  return (
    <section className="relative overflow-hidden bg-mist">
      <motion.div aria-hidden style={{ y }} className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-lilac/70 blur-[110px]" />
      <motion.div aria-hidden style={{ y: y2 }} className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[#ffd9bd]/70 blur-[100px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 [&>*]:min-w-0 px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: easeOut }}
            className="brico text-[15px] font-semibold text-violet">Your homepage says “Switch event platforms for the last time.”</motion.p>
          <h1 className="kin mt-5 text-[clamp(2.5rem,6.6vw,5.4rem)] leading-[0.98] text-night">
            {["Your", "customers", "already", "left"].map((w, i) => (
              <motion.span key={w} className="mr-[0.22em] inline-block" initial={{ opacity: 0, y: 28, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: 0.1 + i * 0.08, ease: easeOut }}>{w}</motion.span>
            ))}
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}><Swap />.</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 16, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: 0.5, ease: easeOut }}
            className="mt-7 max-w-xl text-[17px] leading-relaxed text-slate sm:text-[19px]">
            Your case studies name {TOOLS.length} tools that teams moved off. You have a comparison page for {TOOLS.length - MISSING.length} of them.
            I wrote a small script that turns those stories into finished “switching from” pages, and ran it.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="mt-9 flex flex-wrap gap-3">
            <a href="#pages" className="btn group inline-flex items-center gap-2 rounded-lg px-6 py-3 text-[15px] font-bold">See the pages <Arrow className="h-4 w-4 transition group-hover:translate-x-1" /></a>
            <a href="#engine" className="inline-flex items-center gap-2 rounded-lg border border-violet/30 bg-white px-6 py-3 text-[15px] font-bold text-violet">How it runs</a>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 30, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.1, delay: 0.35, ease: easeOut }}>
          <Scanner />
        </motion.div>
      </div>
    </section>
  );
}
