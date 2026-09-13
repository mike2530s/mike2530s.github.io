import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const projects = await getCollection("projects");
  const sorted = projects.sort((a, b) => a.data.order - b.data.order);
  return rss({
    title: "Miguel Ángel Díaz Rivera — Proyectos",
    description: "Portfolio de Miguel Ángel Díaz Rivera, Full Stack Developer",
    site: context.site,
    items: sorted.map((p) => ({
      title: p.data.title,
      description: p.data.tagline,
      link: `/proyectos/${p.id}/`,
      pubDate: new Date(),
      categories: p.data.stack,
    })),
    customData: `<language>es-mx</language>`,
  });
}
