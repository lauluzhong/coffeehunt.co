import { Metadata } from 'next';
import { getProductsUnderPrice, getConfig } from '@/lib/products';
import { getSortedByTrending } from '@/lib/trending';
import ProductCard from '@/components/ui/ProductCard';
import SectionHeading from '@/components/ui/SectionHeading';

interface Props {
    params: { max: string };
}

export async function generateStaticParams() {
    const config = getConfig();
    return config.priceBuckets.map((bucket) => ({
        max: String(bucket),
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    return {
        title: `Best Coffee Gear Under RM ${Number(params.max).toLocaleString()}`,
        description: `Top-rated espresso machines and grinders under RM ${Number(params.max).toLocaleString()}.`,
    };
}

export default function BestUnderPage({ params }: Props) {
    const maxPrice = Number(params.max);
    const products = getSortedByTrending(getProductsUnderPrice(maxPrice));

    return (
        <div className="section-container py-10 md:py-16">
            <SectionHeading
                title={`Best Under RM ${maxPrice.toLocaleString()}`}
                subtitle={`${products.length} products found under this budget`}
            />

            <div className="max-w-5xl">
                {products.length > 0 ? (
                    <>
                        {/* Desktop Grid */}
                        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-5">
                            {products.map((product, idx) => (
                                <ProductCard key={product.slug} product={product} index={idx} />
                            ))}
                        </div>
                        {/* Mobile Feed */}
                        <div className="md:hidden space-y-3">
                            {products.map((product, idx) => (
                                <ProductCard key={product.slug} product={product} index={idx} />
                            ))}
                        </div>
                    </>
                ) : (
                    <div
                        className="rounded-2xl p-12 text-center"
                        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
                    >
                        <p style={{ color: 'var(--text-secondary)' }}>
                            No products found under RM {maxPrice.toLocaleString()}.
                        </p>
                    </div>
                )}
            </div>

            <div className="h-20 md:h-0" />
        </div>
    );
}
