import Link from 'next/link';
import Image from 'next/image';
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
      <section className="relative pt-24 pb-20 md:pt-36 md:pb-32 lg:pt-48 lg:pb-40 hero-glow overflow-hidden">

        {/* Asymmetrical Background Image with Fade Mask */}
        <div className="absolute inset-y-0 right-0 w-full md:w-[60%] lg:w-[55%] z-0 opacity-40 md:opacity-100 mix-blend-luminosity hero-image-mask pointer-events-none">
          <Image
            src="/images/products/eureka-mignon-notte.jpg"
            alt="Eureka Mignon Notte"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        <div className="section-container relative z-10 w-full flex flex-col md:flex-row items-center justify-between">

          <div className="max-w-2xl w-full md:w-[60%] pt-10 md:pt-0">
            <p
              className="text-xs md:text-sm tracking-[0.3em] font-medium uppercase mb-6"
              style={{ color: 'var(--accent-muted)' }}
            >
              Discover · Compare · Brew
            </p>

            {/* Massive editorial typography */}
            <h1
              className="text-6xl md:text-8xl lg:text-[7.5rem] font-bold editorial-heading mb-8"
              style={{ color: 'var(--text-primary)' }}
            >
              Find your<br />
              <span className="gradient-text">perfect brew</span>
            </h1>

            <p
              className="text-lg md:text-xl max-w-lg leading-relaxed mb-10"
              style={{ color: 'var(--text-secondary)' }}
            >
              Curated reviews and comparisons of espresso machines and grinders.
              No fluff, just honest recommendations.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/trending"
                className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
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
                className="inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-full text-sm transition-all hover:opacity-80"
                style={{
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'transparent',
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {config.priceBuckets.map((bucket) => {
                const count = getProductsUnderPrice(bucket).length;
                return (
                  <Link key={bucket} href={`/best-under/${bucket}`}>
                    <div
                      className="rounded-2xl p-6 md:p-8 card-hover group"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <p
                        className="text-2xl md:text-3xl font-extrabold group-hover:opacity-70 transition-opacity"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        Under RM {bucket.toLocaleString()}
                      </p>
                      <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
                        {count} {count === 1 ? 'product' : 'products'} available
                      </p>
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
                      <p
                        className="text-[10px] tracking-widest uppercase mb-2 font-medium"
                        style={{ color: 'var(--accent-muted)' }}
                      >
                        {post.category} · {post.readTime}
                      </p>
                      <h3
                        className="text-base font-bold mb-2 group-hover:opacity-70 transition-opacity"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {post.title}
                      </h3>
                      <p className="text-sm line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                        {post.description}
                      </p>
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
                href="/buying-guides"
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
