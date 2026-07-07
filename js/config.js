/* ============================================================
   ELMWOOD VILLAGE FARMERS MARKET — SITE CONFIG
   ------------------------------------------------------------
   This file is the ONE place to update season dates, hours,
   contact info, and application status. Every page reads from
   here — the hero, header chip, about page, contact page,
   footer, and application banner all update automatically.

   ✏️  To start a new season: change seasonYear, seasonStart,
       and seasonEnd. That's it.
   ============================================================ */

const SITE_CONFIG = {
  // ---- The current season ----
  seasonYear: 2026,
  seasonStart: "May 9",        // first market Saturday
  seasonEnd: "November 28",    // last market Saturday
  marketDay: "Saturdays",
  hours: "8am–1pm",

  // ---- Location ----
  location: {
    short: "Bidwell Pkwy at Elmwood Ave",
    long: "Bidwell Parkway at Elmwood Avenue, Buffalo, NY 14222",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Bidwell+Parkway+%26+Elmwood+Ave,+Buffalo,+NY+14222&output=embed",
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=Bidwell+Parkway+%26+Elmwood+Ave,+Buffalo,+NY+14222",
  },

  // ---- Contact & social ----
  email: "market@elmwoodvillage.org",
  social: {
    facebook: "https://www.facebook.com/ElmwoodBidwellFarmersMarket",
    instagram: "https://www.instagram.com/evfarmersmarket",
    instagramHandle: "@evfarmersmarket",
  },

  // ---- Market facts ----
  vendorCount: 38,

  // ---- Vendor applications ----
  // Flip `open` to true when applications open, update the year,
  // and set formUrl to the live application form or PDF.
  applications: {
    open: false,
    year: 2026,
    closedHeadline: "2026 vendor applications are closed.",
    closedDetail:
      "2027 applications open in early 2027 — follow us on Instagram or check back here for the announcement.",
    openHeadline: "2026 vendor applications are open!",
    openDetail:
      "We review applications on a rolling basis. Producer-only vendors of all kinds are encouraged to apply.",
    formUrl: "#",            // ← link to the vendor application form / PDF
    communityFormUrl: "#",   // ← link to the community organization form
  },
};

/* Derived strings — used across the site, no need to edit. */
const SEASON_RANGE = `${SITE_CONFIG.seasonStart} – ${SITE_CONFIG.seasonEnd}, ${SITE_CONFIG.seasonYear}`;
const WHEN_LINE = `${SITE_CONFIG.marketDay} ${SITE_CONFIG.hours}`;
