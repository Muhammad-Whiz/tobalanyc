import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.jordanaschoolhouse.com';
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/approach`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/programs`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/jewish-life`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/schedule`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/gallery`, lastModified, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${baseUrl}/testimonials`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/faq`, lastModified, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
  ];
}
