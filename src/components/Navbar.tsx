import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [location]);

    return (
        <nav
            id="main-navbar"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-slate-900/5 border-b border-slate-100'
                : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group" id="navbar-logo">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-serif font-bold text-lg transition-all duration-300 ${scrolled ? 'bg-navy text-white' : 'bg-white text-navy'
                            } group-hover:scale-105`}>
                            A
                        </div>
                        <div className="flex flex-col">
                            <span className={`font-serif font-bold text-lg leading-tight transition-colors duration-300 ${scrolled ? 'text-navy' : 'text-white'
                                }`}>
                                Aspire
                            </span>
                            <span className={`text-[10px] font-medium tracking-[0.2em] uppercase transition-colors duration-300 ${scrolled ? 'text-slate-500' : 'text-white/70'
                                }`}>
                                Business Planning
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.to;
                            return (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    id={`nav-link-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                                    className={`relative px-5 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ${isActive
                                        ? scrolled
                                            ? 'text-accent bg-accent/5'
                                            : 'text-white bg-white/15'
                                        : scrolled
                                            ? 'text-slate-600 hover:text-navy hover:bg-slate-50'
                                            : 'text-white/80 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    {link.label}
                                    {isActive && (
                                        <span className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full ${scrolled ? 'bg-accent' : 'bg-white'
                                            }`} />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* CTA Button */}
                    <Link
                        to="/contact"
                        id="nav-cta-button"
                        className={`hidden md:inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 group ${scrolled
                            ? 'bg-navy text-white hover:bg-navy-light shadow-lg shadow-navy/20 hover:shadow-xl hover:shadow-navy/30'
                            : 'bg-white text-navy hover:bg-white/90 shadow-lg shadow-black/10'
                            }`}
                    >
                        Get Started
                        <ChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        id="mobile-menu-toggle"
                        className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-navy hover:bg-slate-100' : 'text-white hover:bg-white/10'
                            }`}
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            <div
                className={`md:hidden fixed inset-x-0 top-20 z-40 overflow-hidden transition-all duration-400 ease-in-out ${mobileOpen ? 'max-h-96 opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-4'
                    }`}
            >
                <div className="bg-white/95 backdrop-blur-md border-y border-slate-100 shadow-2xl px-6 py-6 space-y-2">
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.to;
                        return (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all ${isActive
                                    ? 'text-accent bg-accent/5'
                                    : 'text-slate-600 hover:text-navy hover:bg-slate-50'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                    <div className="pt-4">
                        <Link
                            to="/contact"
                            className="flex items-center justify-center gap-2 px-6 py-4 bg-navy text-white text-sm font-bold rounded-xl hover:bg-navy-light transition-all shadow-lg shadow-navy/20"
                        >
                            Get Started
                            <ChevronRight size={16} />
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
