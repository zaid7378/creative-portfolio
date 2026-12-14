// Edit this file to update the site's content.

export const studio = {
  name: "Humaira's Studio",
  firstName: "Humaira",
  role: "Graphic Designer",
  tagline: "Social media, branding & print design",
  location: "Working worldwide",
  availability: "Open to new projects & good briefs",
  email: "hello@humairasstudio.com",
  year: 2026,
  // Little stickers around the name in the hero
  notes: ["Makes things", "Sweats the details"],
  // Big statement under the name ("*" marks a word that gets a spinning star after it)
  statement: "I design brands people can't stop* looking at.",
  bio: "I'm a graphic designer who gets a little too excited about turning big ideas into simple, joyful visuals. ✨ I care about the small details, the colours everyone forgets, and making work that genuinely makes someone's brand easier to love. 🎨",
  contactBlurb: "Got a project, a brand that needs a glow-up, or just want to say hi? Send it over. I read every message.",
  contactNote: "Open to freelance projects, collaborations, and long-term clients who love bold ideas.",
  socials: [
    { label: "Instagram", href: "https://instagram.com/", short: "IG" },
    { label: "Behance", href: "https://behance.net/", short: "Bē" },
    { label: "Dribbble", href: "https://dribbble.com/", short: "Dr" },
  ],
};

// Work experience (shown in the "Experience" section)
export const experience = {
  company: "DEP LLC",
  country: "USA",
  role: "Graphic Designer",
  since: 2023,
  years: 3,
  intro:
    "For the past 3 years I've been the graphic designer at DEP LLC, a US-based company — turning ideas into scroll-stopping visuals for their brand and their clients.",
  // What the job involves (shown as chips)
  work: ["Social Media Creatives", "Marketing Campaigns", "Brand Visuals", "Print & Ads"],
  // Timeline notes, one per year
  timeline: [
    { year: "2023", title: "Joined the team", text: "Started at DEP LLC as their graphic designer." },
    { year: "2024", title: "Found my groove", text: "Designing campaigns and social content every week." },
    { year: "2025", title: "Levelling up", text: "More brands, bigger projects, bolder ideas." },
    { year: "Now", title: "Still creating", text: "Still at DEP LLC, still sweating the details." },
  ],
};

// Each skill shows two emojis that swap back and forth
export const skills = [
  { label: "Brand Identity", emojis: ["✨", "🎨"], color: "var(--color-yellow)", light: false },
  { label: "Packaging", emojis: ["🎨", "📦"], color: "var(--color-green)", light: true },
  { label: "Illustration", emojis: ["📦", "🖍️"], color: "var(--color-magenta)", light: true },
  { label: "Social Media", emojis: ["🖍️", "💡"], color: "var(--color-blue)", light: true },
];

// Card colours for the stacked project cards (cycled)
export const cardThemes = [
  { bg: "var(--color-blue)", light: true },
  { bg: "var(--color-ink)", light: true },
  { bg: "var(--color-yellow)", light: false },
  { bg: "var(--color-magenta)", light: false },
  { bg: "var(--color-green)", light: true },
  { bg: "var(--color-orange)", light: false },
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  type: string;
  tags: [string, string];
  image: string; // file in /public/work (1080×1350 posters)
  summary: string;
  brief: string;
  design: string;
  details: string;
  deliverables: string[];
};

