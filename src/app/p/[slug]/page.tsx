import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductBySlug, getProductSlugs, formatPrice, getAffiliateLinkData } from '@/lib/products';
import Sidebar from '@/components/layout/Sidebar';
import AffiliateButton from '@/components/ui/AffiliateButton';
import StickyCtaBar from '@/components/ui/StickyCtaBar';
import Accordion from '@/components/ui/Accordion';

interface Props {
    params: { slug: string };
}

export async function generateStaticParams() {
    return getProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const product = getProductBySlug(params.slug);
    if (!product) return {};
    return {
        title: `${product.name} Review`,
        description: product.short_description,
    };
}

export default function ProductPage({ params }: Props) {
    const product = getProductBySlug(params.slug);
    if (!product) notFound();

    const affiliateData = getAffiliateLinkData(product.slug);

    const faqItems = [
        {
            title: `Is the ${product.name} worth the price?`,
            content: `The ${product.name} typically ranges around ${formatPrice(product.price_estimate_rm)}. Given its rating of ${product.rating}/5 from an estimated ${product.review_count_estimate.toLocaleString()} reviews, it represents solid value in its category.`,
        },
        {
            title: `What grinder pairs well with the ${product.name}?`,
            content: `For the best results, we recommend pairing with a grinder that matches your budget tier. Check our grinder buying guide for specific recommendations.`,
        },
        {
            title: 'Where can I buy this?',
            content: `Prices and availability vary by retailer. Use the "Check Price" button above for the latest pricing from our recommended retailers.`,
        },
    ];

    const specItems = Object.entries(product.specs).map(([key, value]) => ({
        title: key,
        content: value,
    }));

    return (
        <>
            <div className="section-container py-8 md:py-16">
                <div className="flex gap-8">
                    <div className="flex-1 min-w-0">
                        {/* Breadcrumb */}
                        <div className="mb-6 text-xs" style={{ color: 'var(--text-muted)' }}>
                            <a href="/" className="transition-colors hover:opacity-70" style={{ color: 'var(--text-secondary)' }}>Home</a>
                            <span className="mx-2">/</span>
                            <a href={`/${product.category}`} className="transition-colors capitalize hover:opacity-70" style={{ color: 'var(--text-secondary)' }}>
                                {product.category.replace('-', ' ')}
                            </a>
                            <span className="mx-2">/</span>
                            <span style={{ color: 'var(--text-primary)' }}>{product.name}</span>
                        </div>

                        {/* Product Header */}
                        <div className="flex flex-col md:flex-row gap-8 mb-12">
                            {/* Image */}
                            <div className="w-full md:w-[400px] flex-shrink-0">
                                <div
                                    className="aspect-square rounded-2xl flex items-center justify-center card-hover relative overflow-hidden"
                                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
                                >
                                    {product.image ? (
                                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-6xl opacity-20">☕</span>
                                    )}
                                </div>
                            </div>

                            {/* Info */}
                            <div className="flex-1">
                                <p
                                    className="text-xs tracking-widest uppercase mb-2 font-medium"
                                    style={{ color: 'var(--accent-muted)' }}
                                >
                                    {product.brand}
                                </p>
                                <h1
                                    className="text-4xl md:text-5xl font-extrabold mb-3 tracking-tight"
                                    style={{ color: 'var(--text-primary)' }}
                                >
                                    {product.name}
                                </h1>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="flex items-center gap-1">
                                        <span className="text-lg" style={{ color: 'var(--accent)' }}>★</span>
                                        <span className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>{product.rating}</span>
                                    </div>
                                    <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                                        ({product.review_count_estimate.toLocaleString()} est. reviews)
                                    </span>
                                </div>
                                <p className="text-3xl font-bold mb-4" style={{ color: 'var(--accent)' }}>
                                    ~{formatPrice(product.price_estimate_rm)}
                                </p>
                                <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                                    {product.short_description}
                                </p>

                                {/* Desktop CTA */}
                                <div className="hidden md:block">
                                    <AffiliateButton affiliateData={affiliateData} size="lg" />
                                </div>
                            </div>
                        </div>


                        <div className="section-divider" />

                        {/* Specs - Desktop Table */}
                        <section className="hidden md:block mb-12">
                            <h2 className="text-2xl font-bold mb-6 tracking-tight" style={{ color: 'var(--text-primary)' }}>Specifications</h2>
                            <div
                                className="rounded-xl overflow-hidden"
                                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
                            >
                                <table className="w-full text-left">
                                    <tbody>
                                        {Object.entries(product.specs).map(([key, value], idx) => (
                                            <tr
                                                key={key}
                                                style={{
                                                    backgroundColor: idx % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-hover)',
                                                    borderBottom: idx !== Object.values(product.specs).length - 1 ? '1px solid var(--border)' : 'none'
                                                }}
                                            >
                                                <th className="px-6 py-4 text-sm font-semibold w-1/3" style={{ color: 'var(--text-primary)' }}>
                                                    {key}
                                                </th>
                                                <td className="px-6 py-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                                    {value}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* Specs - Mobile Accordion */}
                        <section className="md:hidden mb-8">
                            <h2 className="text-xl font-bold mb-4 tracking-tight" style={{ color: 'var(--text-primary)' }}>Specifications</h2>
                            <Accordion items={specItems} />
                        </section>

                        {/* Features */}
                        <section className="mb-12">
                            <h2 className="text-2xl font-bold mb-6 tracking-tight" style={{ color: 'var(--text-primary)' }}>Key Features</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {product.features.map((feature, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-start gap-4 rounded-xl p-5"
                                        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
                                    >
                                        <span className="mt-0.5 font-bold flex-shrink-0" style={{ color: 'var(--accent)' }}>✓</span>
                                        <span className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* FAQ - Desktop & Mobile */}
                        <section className="mb-12">
                            <h2 className="text-2xl font-bold mb-6 tracking-tight" style={{ color: 'var(--text-primary)' }}>FAQ</h2>
                            <Accordion items={faqItems} />
                        </section>
                    </div>
                </div>
            </div>

            {/* Mobile Sticky CTA */}
            <StickyCtaBar
                productName={product.name}
                price={`~${formatPrice(product.price_estimate_rm)}`}
                affiliateData={affiliateData}
            />

            <div className="h-32 md:h-0" />
        </>
    );
}
