import type { MetadataRoute } from "next";
import { sitioUrl } from "@/lib/datos";
import { esDominioReal } from "@/lib/seo";

// /robots.txt: en el dominio real permite todo y apunta al sitemap.
// En la dirección de prueba (*.workers.dev) o localhost bloquea todo, para que
// Google no indexe una URL que no es la definitiva.
export default async function robots(): Promise<MetadataRoute.Robots> {
  if (!(await esDominioReal())) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${sitioUrl}/sitemap.xml`,
  };
}
