import raw from "./switch.json";

// switch.json is the real output of tools/switch_pages.py, run on 8 Dec 2026 against zuddl.com.
export const SCAN = raw;
const CUSTOMER = {
  "cloudsmith-webinars": "Cloudsmith", "running-cybersec-webinars-sprinto-style": "Sprinto",
  "streetbees-get-their-webinars-buzzing": "Streetbees", "zylo-conference-pipeline": "Zylo",
  "how-about-storyblok-scales-up-attendee-engagement": "Storyblok", "how-qs-reimagined-global-educational-events-with-zuddl": "QS",
  "iaem-keeps-members-engaged": "IAEM", "how-creatoriq-cut-check-in-time-by-35-and-boosted-attendance-by-12": "CreatorIQ",
  "vwo-hosts-4-webinars-monthly-36-attendees-return-for-more": "VWO",
};
export const TOOLS = raw.tools.map((t) => ({
  ...t,
  stories: t.stories.map((s) => ({
    ...s,
    customer: CUSTOMER[s.slug] || s.slug,
    stats: s.stats.filter((x) => x.value.trim()),
  })),
}));
export const MISSING = TOOLS.filter((t) => !t.hasCompare);
export const NAMES = TOOLS.map((t) => t.name);
export const LOGOS = ["big-commerce", "plaid", "iterable", "bloomreach", "user-testing", "fullscript", "ruckus-networks", "profound", "quantum-metric", "riskified"];
