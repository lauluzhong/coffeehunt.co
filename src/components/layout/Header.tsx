'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from '@/components/ThemeToggle';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/trending', label: 'Trending' },
    { href: '/espresso-machines', label: 'Espresso Machines' },
    { href: '/grinders', label: 'Grinders' },
    { href: '/buying-guides', label: 'Guides' },
    { href: '/comparisons', label: 'Compare' },
];

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50 backdrop-blur-md" style={{ backgroundColor: 'color-mix(in srgb, var(--bg) 90%, transparent)', borderBottom: '1px solid var(--border-strong)' }}>
            <div className="max-w-content mx-auto px-4 md:px-8">
                {/* Desktop Header */}
                <div className="hidden md:flex items-center justify-between h-16">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-lg font-bold tracking-logo lowercase" style={{ color: 'var(--text-primary)' }}>
                            coffeehunt
                        </span>
                    </Link>

                    <div className="flex items-center gap-8">
                        <nav className="flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-sm tracking-wide transition-colors duration-200"
                                    style={{
                                        color: pathname === link.href ? 'var(--accent)' : 'var(--text-secondary)',
                                    }}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                        <ThemeToggle />
                    </div>
                </div>

                {/* Mobile Header */}
                <div className="flex md:hidden items-center justify-between h-14 px-1">
                    <div className="w-9" /> {/* Spacer */}
                    <Link href="/">
                        <span className="text-base font-bold tracking-logo lowercase" style={{ color: 'var(--text-primary)' }}>
                            coffeehunt
                        </span>
                    </Link>
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
