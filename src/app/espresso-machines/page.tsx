import { Metadata } from 'next';
import { getProductsByCategory } from '@/lib/products';
import { getSortedByTrending } from '@/lib/trending';
import ProductCard from '@/components/ui/ProductCard';
import SectionHeading from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
    title: 'Espresso Machines',
    description:
        'Compare the best espresso machines for every budget — from manual levers to super-automatics.',
};

export default function EspressoMachinesPage() {
    const products = getSortedByTrending(getProductsByCategory('espresso-machines'));

    return (
        <div className="section-container py-10 md:py-16">
            <SectionHeading
                title="Espresso Machines"
                subtitle="From manual levers to super-automatics"
            />

            <div className="max-w-5xl">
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
            </div>

            <div className="h-20 md:h-0" />
        </div>
    );
}
