import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getBlogPostBySlug, getBlogSlugs } from '@/lib/content';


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
                        <a href="/guides" className="transition-colors hover:opacity-70" style={{ color: 'var(--text-secondary)' }}>
                            Guides & Comparisons
                        </a>
                        <span className="mx-2">/</span>
                        <span style={{ color: 'var(--text-primary)' }}>{post.title}</span>
                    </div>

                    {/* Post Header */}
                    <div className="mb-12 relative">
                        <p
                            className="text-xs tracking-widest uppercase mb-4 font-bold"
                            style={{ color: 'var(--accent-muted)' }}
                        >
                            {post.category} · {post.readTime}
                        </p>
                        <h1
                            className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight"
                            style={{ color: 'var(--text-primary)' }}
                        >
                            {post.title}
                        </h1>
                        <p
                            className="text-lg md:text-xl max-w-2xl leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {post.description}
                        </p>
                        <div
                            className="mt-6 flex items-center gap-4 text-sm font-medium"
                            style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}
                        >
                            <span style={{ color: 'var(--text-primary)' }}>
                                {post.author}
                            </span>
                            <span style={{ color: 'var(--text-muted)' }}>·</span>
                            <span style={{ color: 'var(--text-muted)' }}>
                                {new Date(post.date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                })}
                            </span>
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
            </div>

            <div className="h-20 md:h-0" />
        </div>
    );
}

function formatContent(content: string): string {
    return content
        .split('\n\n')
        .map((block) => {
            const trimmed = block.trim();
            if (trimmed.length === 0) return '';

            // Headings
            if (trimmed.startsWith('### ')) {
                return `<h3>${applyInlineFormatting(trimmed.slice(4))}</h3>`;
            }
            if (trimmed.startsWith('## ')) {
                return `<h2>${applyInlineFormatting(trimmed.slice(3))}</h2>`;
            }
            if (trimmed.startsWith('# ')) {
                return `<h1>${applyInlineFormatting(trimmed.slice(2))}</h1>`;
            }

            // Images: ![alt](src)
            const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
            if (imgMatch) {
                return `<figure><img src="${imgMatch[2]}" alt="${imgMatch[1]}" loading="lazy" style="width:100%;border-radius:16px;border:1px solid var(--border);" />${imgMatch[1] ? `<figcaption style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:0.5rem;">${imgMatch[1]}</figcaption>` : ''}</figure>`;
            }

            // Unordered list
            if (trimmed.startsWith('- ')) {
                const items = trimmed.split('\n').map((line) => {
                    const content = line.replace(/^- /, '');
                    return `<li>${applyInlineFormatting(content)}</li>`;
                }).join('');
                return `<ul>${items}</ul>`;
            }

            // Regular paragraph (may contain inline images)
            // Check for inline images within paragraphs
            let processed = trimmed.replace(/\n/g, '<br />');
            processed = applyInlineFormatting(processed);
            // Handle inline images
            processed = processed.replace(
                /!\[([^\]]*)\]\(([^)]+)\)/g,
                '<img src="$2" alt="$1" loading="lazy" style="width:100%;border-radius:16px;border:1px solid var(--border);margin:1rem 0;" />'
            );
            return `<p>${processed}</p>`;
        })
        .join('\n');
}

function applyInlineFormatting(text: string): string {
    // Bold: **text**
    let result = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // Italic: *text* (but not inside **)
    result = result.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>');
    // Links: [text](url)
    result = result.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:var(--accent);">$1</a>');
    return result;
}
