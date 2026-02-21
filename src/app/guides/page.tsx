import { Metadata } from 'next';
import Link from 'next/link';
import { getBlogPosts } from '@/lib/content';
import SectionHeading from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
    title: 'Guides & Comparisons',
    description: 'In-depth buying guides and head-to-head comparisons to help you choose the right espresso machine or grinder.',
};

export default function GuidesPage() {
    const allPosts = getBlogPosts();

    return (
        <div className="section-container py-10 md:py-16">
            <SectionHeading
                title="Guides & Comparisons"
                subtitle="Everything you need to make the right choice"
            />

            <div className="max-w-5xl">
                {allPosts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {allPosts.map((post) => (
                            <Link key={post.slug} href={`/blog/${post.slug}`}>
                                <div
                                    className="rounded-2xl overflow-hidden card-hover group h-full"
                                    style={{
                                        backgroundColor: 'var(--bg-card)',
                                        border: '1px solid var(--border)',
                                    }}
                                >
                                    {/* Card content */}
                                    <div className="p-6">
                                        <div className="flex items-center gap-2 mb-3">
                                            <span
                                                className="text-[10px] tracking-widest uppercase font-bold px-2.5 py-1 rounded-full"
                                                style={{
                                                    backgroundColor: post.category === 'comparison'
                                                        ? 'color-mix(in srgb, var(--accent) 15%, transparent)'
                                                        : 'color-mix(in srgb, var(--accent-muted) 15%, transparent)',
                                                    color: 'var(--accent)',
                                                }}
                                            >
                                                {post.category === 'comparison' ? 'Comparison' : 'Guide'}
                                            </span>
                                            <span
                                                className="text-[10px] tracking-wide"
                                                style={{ color: 'var(--text-muted)' }}
                                            >
                                                {post.readTime}
                                            </span>
                                        </div>
                                        <h3
                                            className="text-base font-bold mb-2 group-hover:opacity-70 transition-opacity leading-snug"
                                            style={{ color: 'var(--text-primary)' }}
                                        >
                                            {post.title}
                                        </h3>
                                        <p className="text-sm line-clamp-3 mb-4" style={{ color: 'var(--text-secondary)' }}>
                                            {post.description}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                                                {post.author}
                                            </span>
                                            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                                {new Date(post.date).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'short',
                                                    day: 'numeric',
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div
                        className="rounded-2xl p-12 text-center"
                        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
                    >
                        <p style={{ color: 'var(--text-secondary)' }}>Content coming soon.</p>
                    </div>
                )}
            </div>

            <div className="h-20 md:h-0" />
        </div>
    );
}
