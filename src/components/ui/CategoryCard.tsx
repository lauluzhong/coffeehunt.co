'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

interface CategoryCardProps {
    slug: string;
    name: string;
    description: string;
    productCount: number;
    index?: number;
}

export default function CategoryCard({ slug, name, description, productCount, index = 0 }: CategoryCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
        >
            <Link href={`/${slug}`}>
                <div
                    className="group rounded-2xl p-6 md:p-8 card-hover"
                    style={{
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                    }}
                >
                    <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                        style={{ backgroundColor: 'color-mix(in srgb, var(--accent) 15%, transparent)' }}
                    >
                        <span className="text-xl">
                            {slug === 'espresso-machines' ? '☕' : '⚙️'}
                        </span>
                    </div>
                    <h3
                        className="text-xl font-extrabold mb-2 group-hover:opacity-80 transition-opacity tracking-tight"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        {name}
                    </h3>
                    <p className="text-sm md:text-base leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                        {description}
                    </p>
                    <p className="text-xs font-semibold tracking-wide uppercase" style={{ color: 'var(--text-muted)' }}>
                        {productCount} {productCount === 1 ? 'product' : 'products'}
                    </p>
                </div>
            </Link>
        </motion.div>
    );
}
