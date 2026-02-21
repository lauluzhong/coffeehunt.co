'use client';

import { motion } from 'framer-motion';

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    className?: string;
}

export default function SectionHeading({ title, subtitle, className = '' }: SectionHeadingProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className={`mb-6 md:mb-8 ${className}`}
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
