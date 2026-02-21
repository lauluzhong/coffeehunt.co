'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    className?: string;
}

export default function SectionHeading({ title, subtitle, className = '' }: SectionHeadingProps) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => { setMounted(true); }, []);

    return (
        <motion.div
            initial={mounted ? { opacity: 0, y: 10 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className={`mb-6 md:mb-8 ${className}`}
            style={!mounted ? { opacity: 1 } : undefined}
        >
            <h2
                className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
            >
                {title}
            </h2>
            {subtitle && (
                <p className="mt-2 text-sm md:text-base max-w-lg" style={{ color: 'var(--text-secondary)' }}>
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
}
