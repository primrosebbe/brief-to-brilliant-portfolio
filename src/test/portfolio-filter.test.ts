import { describe, expect, it } from "vitest";
import { getFeaturedProjects } from "@/lib/site";

describe("Portfolio project filtering", () => {
  it("shows the two original identity projects for Branding", () => {
    expect(getFeaturedProjects("Branding").map((project) => project.slug)).toEqual(["avia-beauty", "ivy-beauties"]);
  });
  it("shows the supplied digital poster project for Digital", () => {
    expect(getFeaturedProjects("Digital").map((project) => project.slug)).toEqual(["posters-flyers"]);
  });
  it("shows the supplied banner project for Print", () => {
    expect(getFeaturedProjects("Print").map((project) => project.slug)).toEqual(["print-design"]);
  });
  it("restores the asymmetric three-project selection for All", () => {
    expect(getFeaturedProjects("All").map((project) => project.slug)).toEqual(["avia-beauty", "ivy-beauties", "posters-flyers"]);
  });
});