export const projects: Project[] = [
  {
    slug: "dji-mic-3",
    title: "DJI Mic 3",
    client: "Skiteck Global",
    type: "Social Media Post",
    tags: ["Product Launch", "Tech Retail"],
    image: "/work/dji-mic-3.png",
    summary: "A clean product spotlight that turns a long feature list into an easy, scannable post.",
    brief: "Introduce the DJI Mic 3 to Skiteck's audience and show off its key features without overwhelming the post.",
    design: "A bold orange headline anchors the layout, with the product floating out of its charging case as the hero shot.",
    details: "Feature tiles with soft rounded cards and supporting photos keep everything readable, with contact details in a tidy footer.",
    deliverables: ["Instagram post (4:5)", "Feature tile layout", "Product cut-out composition", "Branded contact footer"],
  },
  {
    slug: "jbl-boombox-4",
    title: "JBL Boombox 4",
    client: "Skiteck Global",
    type: "Social Media Post",
    tags: ["Product Promo", "Audio"],
    image: "/work/jbl-boombox-4.png",
    summary: "Big, loud and orange — a speaker promo with the same energy as the product.",
    brief: "Promote the JBL Boombox 4 as an authorised dealer while staying true to JBL's signature orange.",
    design: "The speaker breaks out of a solid orange panel, giving the post depth and making the product feel huge.",
    details: "A punchy \"34 hours\" stat, an IP68 lifestyle photo and dealer badges build trust at a glance.",
    deliverables: ["Instagram post (4:5)", "Product hero composition", "Stat & badge callouts", "Branded contact footer"],
  },
  {
    slug: "aurora-hair-salon",
    title: "Aurora Hair Salon",
    client: "Aurora Hair Salon",
    type: "Social Media Post",
    tags: ["Beauty", "Typography"],
    image: "/work/aurora-hair-salon.png",
    summary: "Warm, elegant typography for a salon post that feels as soft as the hair it sells.",
    brief: "Create an appointment-driving post for a hair salon that feels premium and welcoming.",
    design: "Oversized \"FLAWLESS\" type in deep brown pairs with a light, airy script line in gold.",
    details: "A peach-to-honey gradient blends into the model's hair, tying the colour palette to the service itself.",
    deliverables: ["Instagram post (4:5)", "Typographic headline lock-up", "Colour palette", "Call-to-action layout"],
  },
  {
    slug: "kikumori-realty",
    title: "Kikumori Realty",
    client: "Kikumori Realty",
    type: "Social Media Post",
    tags: ["Real Estate", "Storytelling"],
    image: "/work/kikumori-realty.png",
    summary: "A \"recent sale\" story post that celebrates the win and the people behind it.",
    brief: "Share a successful property sale in a way that feels personal and builds trust with future clients.",
    design: "Navy and sand tones give a premium real-estate feel, with the house framed like a keepsake photo.",
    details: "Playful hand-drawn doodles and a smiling cut-out of the agent and client add warmth to a numbers-led message.",
    deliverables: ["Instagram post (4:5)", "Photo framing & cut-outs", "Stat callout card", "Contact bar"],
  },
  {
    slug: "pawfect",
    title: "Pawfect",
    client: "Pawfect Pet Care",
    type: "Social Media Post",
    tags: ["Pet Care", "Playful"],
    image: "/work/pawfect.png",
    summary: "A happy, friendly post for a dog daycare — impossible to scroll past.",
    brief: "Promote a dog daycare as a safe, loving \"second home\" and get pet owners to get in touch.",
    design: "Soft blue and orange headline type sits behind a big, smiling golden retriever for a layered look.",
    details: "3D paw icons, oversized background lettering and a pill-shaped contact button keep it playful and clear.",
    deliverables: ["Instagram post (4:5)", "Layered headline treatment", "3D icon accents", "Contact button design"],
  },
  {
    slug: "cudy-lt400",
    title: "Cudy LT400 Outdoor",
    client: "SKI Securities",
    type: "Social Media Post",
    tags: ["Product Promo", "Networking"],
    image: "/work/cudy-lt400.png",
    summary: "A crisp, blue product post that makes router specs feel simple.",
    brief: "Showcase the Cudy LT400 outdoor 4G router for SKI Securities with its most important specs up front.",
    design: "A bold blue colour-block layout matches the Cudy brand and frames the tall router perfectly.",
    details: "Spec cards with icons, a detail photo strip and a full-width contact bar make it informative but tidy.",
    deliverables: ["Instagram post (4:5)", "Spec card system", "Product detail strip", "Branded contact bar"],
  },
];

// Brands featured in the "trusted by" strip
export const clients = ["Skiteck Global", "SKI Securities"];

// ---------------------------------------------------------------------------
// Work gallery (/work page). Add a design: drop the image in /public/gallery
// and add a line below. Posters are 1080×1350; brand boards are 1400×1000.
// ---------------------------------------------------------------------------
export type GalleryItem = {
  src: string;
  title: string;
  client: string;
  kind: "Social Media" | "Branding";
  w: number;
  h: number;
};

const post = (src: string, title: string, client: string): GalleryItem => ({
  src,
  title,
  client,
  kind: "Social Media",
  w: 1080,
  h: 1350,
});
const board = (src: string, title: string, client: string): GalleryItem => ({
  src,
  title,
  client,
  kind: "Branding",
  w: 1400,
  h: 1000,
});

