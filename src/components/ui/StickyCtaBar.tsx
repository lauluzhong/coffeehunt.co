'use client';

import AffiliateButton from './AffiliateButton';
import { AffiliateLink } from '@/lib/types';

interface StickyCtaBarProps {
    productName: string;
    price: string;
    affiliateData: AffiliateLink;
}

export default function StickyCtaBar({ productName, price, affiliateData }: StickyCtaBarProps) {
    return (
        <div
            className="md:hidden fixed bottom-16 left-0 right-0 z-40 backdrop-blur-xl"
            style={{
                backgroundColor: 'color-mix(in srgb, var(--bg-elevated) 85%, transparent)',
                borderTop: '1px solid var(--border-strong)',
                boxShadow: '0 -4px 20px var(--shadow)',
            }}
        >
            <div className="flex items-center justify-between px-4 py-3.5">
                <div className="min-w-0 mr-4">
                    <p className="text-xs font-bold truncate mb-0.5" style={{ color: 'var(--text-primary)' }}>{productName}</p>
                    <p className="text-xs font-semibold tracking-wide" style={{ color: 'var(--accent)' }}>{price}</p>
                </div>
                <AffiliateButton affiliateData={affiliateData} size="sm" />
            </div>
        </div>
    );
}
