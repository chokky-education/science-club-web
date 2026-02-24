"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Atom, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
    { href: '/news', label: 'News' },
    { href: '/events', label: 'Events' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full glass-strong">
            {/* Animated gradient line at top */}
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-60 animate-gradient-line" />

            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5 group">
                    <div className="relative">
                        <Atom className="h-7 w-7 text-primary transition-all duration-300 group-hover:rotate-90 group-hover:scale-110" />
                        <div className="absolute inset-0 rounded-full bg-primary/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <span className="font-bold text-xl tracking-tight gradient-text">
                        Science Club
                    </span>
                </Link>

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${isActive
                                        ? 'text-primary bg-primary/10'
                                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                                    }`}
                            >
                                {link.label}
                                {isActive && (
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-primary rounded-full" />
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* Desktop CTA */}
                <div className="hidden md:flex items-center gap-3">
                    <Button asChild size="sm" className="rounded-full px-6 bg-gradient-to-r from-primary to-chart-2 hover:opacity-90 transition-opacity glow-sm">
                        <Link href="/contact">Feedback</Link>
                    </Button>
                </div>

                {/* Mobile menu */}
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <Button variant="ghost" size="icon" className="text-foreground">
                            <Menu className="h-5 w-5" />
                            <span className="sr-only">Open menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-72 glass-strong border-l-border/30 p-0">
                        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                        <div className="flex flex-col h-full">
                            {/* Mobile header */}
                            <div className="flex items-center justify-between px-6 py-4 border-b border-border/30">
                                <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
                                    <Atom className="h-6 w-6 text-primary" />
                                    <span className="font-bold gradient-text">Science Club</span>
                                </Link>
                            </div>

                            {/* Mobile links */}
                            <div className="flex flex-col gap-1 p-4 flex-1">
                                {navLinks.map((link) => {
                                    const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
                                    return (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            onClick={() => setOpen(false)}
                                            className={`px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${isActive
                                                    ? 'bg-primary/15 text-primary glow-sm'
                                                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
                                                }`}
                                        >
                                            {link.label}
                                        </Link>
                                    );
                                })}
                            </div>

                            {/* Mobile CTA */}
                            <div className="p-4 border-t border-border/30">
                                <Button asChild className="w-full rounded-xl bg-gradient-to-r from-primary to-chart-2 glow-sm">
                                    <Link href="/contact" onClick={() => setOpen(false)}>
                                        Send Feedback
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </nav>
    );
}
