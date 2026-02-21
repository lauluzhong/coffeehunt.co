import productsData from '@/../data/products.json';
import configData from '@/../data/config.json';
import affiliateData from '@/../data/affiliate.json';
import { Product, SiteConfig, AffiliateLink } from './types';

export function getProducts(): Product[] {
    return productsData as unknown as Product[];
}

export function getProductBySlug(slug: string): Product | undefined {
    return getProducts().find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
    return getProducts().filter((p) => p.category === category);
}

export function getProductsUnderPrice(maxPrice: number): Product[] {
    return getProducts().filter((p) => p.price_estimate_rm <= maxPrice);
}

export function getProductSlugs(): string[] {
    return getProducts().map((p) => p.slug);
}

export function getConfig(): SiteConfig {
    return configData as SiteConfig;
}

export function getAffiliateLink(slug: string): AffiliateLink | null {
    const links = affiliateData as Record<string, AffiliateLink>;
    const link = links[slug];
    if (link && link.url) {
        return link;
    }
    return null;
}

export function getAffiliateLinkData(slug: string): AffiliateLink {
    const links = affiliateData as Record<string, AffiliateLink>;
    return links[slug] || { url: '', label: 'Check Price' };
}

export function formatPrice(price: number): string {
    return `RM ${price.toLocaleString()}`;
}

export function renderStars(rating: number): string {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}
