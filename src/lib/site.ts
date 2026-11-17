// Central content for the portfolio. Edit text, images and contact details here.
import aviaLogo from "@/assets/work/avia-logo-signage.jpg.asset.json";
import aviaIg1 from "@/assets/work/avia-instagram-1.jpg.asset.json";
import aviaIg2 from "@/assets/work/avia-instagram-2.jpg.asset.json";
import aviaMagazine from "@/assets/work/avia-magazine.jpg.asset.json";
import aviaBillboard from "@/assets/work/avia-billboard.jpg.asset.json";
import aviaCard from "@/assets/work/avia-business-card.jpg.asset.json";
import ivyBeforeLogo from "@/assets/work/ivy-before-logo.jpg.asset.json";
import ivyBefore1 from "@/assets/work/ivy-before-poster-1.jpg.asset.json";
import ivyBefore2 from "@/assets/work/ivy-before-poster-2.jpg.asset.json";
import ivyFlyer from "@/assets/work/ivy-flyer.jpg.asset.json";
import ivyIg from "@/assets/work/ivy-instagram.jpg.asset.json";
import ivyCard from "@/assets/work/ivy-business-card.jpg.asset.json";
import ivyLogo from "@/assets/work/ivy-logo-signage.jpg.asset.json";
import portrait from "@/assets/personal/primrose-portrait.jpeg.asset.json";
import biryani from "@/assets/work/biryani-poster.png.asset.json";
import barbecue from "@/assets/work/barbecue-banner.png.asset.json";
import burger from "@/assets/work/big-burger-banner.png.asset.json";

export const img = {
  portrait: portrait.url,
  biryani: biryani.url,
  barbecue: barbecue.url,
  burger: burger.url,
  aviaLogo: aviaLogo.url,
  aviaIg1: aviaIg1.url,
  aviaIg2: aviaIg2.url,
  aviaMagazine: aviaMagazine.url,
  aviaBillboard: aviaBillboard.url,
  aviaCard: aviaCard.url,
  ivyBeforeLogo: ivyBeforeLogo.url,
  ivyBefore1: ivyBefore1.url,
  ivyBefore2: ivyBefore2.url,
  ivyFlyer: ivyFlyer.url,
  ivyIg: ivyIg.url,
  ivyCard: ivyCard.url,
  ivyLogo: ivyLogo.url,
};

export const contact = {
  email: "ruvimbowilsonprimrose@gmail.com",
  phone: "077 169 9044",
  phoneIntl: "263771699044",
  location: "Harare, Zimbabwe",
};

export const bio =
  "Hello! I'm Primrose Ruvimbo Wilson, a young graphic designer passionate about turning ideas into clean, creative and meaningful visuals. I enjoy working on brands, posters, social media designs and digital experiences that communicate clearly and look visually appealing.";

export const homeCopy = {
  intro: "Thoughtful identities. Expressive graphics. Design that comes to life, on screen and in print.",
  workIntro: "A considered collection of identities, campaigns and printed pieces.",
  about: "I'm Primrose Ruvimbo Wilson, a graphic designer and digital marketer based in Harare. My work brings together visual identity, digital campaigns and hands-on printing experience.",
  training: "My training at Uncommon.org, digital marketing skills and practical printing experience inform the way I take an idea from its first composition to its final format.",
};

export const skills = [
  "Logo Design",
  "Branding Design",
  "Flyer & Poster Design",
  "Brochure Design",
  "Typography",
  "Colour Theory",
  "Layout & Composition",
  "Print Design",
  "Digital Design",
];

export const tools = ["Affinity", "Figma", "Canva", "Adobe Photoshop", "Adobe Illustrator"];
export const aiTools = ["Claude", "ChatGPT"];

export const services = [
  { name: "Branding & Logo Design", text: "Distinctive marks designed to be memorable and true to the brand's personality." },
  { name: "Brand Identity", text: "Cohesive systems of colour, typography and direction that keep a brand consistent." },
  { name: "Social Media Design", text: "Instagram posts and promotional graphics that communicate clearly." },
  { name: "Posters & Flyers", text: "Promotional layouts with strong hierarchy and expressive typography." },
  { name: "Print Design", text: "Print-ready business cards, magazines and brochures prepared with care." },
  { name: "Banners & Large-Format", text: "Billboards and signage that stay legible and striking at scale." },
  { name: "Promotional Design", text: "Campaign visuals for launches, offers and services." },
];

export type Project = {
  slug: "avia-beauty" | "ivy-beauties" | "posters-flyers" | "print-design";
  number: string;
  title: string;
  category: string;
  summary: string;
  cover: string | null;
};

export const projects: [Project, Project, Project, Project] = [
  {
    slug: "avia-beauty",
    number: "01",
    title: "Avia Beauty",
    category: "Brand Identity / Branding",
    summary: "A beauty brand identity communicating elegance, femininity and confidence through soft, sophisticated colour and clean typography.",
    cover: img.aviaBillboard,
  },
  {
    slug: "ivy-beauties",
    number: "02",
    title: "Ivy Beauties",
    category: "Branding / Visual Identity",
    summary: "A rebrand created with my team — a polished, feminine and modern identity that works across every touchpoint.",
    cover: img.ivyCard,
  },
  {
    slug: "posters-flyers",
    number: "03",
    title: "Posters & Flyers",
    category: "Digital Design / Promotional Graphics",
    summary: "Food-focused promotional design with bold typography, clear hierarchy and an appetite for colour.",
    cover: img.biryani,
  },
  {
    slug: "print-design",
    number: "04",
    title: "Print Design",
    category: "Print & Large-Format Design",
    summary: "Big Burger and Barbecue — promotional graphics brought into the world through large-format banner displays.",
    cover: img.burger,
  },
];

