import type { MetadataRoute } from 'next';

const routes = ['/', '/services', '/cases', '/pricing', '/blog', '/contacts'];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.APP_URL ?? 'http://localhost:3000';
  return routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date() }));
}
