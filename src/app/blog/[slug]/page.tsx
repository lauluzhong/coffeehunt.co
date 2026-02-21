import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getBlogPostBySlug, getBlogSlugs } from '@/lib/content';
import Sidebar from '@/components/layout/Sidebar';

interface Props {
    params: { slug: string };
}

export async function generateStaticParams() {
    return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = getBlogPostBySlug(params.slug);
    if (!post) return {};
    return {
        title: post.title,
        description: post.description,
    };
}

export default function BlogPostPage({ params }: Props) {
    const post = getBlogPostBySlug(params.slug);
    if (!post) notFound();

    return (
        <div className="section-container py-8 md:py-16">
            <div className="flex gap-12">
                <div className="flex-1 min-w-0 max-w-[760px]">
                    {/* Breadcrumb */}
                    <div className="mb-8 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                        <a href="/" className="transition-colors hover:opacity-70" style={{ color: 'var(--text-secondary)' }}>Home</a>
                        <span className="mx-2">/</span>
                        <a href={post.category === 'comparison' ? '/comparisons' : '/buying-guides'} className="transition-colors hover:opacity-70" style={{ color: 'var(--text-secondary)' }}>
                            {post.category === 'comparison' ? 'Comparisons' : 'Buying Guides'}
                        </a>
                        <span className="mx-2">/</span>
                        <span style={{ color: 'var(--text-primary)' }}>{post.title}</span>
                    </div>

                    {/* Post Header */}
                    <div className="mb-12 hero-glow relative">
                        <p
                            className="text-xs tracking-widest uppercase mb-4 font-bold relative z-10"
                            style={{ color: 'var(--accent-muted)' }}
                        >
                            {post.category} · {post.readTime}
                        </p>
                        <h1
                            className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight relative z-10"
                            style={{ color: 'var(--text-primary)' }}
                        >
                            {post.title}
                        </h1>
                        <p
                            className="text-lg md:text-xl max-w-2xl leading-relaxed relative z-10"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {post.description}
                        </p>
                        <div
                            className="mt-6 text-sm font-medium relative z-10 block"
                            style={{ color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}
                        >
                            Published: {new Date(post.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                            })}
                        </div>
                    </div>

                    {/* Post Content */}
                    <article className="prose prose-sm md:prose-lg max-w-none
            prose-headings:font-bold prose-headings:tracking-tight
            prose-p:leading-relaxed
            prose-a:no-underline hover:prose-a:underline
            prose-img:rounded-2xl prose-img:border
          " style={{
                            '--tw-prose-body': 'var(--text-secondary)',
                            '--tw-prose-headings': 'var(--text-primary)',
                            '--tw-prose-links': 'var(--accent)',
                            '--tw-prose-bold': 'var(--text-primary)',
                            '--tw-prose-counters': 'var(--text-muted)',
                            '--tw-prose-bullets': 'var(--text-muted)',
                            '--tw-prose-hr': 'var(--border)',
                            '--tw-prose-quotes': 'var(--text-primary)',
                            '--tw-prose-quote-borders': 'var(--accent)',
                            '--tw-prose-captions': 'var(--text-muted)',
                            '--tw-prose-code': 'var(--text-primary)',
                            '--tw-prose-pre-code': 'var(--text-primary)',
                            '--tw-prose-pre-bg': 'var(--bg-card)',
                            '--tw-prose-th-borders': 'var(--border)',
                            '--tw-prose-td-borders': 'var(--border)',
                        } as React.CSSProperties}>
                        <div dangerouslySetInnerHTML={{ __html: formatContent(post.content) }} />
                    </article>
                </div>

                <Sidebar />
            </div>

            <div className="h-20 md:h-0" />
        </div>
    );
}

function formatContent(content: string): string {
    // Basic markdown-to-HTML conversion for MDX content
    return content
        .split('\n\n')
        .map((block) => {
            const trimmed = block.trim();
            if (trimmed.startsWith('### ')) {
                return `<h3>${trimmed.slice(4)}</h3>`;
            }
            if (trimmed.startsWith('## ')) {
                return `<h2>${trimmed.slice(3)}</h2>`;
            }
            if (trimmed.startsWith('# ')) {
                return `<h1>${trimmed.slice(2)}</h1>`;
            }
            if (trimmed.startsWith('- ')) {
                const items = trimmed.split('\n').map((line) => `<li>${line.replace(/^- /, '')}</li>`).join('');
                return `<ul>${items}</ul>`;
            }
            if (trimmed.length === 0) return '';
            return `<p>${trimmed.replace(/\n/g, '<br />')}</p>`;
        })
        .join('\n');
}
