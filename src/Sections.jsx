import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, Arrow, easeOut } from "./motion.jsx";
import { SCAN, TOOLS, MISSING, LOGOS } from "./data.js";

export const Wordmark = ({ className = "" }) => <span className={`kin text-[26px] leading-none text-plum ${className}`} style={{ letterSpacing: "-0.06em" }}>zuddl</span>;

export function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-night px-4 py-2 text-center text-[12px] text-lilac">
      <span className="sm:hidden">Job sample by Dhruv Paleja · not Zuddl's site</span>
      <span className="hidden sm:inline">A job sample by Dhruv Paleja for Zuddl's Lead, Growth Engineering role. Not Zuddl's site, not affiliated. Buttons here don't book anything.</span>
    </div>
  );
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-9 z-40 px-3 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl bg-white/90 px-5 py-3 shadow-[0_10px_30px_-18px_#32097266] backdrop-blur">
        <a href="#top" aria-label="Top"><Wordmark /></a>
        <nav className="hidden items-center gap-8 text-[15px] font-semibold text-night md:flex">
          <a href="#today">What I found</a><a href="#pages">The pages</a><a href="#engine">How it runs</a><a href="#more">What's next</a>
        </nav>
        <a href="#about" className="btn rounded-lg px-4 py-2 text-[14px] font-bold">About me</a>
      </div>
    </header>
  );
}

export function Marquee() {
  const row = (k) => (
    <div key={k} className="flex shrink-0 items-center gap-16 pr-16">
      {LOGOS.map((n) => <img key={n} src={`./img/logo-${n}.png`} alt="" loading="lazy" className="h-8 w-auto max-w-[150px] object-contain opacity-80" />)}
    </div>
  );
  return (
    <div className="marquee overflow-hidden border-y border-line bg-white py-7" aria-label="Some of Zuddl's customers">
      <div className="track flex w-max">{row(1)}{row(2)}</div>
    </div>
  );
}

function H2({ kicker, children, light }) {
  return (
    <Reveal>
      <p className={`brico text-[15px] font-semibold ${light ? "text-lilac" : "text-violet"}`}>{kicker}</p>
      <h2 className={`kin mt-3 max-w-4xl text-[clamp(2rem,5vw,4rem)] leading-[1.02] ${light ? "text-white" : "text-night"}`}>{children}</h2>
    </Reveal>
  );
}

