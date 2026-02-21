export interface Product {
    slug: string;
    name: string;
    category: string;
    brand: string;
    price_estimate_rm: number;
    rating: number;
    review_count_estimate: number;
    image: string;
    short_description: string;
    specs: Record<string, string>;
    features: string[];
}

export interface BlogPost {
    slug: string;
    title: string;
    description: string;
    date: string;
    category: string;
    readTime: string;
    author: string;
    content: string;
}

export interface AffiliateLink {
    url: string;
    label: string;
}

export interface SiteConfig {
    site: {
        name: string;
        title: string;
        description: string;
        domain: string;
        url: string;
    };
    priceBuckets: number[];
    categories: {
        slug: string;
        name: string;
        description: string;
    }[];
}
