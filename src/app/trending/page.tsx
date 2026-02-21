import { Metadata } from 'next';
import { getProducts } from '@/lib/products';
import { getSortedByTrending } from '@/lib/trending';
import ProductCard from '@/components/ui/ProductCard';
import SectionHeading from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
    title: 'Trending Coffee Gear',
    description:
        'The hottest espresso machines and grinders right now, ranked by our trending score algorithm.',
};

export default function TrendingPage() {
    const allProducts = getProducts();
    const sorted = getSortedByTrending(allProducts);

    return (
        <div className="section-container py-10 md:py-16">
            <SectionHeading
                title="Trending"
                subtitle="Ranked by rating, popularity, and value"
            />

            <div className="max-w-5xl">
                {/* Desktop Grid */}
                <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-5">
                    {sorted.map((product, idx) => (
                        <div key={product.slug} className="relative">
                            <div
                                className="absolute -top-2 -left-2 z-10 w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center"
                                style={{ backgroundColor: 'var(--accent)', color: 'var(--bg)' }}
                            >
                                {idx + 1}
                            </div>
                            <ProductCard product={product} index={idx} />
                        </div>
                    ))}
                </div>

                {/* Mobile Feed */}
                <div className="md:hidden space-y-3">
                    {sorted.map((product, idx) => (
                        <div key={product.slug} className="relative">
                            <div
                                className="absolute top-4 left-2 z-10 w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center"
                                style={{ backgroundColor: 'var(--accent)', color: 'var(--bg)' }}
                            >
                                {idx + 1}
                            </div>
                            <ProductCard product={product} index={idx} />
                        </div>
                    ))}
                </div>
            </div>

            <div className="h-20 md:h-0" />
        </div>
    );
}
