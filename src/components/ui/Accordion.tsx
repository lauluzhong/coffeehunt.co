'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AccordionItem {
    title: string;
    content: string;
}

interface AccordionProps {
    items: AccordionItem[];
    className?: string;
}

export default function Accordion({ items, className = '' }: AccordionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className={`space-y-3 ${className}`}>
            {items.map((item, idx) => (
                <div
                    key={idx}
                    className="rounded-xl overflow-hidden transition-colors"
                    style={{
                        backgroundColor: openIndex === idx ? 'var(--bg-hover)' : 'var(--bg-card)',
                        border: '1px solid var(--border)',
                    }}
                >
                    <button
                        onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                        className="w-full flex items-center justify-between p-5 text-left
              min-h-[56px] touch-manipulation"
                    >
                        <span
                            className="text-base font-semibold pr-4"
                            style={{ color: 'var(--text-primary)' }}
                        >
                            {item.title}
                        </span>
                        <motion.span
                            animate={{ rotate: openIndex === idx ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex-shrink-0"
                            style={{ color: 'var(--accent)' }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </motion.span>
                    </button>

                    <AnimatePresence>
                        {openIndex === idx && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="px-5 pb-5 pt-1 border-t" style={{ borderColor: 'var(--border)' }}>
                                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                        {item.content}
                                    </p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
    );
}