export function Today() {
  return (
    <section id="today" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <H2 kicker="What I found">Every case study says what the customer left. <span className="it text-violet">Nothing</span> uses it.</H2>
      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.15fr] [&>*]:min-w-0">
        <Reveal className="space-y-5 text-[17px] leading-relaxed text-slate">
          <p>Each customer story on zuddl.com has a small box called “Migrated from”. Across your {SCAN.storiesScanned} stories, it names {TOOLS.length} tools.</p>
          <p>Your comparison pages cover Cvent, Goldcast, Swoogo and Splash. Of the tools your own customers left, only Splash has one.</p>
          <p>So someone searching for a way off Hopin or Demio finds other people's pages, even though Streetbees, Zylo, Sprinto and Cloudsmith already made that exact move with you.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="frame overflow-hidden rounded-2xl">
            <table className="w-full text-left text-[14px] sm:text-[15px]">
              <thead className="bg-cloud text-[13px] text-gray"><tr><th className="px-4 py-3 font-semibold">Customers left</th><th className="px-4 py-3 font-semibold">Stories</th><th className="px-4 py-3 font-semibold">Compare page</th></tr></thead>
              <tbody>
                {TOOLS.map((t) => (
                  <tr key={t.name} className="border-t border-line">
                    <td className="px-4 py-2.5 font-semibold text-night">{t.name}</td>
                    <td className="px-4 py-2.5 text-slate">{t.stories.map((s) => s.customer).join(", ")}</td>
                    <td className={`px-4 py-2.5 font-semibold ${t.hasCompare ? "text-mint" : "text-orange"}`}>{t.hasCompare ? "Yes" : "None"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figure className="frame mt-6 overflow-hidden rounded-2xl">
            <img src="./img/today-story.png" alt="Streetbees customer story on zuddl.com with the Migrated from: Hopin box" className="w-full" />
            <figcaption className="border-t border-line px-4 py-3 text-[13px] text-gray">The Streetbees story: “Migrated from Hopin”, sitting in a box, linked to nothing.</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function SwitchPage({ tool }) {
  const st = tool.stories;
  const lead = st[0];
  const proof = st.flatMap((s) => s.stats.slice(0, 2).map((x) => ({ ...x, who: s.customer }))).slice(0, 4);
  const feats = [...new Set(st.flatMap((s) => s.features))].slice(0, 5);
  const names = st.map((s) => s.customer);
  const who = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0];
  return (
    <div className="bg-white">
      <div className="bg-plum px-5 pb-14 pt-10 text-center text-white sm:px-10">
        <p className="brico text-[14px] font-semibold text-lilac">Switching from {tool.name}</p>
        <h3 className="kin mx-auto mt-3 max-w-2xl text-[clamp(1.7rem,4.2vw,2.8rem)] leading-[1.05]">
          {who} left {tool.name} for Zuddl. <span className="it text-lilac">Here's what changed.</span>
        </h3>
        <span className="btn mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[14px] font-bold">Book a demo <Arrow className="h-4 w-4" /></span>
      </div>
      <div className="px-5 pt-8 sm:px-8">
        <dl className="mx-auto max-w-3xl divide-y divide-line">
          {proof.map((p) => (
            <div key={p.who + p.label} className="flex items-baseline gap-4 py-3">
              <dt className="kin w-24 shrink-0 text-[28px] text-violet sm:w-28">{p.value}</dt>
              <dd className="text-[15px] leading-snug text-slate">{p.label} <span className="font-semibold text-gray">· {p.who}</span></dd>
            </div>
          ))}
        </dl>
      </div>
      {lead.quote && (
        <blockquote className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
          <p className="it text-[clamp(1.2rem,2.6vw,1.6rem)] leading-snug text-night">“{lead.quote.long}”</p>
          <footer className="mt-4 text-[14px] text-gray"><b className="text-night">{lead.quote.name}</b> · {lead.quote.role}</footer>
        </blockquote>
      )}
      {feats.length > 0 && (
        <div className="mx-auto max-w-3xl px-5 pb-10 sm:px-8">
          <p className="text-[14px] font-semibold text-gray">What they used most after the move</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {feats.map((f) => <li key={f} className="flex items-center gap-2 text-[15px] text-night"><span className="h-1.5 w-1.5 rounded-full bg-iris" />{f}</li>)}
          </ul>
        </div>
      )}
      <div className="border-t border-line bg-mist px-5 py-5 text-[13px] text-gray sm:px-8">
        Every number and quote above is from {st.map((s) => s.customer).join(" and ")}'s story on zuddl.com. Pulled by the script, not typed.
      </div>
    </div>
  );
}

export function Pages() {
  const [i, setI] = useState(0);
  const [view, setView] = useState("page");
  const t = MISSING[i];
  return (
    <section id="pages" className="bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <H2 kicker="The pages">Pick a tool. The script already wrote its page.</H2>
        <Reveal className="mt-5 max-w-2xl text-[17px] leading-relaxed text-slate">
          Nine pages, one for each tool without one. Each is built only from your own stories, so there is nothing to fact-check and nothing about a rival you'd need legal to read.
        </Reveal>
        <Reveal delay={0.1} className="mt-10 grid gap-6 lg:grid-cols-[220px_1fr] [&>*]:min-w-0">
          <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible" role="tablist" aria-label="Tool customers left">
            {MISSING.map((m, n) => (
              <button key={m.name} role="tab" aria-selected={i === n} onClick={() => setI(n)}
                className={`shrink-0 rounded-xl px-4 py-3 text-left text-[15px] font-semibold transition ${i === n ? "bg-plum text-white" : "bg-white text-night hover:bg-lilac/40"}`}>
                {m.name}<span className={`ml-2 text-[12px] font-medium ${i === n ? "text-lilac" : "text-gray"}`}>{m.stories.length > 1 ? `${m.stories.length} stories` : "1 story"}</span>
              </button>
            ))}
          </div>
          <div className="frame overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-line bg-cloud px-4 py-2.5">
              <span className="mono truncate text-[12px] text-gray">zuddl.com/switch/{t.name.toLowerCase().replace(/\s+/g, "-")}</span>
              <div className="flex shrink-0 rounded-lg bg-white p-0.5 text-[12px] font-semibold">
                {["page", "data"].map((v) => <button key={v} onClick={() => setView(v)} className={`rounded-md px-3 py-1 ${view === v ? "bg-violet text-white" : "text-slate"}`}>{v === "page" ? "Page" : "Data"}</button>)}
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={t.name + view} initial={{ opacity: 0, y: 12, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: easeOut }}>
                {view === "page" ? <SwitchPage tool={t} /> : (
                  <pre className="mono max-h-[560px] overflow-auto bg-night p-5 text-[12px] leading-relaxed text-lilac">{JSON.stringify({ name: t.name, hasCompare: t.hasCompare, stories: t.stories.map(({ customer, url, stats, quote, features }) => ({ customer, url, stats, quote, features })) }, null, 2)}</pre>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const CODE = `def story(url):
    t = get(url)
    stats  = re.findall(r'scs-stat-box...h3-36px-j">(.*?)<...b2-18px">(.*?)<', t)
    quote  = re.search(r'customers-grid-quote">...', t)
    return {"migrated": field(t, "Migrated from"),
            "stats": stats, "quote": quote, "features": winning(t)}

for s in stories:                 # every /customer-stories/ URL in the sitemap
    for tool in s["migrated"]:
        by_tool[tool].append(s)   # one switch page per tool`;

export function Engine() {
  const steps = [
    ["Read", "Open the sitemap, find every customer story and every compare page."],
    ["Pull", "From each story take the tool they left, the three stats, the quote and the features they liked."],
    ["Group", "One bucket per tool. A tool with no compare page becomes a page to write."],
    ["Draft", "Send each bucket to Webflow as a draft item in a “Switch” collection, using the same story template."],
    ["Review", "A marketer reads it and hits publish. No one retypes numbers."],
    ["Repeat", "Run it every week. When a new story names a new tool, a new draft just appears."],
  ];
  return (
    <section id="engine" className="bg-night py-24 text-white sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <H2 kicker="How it runs" light>About 60 lines of Python. Runs in about ten seconds.</H2>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
          <ol className="space-y-6">
            {steps.map(([h, d], n) => (
              <Reveal key={h} delay={n * 0.05}>
                <li className="flex gap-4">
                  <span className="kin w-8 shrink-0 text-[22px] text-iris">{n + 1}</span>
                  <div><p className="text-[18px] font-bold">{h}</p><p className="mt-1 text-[15px] leading-relaxed text-lilac/90">{d}</p></div>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={0.1}>
            <pre className="mono overflow-x-auto rounded-2xl border border-white/10 bg-[#120330] p-5 text-[12px] leading-relaxed text-lilac sm:text-[13px]">{CODE}</pre>
            <a href="https://github.com/dhruvpaleja/zuddl-switch-pages/blob/main/tools/switch_pages.py" className="mt-5 inline-flex items-center gap-2 text-[15px] font-bold text-lilac underline-offset-4 hover:underline">
              Read the whole script <Arrow className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function More() {
  const items = [
    ["For sales", "Same data, other way round: an AE types a prospect's current tool and gets the closest customer story, with the quote, in Slack."],
    ["For competitive tracking", "Watch the pricing and release pages of Cvent, Goldcast, Swoogo and Splash every day, and flag any change against your four compare pages."],
    ["For SEO", "Each switch page links to its stories and the stories link back, so every new case study makes the switch pages stronger."],
  ];
  return (
    <section id="more" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <H2 kicker="What's next">The same idea, pointed at your other bottlenecks.</H2>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {items.map(([h, d], n) => (
          <Reveal key={h} delay={n * 0.06}>
            <p className="it text-[26px] text-violet">{h}</p>
            <p className="mt-3 text-[16px] leading-relaxed text-slate">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section id="about" className="relative overflow-hidden bg-plum text-white">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-iris/50 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="brico text-[15px] font-semibold text-lilac">About me</p>
          <h2 className="kin mt-3 max-w-4xl text-[clamp(2rem,5.4vw,4.4rem)] leading-[1.02]">I'm Dhruv. I like finding the slow step and <span className="it text-lilac">deleting it.</span></h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 max-w-2xl space-y-4 text-[17px] leading-relaxed text-lilac">
          <p>I'm 20, in Mumbai. I've built for the web for 5 years and done SEO for 4. At Soul Yatri I built the Jyotish app, now used by 5,000 astrologers.</p>
          <p>This page, the script and the nine drafts took one sitting. That's the speed I'd want your experiments to run at.</p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
          <a href="mailto:chindhru@gmail.com" className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-[15px] font-bold text-violet">chindhru@gmail.com <Arrow className="h-4 w-4" /></a>
          <a href="https://www.ycombinator.com/companies/zuddl/jobs/6vmrpuM-lead-growth-engineering" className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-[15px] font-bold">The role</a>
        </Reveal>
        <p className="mt-16 text-[12px] text-lilac/70">Sample by Dhruv Paleja, not made by or for Zuddl. All stats, quotes and names come from customer stories on zuddl.com (read 8 Dec 2026). Logos belong to their owners.</p>
      </div>
    </section>
  );
}
