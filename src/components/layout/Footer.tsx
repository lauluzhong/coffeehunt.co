import Link from 'next/link';

const footerLinks = [
    { href: '/trending', label: 'Trending' },
    { href: '/espresso-machines', label: 'Espresso Machines' },
    { href: '/grinders', label: 'Grinders' },
    { href: '/buying-guides', label: 'Buying Guides' },
    { href: '/comparisons', label: 'Comparisons' },
];

export default function Footer() {
    return (
        <footer className="pb-20 md:pb-0" style={{ backgroundColor: 'var(--bg)', borderTop: '1px solid var(--border-strong)' }}>
            <div className="max-w-content mx-auto px-4 md:px-8 py-12 md:py-16">
                {/* Top line — editorial grid feel */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <span
                            className="text-lg font-bold tracking-logo lowercase block mb-3"
                            style={{ color: 'var(--text-primary)' }}
                        >
                            coffeehunt
                        </span>
                        <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'var(--text-secondary)' }}>
                            Your guide to finding the perfect coffee setup. Honest reviews, comparisons, and buying guides.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4
                            className="text-xs font-semibold tracking-widest uppercase mb-4"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            Explore
                        </h4>
                        <ul className="space-y-2.5">
                            {footerLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm transition-colors hover:opacity-70"
                                        style={{ color: 'var(--text-secondary)' }}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Info */}
                    <div>
                        <h4
                            className="text-xs font-semibold tracking-widest uppercase mb-4"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            About
                        </h4>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            CoffeeHunt helps you discover and compare the best coffee equipment.
                            Prices shown are estimates and may vary by retailer.
                        </p>
                    </div>
                </div>

                <div
                    className="mt-12 pt-6 text-center"
                    style={{ borderTop: '1px solid var(--border)' }}
                >
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        © {new Date().getFullYear()} coffeehunt.co — All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
