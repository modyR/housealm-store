import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { getDb } from "@/libs/mongodb";

// Rebuilt at most once an hour so new products/categories show up automatically
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/category/all`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
  ];

  try {
    const db = await getDb();

    const categories = await db.collection("HouseofAlmasCategory").find({}).toArray();
    for (const c of categories) {
      if (!c.name) continue;
      const slug = String(c.name).toLowerCase().replace(/\s+/g, "-");
      entries.push({ url: `${SITE_URL}/category/${slug}`, lastModified: now, changeFrequency: "weekly", priority: 0.8 });
    }

    const products = await db.collection("Product").find({ slug: { $exists: true } }).toArray();
    for (const p of products) {
      if (!p.slug) continue;
      entries.push({
        url: `${SITE_URL}/products/${p.slug}`,
        lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  } catch (err) {
    // DB unreachable at build/runtime: still serve the static part of the sitemap
    console.error("sitemap: could not load products/categories", err);
  }

  return entries;
}
