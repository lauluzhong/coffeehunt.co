'use client';

import { Product } from '@/lib/types';
import ProductCard from './ProductCard';

interface HorizontalCarouselProps {
    products: Product[];
    title?: string;
}

export default function HorizontalCarousel({ products, title }: HorizontalCarouselProps) {
    return (
        <div className="md:hidden">
            {title && (
                <h3
                    className="text-xl font-extrabold mb-4 px-4 tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                >
                    {title}
                </h3>
            )}
            <div className="mobile-carousel px-4">
                {products.map((product, idx) => (
                    <div key={product.slug} className="w-[300px]">
                        <ProductCard product={product} index={idx} />
                    </div>
                ))}
            </div>
        </div>
    );
}
