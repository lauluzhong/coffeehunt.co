import { Product } from './types';

export function calculateTrendingScore(product: Product): number {
    const ratingScore = product.rating * 2;
    const reviewScore = Math.log(product.review_count_estimate);
    const priceScore = 100000 / product.price_estimate_rm;
    return ratingScore + reviewScore + priceScore;
}

export function getSortedByTrending(products: Product[]): Product[] {
    return [...products].sort((a, b) => {
        return calculateTrendingScore(b) - calculateTrendingScore(a);
    });
}
