/* ============================================================
   NEWS / BLOG POSTS
   ------------------------------------------------------------
   Newest posts first (the site sorts by date anyway).
   To add a post, copy a block to the top and edit it.

   id      — short unique slug, used in the URL (post.html?id=...)
   date    — "YYYY-MM-DD"
   tag     — short label chip: "Season", "Applications",
             "Community", "Music", "Press", etc.
   body    — HTML string; use <p>...</p> for paragraphs.
   ============================================================ */

const NEWS_POSTS = [
  {
    id: "june-2026-music",
    date: "2026-06-20",
    tag: "Music",
    title: "June at the market: live music lineup & what's in season",
    excerpt:
      "Strawberries have landed, the flower stalls are overflowing, and here's who's playing on the parkway every Saturday morning this month.",
    body: `
      <p>June is when the market really hits its stride. Strawberries arrived last week, greens are at their peak, and the first garlic scapes are showing up at the produce stalls.</p>
      <p>Every Saturday this month we'll have live acoustic music on the parkway from 9am to noon. Come for the produce, stay for a coffee and a song under the trees.</p>
      <p>As always, we're on Bidwell Parkway at Elmwood Avenue, Saturdays 8am–1pm.</p>`,
  },
  {
    id: "season-2026-opening",
    date: "2026-04-15",
    tag: "Season",
    title: "The 2026 season opens Saturday, May 9",
    excerpt:
      "Mark your calendars — the market returns to Bidwell Parkway for its 26th season on Saturday, May 9, running every Saturday 8am–1pm through November 28.",
    body: `
      <p>We're thrilled to announce that the Elmwood Village Farmers Market returns for its 26th season on <strong>Saturday, May 9, 2026</strong>. As always, you'll find us on Bidwell Parkway at Elmwood Avenue, every Saturday from 8am to 1pm, through November 28.</p>
      <p>Expect roughly 38 producer-only vendors this year — every one of them grows or makes what they sell. Spring opens with bedding plants, greens, eggs, bread, cheese, maple, and honey, with the full produce parade arriving as the season warms up.</p>
      <p>Double Up Food Bucks returns again this year: SNAP/EBT purchases are matched dollar-for-dollar on fresh fruits and vegetables. Stop by the market info tent to learn more.</p>`,
  },
  {
    id: "2026-applications-closed",
    date: "2026-03-02",
    tag: "Applications",
    title: "2026 vendor applications are closed — thank you!",
    excerpt:
      "We received a record number of applications this year. 2027 applications will open in early 2027.",
    body: `
      <p>Vendor applications for the 2026 season are now closed, and we're grateful for a record number of submissions from growers and makers across Western New York.</p>
      <p>All applicants will hear from us by early April. If you missed the window, 2027 applications will open in early 2027 — follow us on Instagram or watch this page for the announcement.</p>`,
  },
  {
    id: "2026-applications-open",
    date: "2026-01-12",
    tag: "Applications",
    title: "2026 vendor & community organization applications are open",
    excerpt:
      "Growers and makers: applications for the 2026 season are open now. Community organizations can also apply to table at the market.",
    body: `
      <p>Applications for the 2026 season are officially open. We welcome producer-only vendors of every kind — farms, bakers, creameries, beverage makers, and specialty food producers. Remember: every vendor at our market grows or makes what they sell.</p>
      <p>Local community organizations are also invited to apply for a table at the market to connect with neighbors. See the Vendor Applications page for both forms.</p>`,
  },
  {
    id: "final-market-2025",
    date: "2025-11-24",
    tag: "Season",
    title: "Final market of 2025 is Saturday, November 29",
    excerpt:
      "One last Saturday on the parkway — stock up on storage crops, preserves, and holiday baking before we close out the season.",
    body: `
      <p>This Saturday, November 29, is the final market of the 2025 season. Come stock up on winter squash, storage roots, preserves, cheese, and everything you need for holiday baking.</p>
      <p>Thank you, Buffalo, for another wonderful year on Bidwell Parkway. We'll see you back on the parkway in May.</p>`,
  },
  {
    id: "press-best-markets-2025",
    date: "2025-07-18",
    tag: "Press",
    title: "We made another \"best farmers markets in WNY\" list",
    excerpt:
      "Local press once again named the Elmwood Village Farmers Market among the best in Western New York — we think it's the producer-only difference.",
    body: `
      <p>We're honored to be featured once again in a local roundup of the best farmers markets in Western New York.</p>
      <p>We think the difference is simple: every single vendor here grows or makes what they sell. When you talk to the person behind the table, you're talking to the farmer, the baker, or the cheesemaker themselves.</p>`,
  },
  {
    id: "season-2025-opening",
    date: "2025-05-01",
    tag: "Season",
    title: "Opening day 2025: Saturday, May 10",
    excerpt:
      "The market returns for its 25th season — a quarter century on Bidwell Parkway — running Saturdays 8am–1pm through November 29.",
    body: `
      <p>The Elmwood Village Farmers Market opens for its 25th season on Saturday, May 10, 2025 — a full quarter century of Saturdays on Bidwell Parkway.</p>
      <p>We run every Saturday, 8am–1pm, rain or shine, through November 29. See you there.</p>`,
  },
  {
    id: "volunteer-2024",
    date: "2024-06-08",
    tag: "Community",
    title: "Volunteer with us this season",
    excerpt:
      "Love the market? Help us run it. We're looking for Saturday-morning volunteers for the info tent and Double Up Food Bucks program.",
    body: `
      <p>The market runs on a small crew of dedicated volunteers, and we'd love your help. Shifts are Saturday mornings at the info tent — greeting shoppers, answering questions, and helping administer the Double Up Food Bucks program.</p>
      <p>Interested? Email us at market@elmwoodvillage.org.</p>`,
  },
  {
    id: "double-up-2023",
    date: "2023-05-20",
    tag: "Community",
    title: "Double Up Food Bucks returns to the market",
    excerpt:
      "SNAP/EBT shoppers: your dollars go twice as far on fresh fruits and vegetables, matched dollar-for-dollar at the info tent.",
    body: `
      <p>We're proud to participate in Double Up Food Bucks NY again this season. Shoppers using SNAP/EBT get a dollar-for-dollar match on fresh fruits and vegetables — spend $20, take home $40 of fresh food.</p>
      <p>Visit the market info tent any Saturday to swipe your EBT card and pick up tokens. Learn more at <a href="https://www.doubleupnys.com" target="_blank" rel="noopener">doubleupnys.com</a>.</p>`,
  },
];
