'use client';

import { AffiliateLink } from '@/lib/types';

interface AffiliateButtonProps {
    affiliateData: AffiliateLink;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export default function AffiliateButton({ affiliateData, size = 'md', className = '' }: AffiliateButtonProps) {
    const hasUrl = affiliateData.url && affiliateData.url.length > 0;

    const sizeStyles = {
        sm: 'px-4 py-2.5 text-xs',
        md: 'px-6 py-3.5 text-sm',
        lg: 'px-8 py-4 text-base',
    };

    if (hasUrl) {
        return (
            <a
                href={affiliateData.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className={`inline-flex items-center justify-center gap-2 font-bold rounded-xl 
          transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]
          shadow-sm
          ${sizeStyles[size]} ${className}`}
                style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--bg)',
                }}
            >
                {affiliateData.label || 'Check Price'}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
            </a>
        );
    }

    return (
        <button
            disabled
            className={`inline-flex items-center justify-center gap-2 font-semibold rounded-xl
        cursor-not-allowed ${sizeStyles[size]} ${className}`}
            style={{
                backgroundColor: 'var(--bg-hover)',
                color: 'var(--text-muted)',
                border: '1px solid var(--border)',
            }}
        >
            <span>{affiliateData.label || 'Check Price'}</span>
            <span className="text-[10px] uppercase tracking-wider font-bold opacity-70">(Soon)</span>
        </button>
    );
}
