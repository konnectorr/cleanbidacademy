import type { MetadataRoute } from "next";

const PATHS = ["/", "/courses", "/courses/starter", "/courses/essentials", "/courses/professional", "/compare-courses", "/course-quiz", "/tools", "/certification", "/verify", "/about", "/reviews", "/faq", "/blog", "/resources", "/glossary", "/privacy-policy", "/terms-and-conditions", "/refund-policy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: path, changeFrequency: "weekly", priority: path === "/" ? 1 : 0.6 }));
}
