'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/products';

interface ProductCardProps {
    product: Product;
    index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => { setMounted(true); }, []);

    return (
        <motion.div
            initial={mounted ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            style={!mounted ? { opacity: 1 } : undefined}
        >
            <Link href={`/p/${product.slug}`}>
                {/* Desktop Card */}
                <div className="hidden md:block group">
                    <div
                        className="rounded-2xl overflow-hidden card-hover transition-all duration-300"
                        style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border)',
                        }}
                    >
                        {/* Image Area */}
                        <div
                            className="aspect-[4/3] flex items-center justify-center relative overflow-hidden"
                            style={{ backgroundColor: 'var(--bg-hover)' }}
                        >
                            {product.image ? (
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="text-4xl opacity-20">☕</div>
                            )}
                            <div
                                className="absolute top-3 right-3 backdrop-blur-sm px-2.5 py-1 rounded-lg z-10"
                                style={{ backgroundColor: 'color-mix(in srgb, var(--bg) 80%, transparent)' }}
                            >
                                <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                                    {formatPrice(product.price_estimate_rm)}
                                </span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-5">
                            <p
                                className="text-[10px] tracking-widest uppercase mb-1.5 font-medium"
                                style={{ color: 'var(--text-muted)' }}
                            >
                                {product.brand}
                            </p>
                            <h3
                                className="text-sm font-bold mb-2 group-hover:opacity-80 transition-opacity"
                                style={{ color: 'var(--text-primary)' }}
                            >
                                {product.name}
                            </h3>
                            <p
                                className="text-xs leading-relaxed line-clamp-2 mb-3"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                {product.short_description}
                            </p>

                            {/* Rating */}
                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1">
                                    <span className="text-xs" style={{ color: 'var(--accent)' }}>★</span>
                                    <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                                        {product.rating}
                                    </span>
                                </div>
                                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                                    ({product.review_count_estimate.toLocaleString()} est. reviews)
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Card - Horizontal compact layout */}
                <div className="md:hidden group">
                    <div
                        className="rounded-xl p-4 flex gap-4 card-hover"
                        style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border)',
                        }}
                    >
                        {/* Thumbnail */}
                        <div
                            className="w-20 h-20 rounded-lg flex items-center justify-center flex-shrink-0 relative overflow-hidden"
                            style={{ backgroundColor: 'var(--bg-hover)' }}
                        >
                            {product.image ? (
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-2xl opacity-20">☕</span>
                            )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                            <p
                                className="text-[9px] tracking-widest uppercase mb-0.5 font-medium"
                                style={{ color: 'var(--text-muted)' }}
                            >
                                {product.brand}
                            </p>
                            <h3
                                className="text-sm font-bold mb-1 truncate group-hover:opacity-80 transition-opacity"
                                style={{ color: 'var(--text-primary)' }}
                            >
                                {product.name}
                            </h3>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs" style={{ color: 'var(--accent)' }}>
                                    ★ {product.rating}
                                </span>
                                <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                                    {formatPrice(product.price_estimate_rm)}
                                </span>
                            </div>
                            <p className="text-[11px] line-clamp-1" style={{ color: 'var(--text-secondary)' }}>
                                {product.short_description}
                            </p>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
