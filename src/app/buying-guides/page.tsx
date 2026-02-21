import { Metadata } from 'next';
import Link from 'next/link';
import { getBlogPostsByCategory } from '@/lib/content';
import SectionHeading from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
    title: 'Buying Guides',
    description: 'In-depth buying guides to help you choose the right espresso machine or grinder.',
};

export default function BuyingGuidesPage() {
    const guides = getBlogPostsByCategory('guide');

    return (
        <div className="section-container py-10 md:py-16">
            <SectionHeading
                title="Buying Guides"
                subtitle="Everything you need to know before you buy"
            />

            <div className="max-w-5xl">
                {guides.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {guides.map((post) => (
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
                                    <p className="text-sm line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
                                        {post.description}
                                    </p>
                                    <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
                                        {new Date(post.date).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric',
                                        })}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div
                        className="rounded-2xl p-12 text-center"
                        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
                    >
                        <p style={{ color: 'var(--text-secondary)' }}>Buying guides coming soon.</p>
                    </div>
                )}
            </div>

            <div className="h-20 md:h-0" />
        </div>
    );
}
