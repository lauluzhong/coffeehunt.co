import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { BlogPost } from './types';

const blogDir = path.join(process.cwd(), 'content/blog');

export function getBlogPosts(): BlogPost[] {
    if (!fs.existsSync(blogDir)) return [];

    const files = fs.readdirSync(blogDir).filter((f) => f.endsWith('.mdx'));

    return files.map((filename) => {
        const filePath = path.join(blogDir, filename);
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        const { data, content } = matter(fileContent);

        return {
            slug: filename.replace('.mdx', ''),
            title: data.title || '',
            description: data.description || '',
            date: data.date || '',
            category: data.category || 'guide',
            readTime: data.readTime || '5 min read',
            author: data.author || 'Jamie Lau',
            content,
        };
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
    return getBlogPosts().find((p) => p.slug === slug);
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
    return getBlogPosts().filter((p) => p.category === category);
}

export function getBlogSlugs(): string[] {
    return getBlogPosts().map((p) => p.slug);
}
