/**
 * Site-wide identity, used by astro.config.mjs and by pages at build time.
 *
 * SITE is the origin Vercel actually serves. takkatho.dev redirects to
 * www.takkatho.dev (Vercel's recommended setup, with www as the primary
 * domain), so canonical tags, sitemap URLs and Open Graph URLs must all use
 * www. Before this, every one of them pointed at an address that redirected.
 * If the primary domain ever changes in Vercel, change it here only.
 */
export const SITE = "https://www.takkatho.dev";

export const SITE_NAME = "Takkatho";
export const SITE_NAME_MY = "တက္ကသိုလ်";

export const DEFAULT_DESCRIPTION =
  "မြန်မာဘာသာဖြင့် အခမဲ့ Programming သင်ခန်းစာများ။ HTML, CSS, JavaScript, TypeScript, Python, SQL, Docker, Linux နှင့် Software Architecture ကို နက်နက်ရှိုင်းရှိုင်း လေ့လာပါ။";

/** 1200x630, the size Facebook and X expect for a large preview card. */
export const OG_IMAGE = {
  path: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Takkatho, a free programming learning platform in Burmese",
};

export const SOCIAL = {
  facebook: "https://www.facebook.com/profile.php?id=61579983700365",
  youtube: "https://www.youtube.com/@takkatho",
  github: "https://github.com/WaiyanPhyoaung/takkatho",
};

/**
 * Course request form (/request-course). Requests go to a Google Form, which
 * keeps them in its linked Google Sheet. The page posts the same fields the
 * Google Form's own page does, so both values below come from the form's
 * public /viewform page:
 *   id      the part of the URL between /forms/d/e/ and /viewform
 *   fields  each question's input name, "entry.<number>"
 * scripts/check-build.mjs fails the build if these are missing or malformed.
 */
export const COURSE_REQUEST_FORM = {
  id: "1FAIpQLSdTkOhpDPXuGe1ZYUnoLStfLwC9KBebIzpxzr5OyvrBcxR_bw",
  fields: {
    name: "entry.2005620554", // "Name"
    email: "entry.981730731", // "Email"
    course: "entry.312348775", // "Course"
    description: "entry.839337160", // "Comments"
  },
};

/**
 * Production n8n webhook for /programming-with-ai sign-ups (workflow in
 * n8n/programming-with-ai-signups.json). Public by design: the browser posts
 * to it, so it is visible in the page anyway. PUBLIC_CLASS_FORM_WEBHOOK, when
 * set at build time, overrides it.
 */
export const CLASS_FORM_WEBHOOK = "https://workflows.takkatho.dev/webhook/programming-with-ai-signup";

/**
 * Shows the "Programming with AI" promo banner on the homepage. Set to false to
 * hide it; /programming-with-ai and its signup form stay available either way.
 */
export const SHOW_PROGRAMMING_WITH_AI_HOMEPAGE_BANNER = false;
