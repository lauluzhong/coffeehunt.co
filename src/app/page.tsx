import Link from 'next/link';
import { getProducts, getProductsByCategory, getProductsUnderPrice } from '@/lib/products';
import { getSortedByTrending } from '@/lib/trending';
import { getConfig } from '@/lib/products';
import { getBlogPosts } from '@/lib/content';
import ProductCard from '@/components/ui/ProductCard';
import SectionHeading from '@/components/ui/SectionHeading';
import CategoryCard from '@/components/ui/CategoryCard';
import HorizontalCarousel from '@/components/ui/HorizontalCarousel';

export default function HomePage() {
  const allProducts = getProducts();
  const trending = getSortedByTrending(allProducts).slice(0, 6);
  const config = getConfig();
  const blogPosts = getBlogPosts().slice(0, 3);
  const espressoCount = getProductsByCategory('espresso-machines').length;
  const grinderCount = getProductsByCategory('grinders').length;

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="py-20 md:py-28 lg:py-36 hero-glow">
        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            <p
              className="text-xs md:text-sm tracking-[0.3em] uppercase mb-4 md:mb-6 font-medium"
              style={{ color: 'var(--accent-muted)' }}
            >
              Discover · Compare · Brew
            </p>
            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight mb-6"
              style={{ color: 'var(--text-primary)' }}
            >
              Find your
              <br />
              <span className="gradient-text">perfect brew</span>
            </h1>
            <p
              className="text-base md:text-lg max-w-lg leading-relaxed mb-8"
              style={{ color: 'var(--text-secondary)' }}
            >
              Curated reviews and comparisons of espresso machines and grinders.
              No fluff, just honest recommendations.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/trending"
                className="inline-flex items-center gap-2 font-bold px-7 py-3.5 rounded-xl text-sm transition-all hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--bg)' }}
              >
                View Trending
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link
                href="/buying-guides"
                className="inline-flex items-center gap-2 font-semibold px-7 py-3.5 rounded-xl text-sm transition-all hover:opacity-80"
                style={{
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-card)',
                }}
              >
                Buying Guides
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section divider */}
      <div className="section-container"><div className="section-divider-strong" /></div>

      {/* Main content - NO sidebar on homepage */}
      <div className="section-container">
        <div className="max-w-5xl">

          {/* ============ TRENDING (Desktop Grid) ============ */}
          <section className="hidden md:block mb-16">
            <SectionHeading
              title="Trending Now"
              subtitle="Top-rated gear ranked by our trending algorithm"
            />
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
              {trending.map((product, idx) => (
                <ProductCard key={product.slug} product={product} index={idx} />
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/trending"
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: 'var(--accent)' }}
              >
                View all trending →
              </Link>
            </div>
          </section>

          {/* ============ TRENDING (Mobile Carousel) ============ */}
          <section className="md:hidden mb-10">
            <div className="px-4 mb-4">
              <SectionHeading
                title="Trending Now"
                subtitle="Top-rated gear ranked by our trending algorithm"
              />
            </div>
            <HorizontalCarousel products={trending} />
            <div className="mt-4 px-4">
              <Link
                href="/trending"
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: 'var(--accent)' }}
              >
                View all trending →
              </Link>
            </div>
          </section>

          {/* Section divider */}
          <div className="section-divider" />

          {/* ============ BEST UNDER ============ */}
          <section className="mb-16 px-4 md:px-0">
            <SectionHeading
              title="Best Under"
              subtitle="Great picks at every price point"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {config.priceBuckets.map((bucket, idx) => {
                const count = getProductsUnderPrice(bucket).length;
                const taglines = [
                  'Budget-friendly gems',
                  'Sweet spot for quality',
                  'Premium without the premium',
                ];
                return (
                  <Link key={bucket} href={`/best-under/${bucket}`}>
                    <div
                      className="rounded-2xl p-6 md:p-8 card-hover group relative overflow-hidden"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div
                        className="absolute top-0 left-0 w-full h-1 rounded-t-2xl"
                        style={{
                          background: 'linear-gradient(90deg, var(--accent), var(--accent-warm))',
                          opacity: 0.6 + idx * 0.2,
                        }}
                      />
                      <p
                        className="text-[10px] tracking-widest uppercase mb-3 font-bold"
                        style={{ color: 'var(--accent-muted)' }}
                      >
                        {taglines[idx] || ''}
                      </p>
                      <p
                        className="text-3xl md:text-4xl font-extrabold group-hover:opacity-70 transition-opacity tracking-tight"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        RM {bucket.toLocaleString()}
                      </p>
                      <p className="text-sm mt-2 mb-4" style={{ color: 'var(--text-secondary)' }}>
                        {count} {count === 1 ? 'product' : 'products'} to explore
                      </p>
                      <span
                        className="text-xs font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1"
                        style={{ color: 'var(--accent)' }}
                      >
                        Browse picks
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Section divider */}
          <div className="section-divider" />

          {/* ============ CATEGORIES ============ */}
          <section className="mb-16 px-4 md:px-0">
            <SectionHeading
              title="Categories"
              subtitle="Browse by equipment type"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.categories.map((cat, idx) => (
                <CategoryCard
                  key={cat.slug}
                  slug={cat.slug}
                  name={cat.name}
                  description={cat.description}
                  productCount={cat.slug === 'espresso-machines' ? espressoCount : grinderCount}
                  index={idx}
                />
              ))}
            </div>
          </section>

          {/* Section divider */}
          <div className="section-divider" />

          {/* ============ LATEST GUIDES ============ */}
          <section className="mb-16 px-4 md:px-0">
            <SectionHeading
              title="Latest Guides"
              subtitle="In-depth buying guides and comparisons"
            />
            {blogPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {blogPosts.map((post) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`}>
                    <div
                      className="rounded-2xl p-6 card-hover group"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span
                          className="text-[10px] tracking-widest uppercase font-bold px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: post.category === 'comparison'
                              ? 'color-mix(in srgb, var(--accent) 15%, transparent)'
                              : 'color-mix(in srgb, var(--accent-muted) 15%, transparent)',
                            color: 'var(--accent)',
                          }}
                        >
                          {post.category === 'comparison' ? 'Comparison' : 'Guide'}
                        </span>
                        <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                          {post.readTime}
                        </span>
                      </div>
                      <h3
                        className="text-base font-bold mb-2 group-hover:opacity-70 transition-opacity"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {post.title}
                      </h3>
                      <p className="text-sm line-clamp-2 mb-3" style={{ color: 'var(--text-secondary)' }}>
                        {post.description}
                      </p>
                      <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                        {post.author}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div
                className="rounded-2xl p-8 text-center"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
              >
                <p style={{ color: 'var(--text-secondary)' }} className="text-sm">Guides coming soon.</p>
              </div>
            )}
            <div className="mt-6">
              <Link
                href="/guides"
                className="text-sm font-medium transition-colors hover:opacity-70"
                style={{ color: 'var(--accent)' }}
              >
                View all guides →
              </Link>
            </div>
          </section>

        </div>
      </div>

      {/* Bottom padding for mobile nav */}
      <div className="h-20 md:h-0" />
    </>
  );
}
