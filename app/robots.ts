import type { MetadataRoute } from "next"

/* A prototype of a government service: keep it out of search results. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } }
}