export const disciplines = ["Branding", "Print Design", "Social Media", "Posters", "Flyers", "Large-Format Design"];

export type DesignCategory = "Brand identities" | "Posters & flyers" | "Print & large-format";
export type PortfolioArtwork = {
  id: string;
  title: string;
  medium: string;
  category: DesignCategory;
  src: string;
  alt: string;
  project: Project["slug"];
};

export const designCategories: DesignCategory[] = ["Brand identities", "Posters & flyers", "Print & large-format"];

export const portfolioArtwork: PortfolioArtwork[] = [
  { id: "avia-signage", title: "Avia Beauty", medium: "Brand identity · Signage", category: "Brand identities", src: img.aviaLogo, alt: "Avia Beauty monogram displayed on building signage", project: "avia-beauty" },
  { id: "biryani", title: "Colonial Biryani", medium: "Digital promotional poster", category: "Posters & flyers", src: img.biryani, alt: "Colonial Biryani chicken and rice promotional poster", project: "posters-flyers" },
  { id: "burger", title: "Big Burger", medium: "Large-format banner · Mockup", category: "Print & large-format", src: img.burger, alt: "Big Burger promotional design on a freestanding banner display", project: "print-design" },
  { id: "ivy-signage", title: "Ivy Beauties", medium: "Visual identity · Signage", category: "Brand identities", src: img.ivyLogo, alt: "Ivy Beauties lotus brand mark on building signage", project: "ivy-beauties" },
  { id: "ivy-flyer", title: "The beauty within", medium: "Ivy Beauties · Flyer", category: "Posters & flyers", src: img.ivyFlyer, alt: "Ivy Beauties The Beauty Within promotional flyer", project: "ivy-beauties" },
  { id: "barbecue", title: "Barbecue House", medium: "Promotional print · Mockup", category: "Print & large-format", src: img.barbecue, alt: "Barbecue House chicken promotion on a metal banner frame", project: "print-design" },
  { id: "avia-magazine", title: "Glow with confidence", medium: "Avia Beauty · Magazine", category: "Print & large-format", src: img.aviaMagazine, alt: "Avia Beauty magazine cover designs", project: "avia-beauty" },
  { id: "ivy-cards", title: "A considered identity", medium: "Ivy Beauties · Business cards", category: "Brand identities", src: img.ivyCard, alt: "Ivy Beauties makeup artist business card mockup", project: "ivy-beauties" },
];

export const creativeProcess = [
  { title: "Listen & discover", text: "Start with the idea, the audience and the message. Establish what the design needs to communicate before deciding how it should look." },
  { title: "Shape the direction", text: "Explore references, typography, colour and composition. Build a visual direction that feels right for the brand and its audience." },
  { title: "Design & refine", text: "Develop the artwork, test the hierarchy and refine the details. Keep the message clear across the different applications." },
  { title: "Bring it to life", text: "Prepare the final visuals for their destination, from a social campaign to a printed piece or large-format display." },
];

export const campaignCopy = {
  title: "Avia Beauty",
  category: "Social media campaign",
  summary: "A beauty identity carried into the everyday. Coordinated service and bridal makeup visuals, with a consistent voice across the feed.",
};

// Reference-led page copy and previews share the same original asset records.
export const referenceCopy = {
  greeting: "HELLO, I'M PRIMROSE",
  intro: "Thoughtful brands. Expressive visuals. Ideas brought to life, on screen and in print.",
  aboutTitle: "A little instinct. A lot of intention.",
  about: homeCopy.about,
  training: homeCopy.training,
  featuredTitle: "A selection of work, made with intention.",
  featuredIntro: "From the first mark to the final print. Explore my work in branding, digital design and print.",
  disciplineTitle: "Design, beyond a single format.",
};

export const workFilters = ["All", "Branding", "Digital", "Print"] as const;
export type WorkFilter = (typeof workFilters)[number];
export function getFeaturedProjects(filter: WorkFilter): Project[] {
  if (filter === "Branding") return projects.filter((project) => project.slug === "avia-beauty" || project.slug === "ivy-beauties");
  if (filter === "Digital") return projects.filter((project) => project.slug === "posters-flyers");
  if (filter === "Print") return projects.filter((project) => project.slug === "print-design");
  return projects.filter((project) => project.slug !== "print-design");
}

export const disciplinePreviews = [
  { title: "Brand identities", text: "Distinctive marks. A considered visual language.", src: img.aviaLogo, alt: "Avia Beauty brand identity signage", project: "avia-beauty", icon: "brand" },
  { title: "Digital & social", text: "Campaign visuals with a clear, consistent voice.", src: img.ivyIg, alt: "Ivy Beauties social media artwork", project: "ivy-beauties", icon: "digital" },
  { title: "Posters & flyers", text: "Expressive type. An unmistakable message.", src: img.biryani, alt: "Colonial Biryani promotional poster", project: "posters-flyers", icon: "poster" },
  { title: "Print & large-format", text: "From a small detail to a bigger impression.", src: img.burger, alt: "Big Burger large-format banner display mockup", project: "print-design", icon: "print" },
] satisfies { title: string; text: string; src: string; alt: string; project: Project["slug"]; icon: string }[];