export const gallery: GalleryItem[] = [
  // Skiteck Global
  post("/work/dji-mic-3.png", "DJI Mic 3", "Skiteck Global"),
  post("/work/jbl-boombox-4.png", "JBL Boombox 4", "Skiteck Global"),
  post("/gallery/skiteck-jbl-go-3.png", "JBL Go 3", "Skiteck Global"),
  // SKI Securities
  post("/work/cudy-lt400.png", "Cudy LT400 Outdoor Router", "SKI Securities"),
  // Kikumori Realty
  post("/work/kikumori-realty.png", "A Recent Sale Worth Sharing", "Kikumori Realty"),
  post("/gallery/kikumori-coldest-days.png", "A Beautiful Home, Even on the Coldest Days", "Kikumori Realty"),
  post("/gallery/kikumori-close-a-chapter.png", "Ready to Close One Chapter?", "Kikumori Realty"),
  post("/gallery/kikumori-next-chapter.png", "Your Next Chapter Starts at Home", "Kikumori Realty"),
  post("/gallery/kikumori-thinking-about-selling.png", "Thinking About Selling?", "Kikumori Realty"),
  post("/gallery/kikumori-novi-listing.png", "Your New Home Awaits in Novi, MI", "Kikumori Realty"),
  post("/gallery/kikumori-perfect-property.png", "Find Your Perfect Property", "Kikumori Realty"),
  post("/gallery/kikumori-dream-property.png", "Your Dream Property Awaits", "Kikumori Realty"),
  post("/gallery/kikumori-happy-homeowner.png", "Another Happy Homeowner", "Kikumori Realty"),
  post("/gallery/kikumori-michigan.png", "Looking to Buy a Home in Michigan?", "Kikumori Realty"),
  // Pawfect
  post("/work/pawfect.png", "Your Dog's New Favorite Second Home", "Pawfect"),
  post("/gallery/pawfect-better-than-a-walk.png", "Better Than a Bored Walk", "Pawfect"),
  post("/gallery/pawfect-secure-haven.png", "A Secure Haven for Your Furry Friend", "Pawfect"),
  post("/gallery/pawfect-say-goodbye.png", "Say Goodbye to Lonely Days", "Pawfect"),
  // Aurora Hair Salon
  post("/work/aurora-hair-salon.png", "Flawless Hair Every Day", "Aurora Hair Salon"),
  post("/gallery/aurora-hair-care-week.png", "Hair Care Week", "Aurora Hair Salon"),
  post("/gallery/aurora-dream-straight-hair.png", "Dream Straight Hair", "Aurora Hair Salon"),
  post("/gallery/aurora-three-tips.png", "3 Tips for Perfect Straight Hair", "Aurora Hair Salon"),
  post("/gallery/aurora-best-look.png", "Your Best Look Starts Here", "Aurora Hair Salon"),
  post("/gallery/aurora-every-hair-unique.png", "Every Hair Is Unique", "Aurora Hair Salon"),
  // Dr. Biglari Cardiology
  post("/gallery/biglari-stress-and-heart.png", "How Stress Affects Your Heart", "Dr. Biglari Cardiology"),
  post("/gallery/biglari-cardio-checkup.png", "Cardiological Check-Up", "Dr. Biglari Cardiology"),
  post("/gallery/biglari-four-signs.png", "4 Signs of an Overloaded Heart", "Dr. Biglari Cardiology"),
  post("/gallery/biglari-red-september.png", "Red September", "Dr. Biglari Cardiology"),
  // Dr. Sara Aliane Ophthalmology
  post("/gallery/aliane-stylish-glasses.png", "Stylish and Functional Glasses", "Dr. Sara Aliane"),
  post("/gallery/aliane-kids-vision.png", "Caring for Your Vision Early", "Dr. Sara Aliane"),
  post("/gallery/aliane-best-experience.png", "The Best Experience", "Dr. Sara Aliane"),
  post("/gallery/aliane-eye-habits.png", "Essential Habits for Eye Health", "Dr. Sara Aliane"),
  post("/gallery/aliane-ophthalmology.png", "Is Everything Blurry?", "Dr. Sara Aliane"),
  post("/gallery/aliane-sharp-vision.png", "Sharp Vision Begins with a Check-Up", "Dr. Sara Aliane"),
  // Humi
  post("/gallery/humi-hot-stamping.png", "Understanding Hot Stamping", "Humi"),
  post("/gallery/humi-custom-branding.png", "Custom Branding Excellence", "Humi"),
  // Elite Canine Co (brand identity)
  board("/gallery/elite-canine-brand-board.png", "Logo, Colours & Business Cards", "Elite Canine Co"),
  board("/gallery/elite-canine-illustrations.png", "Brand Illustrations", "Elite Canine Co"),
  board("/gallery/elite-canine-mockups.png", "Billboards & Flyers", "Elite Canine Co"),
];
