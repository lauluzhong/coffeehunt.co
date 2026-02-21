interface AdSlotProps {
    variant?: 'sidebar' | 'inline' | 'banner';
    className?: string;
}

export default function AdSlot({ variant = 'inline', className = '' }: AdSlotProps) {
    const variantStyles = {
        sidebar: 'w-full h-[600px]',
        inline: 'w-full h-[120px] my-8',
        banner: 'w-full h-[90px] my-6',
    };

    return (
        <div
            className={`rounded-xl flex items-center justify-center ${variantStyles[variant]} ${className}`}
            style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border)',
            }}
        >
            <div className="text-center">
                <div
                    className="w-8 h-8 mx-auto mb-2 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: 'var(--bg-hover)' }}
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--text-muted)' }}>
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <line x1="3" y1="9" x2="21" y2="9" />
                        <line x1="9" y1="21" x2="9" y2="9" />
                    </svg>
                </div>
                <p className="text-[10px] tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>
                    Ad Space
                </p>
            </div>
        </div>
    );
}
