import { MetadataRoute } from 'next';
import { getProductSlugs } from '@/lib/products';
import { getBlogSlugs } from '@/lib/content';
import { getConfig } from '@/lib/products';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://coffeehunt.co';
    const config = getConfig();

    const staticRoutes = [
        '',
        '/trending',
        '/espresso-machines',
        '/grinders',
        '/comparisons',
        '/buying-guides',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    const bestUnderRoutes = config.priceBuckets.map((bucket) => ({
        url: `${baseUrl}/best-under/${bucket}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }));

    const productRoutes = getProductSlugs().map((slug) => ({
        url: `${baseUrl}/p/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.9,
    }));

    const blogRoutes = getBlogSlugs().map((slug) => ({
        url: `${baseUrl}/blog/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    return [...staticRoutes, ...bestUnderRoutes, ...productRoutes, ...blogRoutes];
}
