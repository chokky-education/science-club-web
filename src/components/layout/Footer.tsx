import Link from 'next/link';
import { Atom, Facebook, Instagram, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="relative mt-auto overflow-hidden">
            {/* Animated gradient top border */}
            <div className="gradient-divider" />

            {/* Background mesh */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-primary/5 blur-[100px]" />
                <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-chart-2/5 blur-[80px]" />
            </div>

            <div className="relative container mx-auto px-4 md:px-8 pt-16 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

                    {/* Brand */}
                    <div className="lg:col-span-1 space-y-4">
                        <Link href="/" className="flex items-center gap-2 group w-fit">
                            <Atom className="h-6 w-6 text-primary group-hover:rotate-90 transition-transform duration-500" />
                            <span className="font-bold text-lg gradient-text">Science Club</span>
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                            The central hub for science students. Stay updated on news, events, and all activities.
                        </p>
                    </div>

                    {/* Explore */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-sm uppercase tracking-wider text-foreground/70">Explore</h3>
                        <ul className="space-y-2.5">
                            {[
                                { href: '/', label: 'Home' },
                                { href: '/about', label: 'About Us' },
                                { href: '/news', label: 'News & Announcements' },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center gap-1 group">
                                        {link.label}
                                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 translate-x-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Activities */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-sm uppercase tracking-wider text-foreground/70">Activities</h3>
                        <ul className="space-y-2.5">
                            {[
                                { href: '/events', label: 'Events Calendar' },
                                { href: '/contact', label: 'Suggestion Box' },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center gap-1 group">
                                        {link.label}
                                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-sm uppercase tracking-wider text-foreground/70">Connect</h3>
                        <div className="flex gap-3">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 hover:glow-sm transition-all duration-300"
                            >
                                <Facebook className="h-4 w-4" />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noreferrer"
                                className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                            >
                                <Instagram className="h-4 w-4" />
                            </a>
                            <a
                                href="mailto:contact@scienceclub.edu"
                                className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                            >
                                <Mail className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-12 pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
                    <p>© {new Date().getFullYear()} Faculty of Science Student Club. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Built with <span className="text-primary">♥</span> by the Science Club Dev Team
                    </p>
                </div>
            </div>
        </footer>
    );
}
