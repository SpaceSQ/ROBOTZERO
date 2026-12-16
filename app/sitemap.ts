import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/S2-JEPA", "/RAS", "/RAS/legal", "/research", "/funding", "/about", "/contact", "/privacy", "/geo", "/llms.txt"].map((path) => ({
    url: `${SITE}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.6,
  }));
}
