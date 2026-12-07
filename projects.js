// ─────────────────────────────────────────────────────────────
//  Portfolio content. Edit this file to change what's on the site.
//
//  Every item points at a Google Drive file ID (the long string in
//  drive.google.com/file/d/<ID>/view). The file must be shared as
//  "Anyone with the link → Viewer" for it to show on the site.
//
//  type:  "video" plays inside the page, "image" opens full-size.
//  shape: "vertical" (9:16), "wide" (16:9), or "auto" for images.
// ─────────────────────────────────────────────────────────────

window.SITE = {
  name: "Jameel Jezrel Francisco",
  role: "Video Editor",
  tagline: "Short-form, UGC and long-form edits that hold attention from the first frame.",
  about:
    "I cut scroll-stopping videos for brands and creators: YouTube Shorts, UGC ads, AI-assisted UGC, ranking compilations and long-form content, plus the graphics that go with them. Fast turnarounds, clean pacing, captions that land.",
  contactEmail: "francisco.jameel@gmail.com", // leave empty to hide
  contactPhone: "+63 961 697 2966", // leave empty to hide
  contactLinks: [
    // { label: "Instagram", url: "https://instagram.com/yourhandle" },
  ],
  featuredId: "1a2jRuHpvCgXrmGmwTuuuXFTXueYrwRcf", // shown in the hero
};

window.CATEGORIES = [
  {
    id: "shorts",
    title: "YouTube Shorts",
    blurb: "Fast-paced vertical edits built for retention.",
    shape: "vertical",
    items: [
      { id: "1JmwWAyfNYRZpPlrSLKydWe8lHcoxwnJu", title: "Short 01", type: "video" },
      { id: "1Wle2v75WSvQEWruGN8yyFHFZ7Ej22sER", title: "Short 02", type: "video" },
      { id: "1QHsXdS9V7JxOyjly7A3PgAA37Y0Yz2YV", title: "Short 03", type: "video" },
      { id: "1k3dzlSAtePMC5f6wpQBtsspLYeXJjsN-", title: "Short 04", type: "video" },
    ],
  },
  {
    id: "ugc",
    title: "UGC Ads",
    blurb: "Creator-style ads cut for paid social.",
    shape: "vertical",
    items: [
      { id: "1AT7CKyQ5tMKnm_mlNnb9NNGSoJGCekfh", title: "UGC 01", type: "video" },
      { id: "1RHiuy5CFo_faQZnCYgernpcSfBMY6H0Q", title: "UGC 02", type: "video" },
      { id: "1McRrr3c7nk-oJZpYgHKEKh7jAsGJk5_W", title: "UGC 03", type: "video" },
      { id: "1AR5EW_NYcpNdWUSCqGtBx2YG6Uf6fE9V", title: "UGC 04", type: "video" },
      { id: "1bvnkFRppwLKhtZy0aa3VzDr1h-KbTd9b", title: "UGC 05", type: "video" },
      { id: "1SqFPFj4lbmHpi5TzWdNIIvNVHg7172w5", title: "UGC 06", type: "video" },
      { id: "12lk-ONZ7nBRGxeJofIX4fj8jMeB0iy6f", title: "UGC 07", type: "video" },
    ],
  },
  {
    id: "ai-ugc",
    title: "AI UGC",
    blurb: "AI-generated creators, edited to feel real.",
    shape: "vertical",
    items: [
      { id: "1iXIDZMiLilu9GEIqVc49IiPjut-2UiwG", title: "AI UGC 01", type: "video" },
      { id: "119D0cCSJvm159pPQdOdoNZbqbj-4XSDe", title: "AI UGC 02", type: "video" },
      { id: "1quKoMGjrzwuecekYr91gigV_7SkVpcA-", title: "AI UGC 03", type: "video" },
      { id: "1fUmnk-G4MNDNY7GbyS6RdIP91Ydcom5Y", title: "AI UGC 04", type: "video" },
    ],
  },
  {
    id: "ranking",
    title: "Ranking Videos",
    blurb: "Viral compilation edits with punchy sound design.",
    shape: "vertical",
    items: [
      { id: "1eKpGmo5IKB6RINPWh2029Y7jtPTQeRIt", title: "Best Swimming Pool Slide Moments", type: "video" },
      { id: "1IiB5HuqsJZwXjMotJ3_Jlr6XEp_52MtR", title: "Perfect Fits That Broke Physics", type: "video" },
      { id: "1LDNqIXohyVSkoh0XaoNRe8MuBGIN5mtH", title: "Wipeouts That Got Personal", type: "video" },
      { id: "1LHV2Xv0-zY9496jo9sTIsBBP8NfwkGDs", title: "Swings Were Not Made for These People", type: "video" },
      { id: "1s628u_nw1QlopZWvJTBUZI1K6Qve-Lm5", title: "These Monkeys Are Not Okay", type: "video" },
      { id: "1yuIfMYS0XIvMxmRtjReQMEu3WuOx34qG", title: "Real-Life Water Physics", type: "video" },
      { id: "1sM98eHEuS4tJ3T6QikS-cPLGKXihFOOL", title: "Robots Are Not Taking Over Anytime Soon", type: "video" },
    ],
  },
  {
    id: "long-form",
    title: "Long Form",
    blurb: "Full-length horizontal edits.",
    shape: "wide",
    items: [
      { id: "1a2jRuHpvCgXrmGmwTuuuXFTXueYrwRcf", title: "Long Form 01", type: "video" },
    ],
  },
  {
    id: "graphics",
    title: "Graphic Design",
    blurb: "Thumbnails, posters and social graphics.",
    shape: "auto",
    items: [
      { id: "1SyETsEAT-g0FQbnPmyONNQotZXh180dh", title: "Graphic 01", type: "image" },
      { id: "1_z_92UCcrM_-rC4pa3XRq7g9EZDWj9Vk", title: "Graphic 02", type: "image" },
      { id: "1AXFltY4QotFs-3Y6VId6y_W0WzboR27V", title: "Graphic 03", type: "image" },
      { id: "1HhK9JBbmSGiZ1iTdPgbgfoiV2zaJK11Y", title: "Graphic 04", type: "image" },
      { id: "1pXQ71urCnybOGJHSgAogLA_7s5LRcwkC", title: "Graphic 05", type: "image" },
      { id: "18RlwNmtHbTif9xSGWPU-zzBo_Z0FakbF", title: "Graphic 06", type: "image" },
    ],
  },
];
