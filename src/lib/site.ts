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

export const img = {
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
  { name: "Brand Identity", text: "Cohesive visual systems — logo, colour, typography and direction — that keep a brand consistent everywhere." },
  { name: "Logo Design", text: "Distinctive marks designed to be memorable, flexible and true to the brand's personality." },
  { name: "Social Media Design", text: "Instagram posts and promotional graphics that communicate clearly and stop the scroll." },
  { name: "Poster & Flyer Design", text: "Promotional posters and flyers with strong layout, hierarchy and typography." },
  { name: "Print Design", text: "Print-ready business cards, brochures and magazine layouts prepared with care." },
  { name: "Billboard & Large-Format", text: "Large-format graphics and signage that stay legible and striking at scale." },
  { name: "Promotional Design", text: "Campaign visuals and branded materials for launches, offers and services." },
];

export type Project = {
  slug: "avia-beauty" | "ivy-beauties" | "posters-flyers" | "print-design";
  number: string;
  title: string;
  category: string;
  summary: string;
  cover: string;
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
    category: "Graphic Design / Promotional Design",
    summary: "Promotional posters, flyers and social graphics built on clear hierarchy and expressive typography.",
    cover: img.ivyFlyer,
  },
  {
    slug: "print-design",
    number: "04",
    title: "Print Design",
    category: "Print & Large-Format Design",
    summary: "Business cards, magazine layouts, billboards and signage prepared for print and large-format production.",
    cover: img.aviaCard,
  },
];

export const disciplines = ["Branding", "Print Design", "Social Media", "Posters", "Flyers", "Large-Format Design"];
