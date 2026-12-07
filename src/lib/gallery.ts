// Professional and personal galleries. To add a design: upload it as an asset pointer,
// import it below and add one record to the matching list. `role` is optional.
import movie from "@/assets/work/professional/movie-under-the-stars.jpg.asset.json";
import herentals from "@/assets/work/professional/herentals-enrolment.jpg.asset.json";
import clarity from "@/assets/work/professional/clarity-canvas.jpg.asset.json";
import altars from "@/assets/work/professional/breaking-evil-altars.jpg.asset.json";
import studio from "@/assets/work/professional/print-studio.jpg.asset.json";
import printing from "@/assets/work/professional/large-format-printing.jpg.asset.json";
import beautyBillboard from "@/assets/work/personal/beauty-billboard.jpg.asset.json";
import barbecuePoster from "@/assets/work/personal/barbecue-house-poster.jpg.asset.json";
import burgerPoster from "@/assets/work/personal/big-burger-poster.jpg.asset.json";
import luce from "@/assets/work/personal/luce-glow.jpg.asset.json";

export type GalleryDesign = {
  id: string;
  title: string;
  category: string;
  description: string;
  role?: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const professionalWork: GalleryDesign[] = [
  { id: "movie-under-the-stars", title: "Envict Camp 2026 — Movie Under the Stars", category: "Event flyer", description: "Promotional event flyer for Glad Tidings Fellowship.", src: movie.url, alt: "Movie Under the Stars event flyer for Glad Tidings Fellowship", width: 720, height: 1080 },
  { id: "herentals-enrolment", title: "Herentals Group of Colleges", category: "Advertisement", description: "2027 enrolment advertisement for Herentals Group of Colleges.", src: herentals.url, alt: "Herentals Group of Colleges 2027 enrolment advertisement", width: 1128, height: 1600 },
  { id: "clarity-canvas", title: "Clarity Canvas", category: "Business advertisement", description: "Services and price list flyer for a canvas printing business.", src: clarity.url, alt: "Clarity Canvas printing services and prices flyer", width: 834, height: 1080 },
  { id: "breaking-evil-altars", title: "Breaking Evil Altars", category: "Event poster", description: "Promotional poster for a Jesus For Everyone Gospel event.", src: altars.url, alt: "Breaking Evil Altars gospel event poster", width: 864, height: 1080 },
  { id: "print-studio", title: "In the print studio", category: "Print production", description: "Printed work in production at the workplace print studio.", src: studio.url, alt: "Print studio with a large-format printer and printed signage", width: 810, height: 1080 },
  { id: "large-format-printing", title: "Large-format printing", category: "Large-format", description: "A large-format design coming off the printer.", src: printing.url, alt: "Large-format banner being printed", width: 810, height: 1080 },
];

export const personalWork: GalleryDesign[] = [
  { id: "luce-glow", title: "Luce — Glow", category: "Product poster concept", description: "Self-initiated skincare advertisement concept.", src: luce.url, alt: "Luce moisturiser Glow product poster concept", width: 735, height: 919 },
  { id: "barbecue-house-poster", title: "Barbecue House", category: "Promotional flyer concept", description: "Self-initiated restaurant promotion concept.", src: barbecuePoster.url, alt: "Barbecue House weekend feast flyer concept", width: 864, height: 1080 },
  { id: "big-burger-poster", title: "Big Burger", category: "Promotional flyer concept", description: "Self-initiated fast-food promotion concept.", src: burgerPoster.url, alt: "Big Burger promotional flyer concept", width: 763, height: 1080 },
  { id: "beauty-billboard", title: "Beauty for every occasion", category: "Billboard concept", description: "Uncommissioned billboard concept for a beauty brand.", src: beautyBillboard.url, alt: "Beauty for every occasion billboard mockup", width: 1080, height: 719 },
];
