import { useState, useEffect } from 'react';

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Our Story', href: '#story' },
    { name: 'Menu', href: '#menu' },
    { name: 'Visit Us', href: '#visit' }
];

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
        document.body.style.overflow = '';
    };

    const openMobileMenu = () => {
        setIsMobileMenuOpen(true);
        document.body.style.overflow = 'hidden';
    };

    return (
        <>
            {/* Floating Navbar */}
            <nav style={{ position: 'fixed', top: '20px', left: '50%', transform: 'translateX(-50%)', zIndex: 1000, width: 'auto', maxWidth: '94%' }}>
                <div
                    className="glass-strong rounded-full px-4 py-2.5 md:px-8 md:py-3 flex items-center justify-between gap-4 md:gap-12 transition-all duration-500"
                    style={{
                        boxShadow: isScrolled
                            ? '0 8px 40px rgba(0,0,0,0.1), 0 0 0 1px rgba(255,255,255,0.5)'
                            : '0 8px 32px rgba(0,0,0,0.06)',
                        background: isScrolled ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.55)'
                    }}
                >
                    {/* Logo */}
                    <a href="#home" className="font-chewy text-2xl tracking-tighter flex-shrink-0" style={{ color: '#FF7F00' }}>
                        dahiyo
                    </a>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="nav-link font-fredoka font-medium text-sm"
                                style={{ color: '#1A0F0A' }}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* CTA */}
                    <a
                        href="https://maps.google.com/?q=Global+City+Virar"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glow-btn text-white font-fredoka font-medium text-sm px-5 py-2 md:px-6 md:py-2.5 rounded-full hidden sm:inline-flex items-center gap-2"
                    >
                        <iconify-icon icon="solar:map-arrow-right-linear" width="18"></iconify-icon>
                        Get Directions
                    </a>

                    {/* Mobile Hamburger */}
                    <button
                        className="md:hidden p-2 rounded-full hover:bg-white/40 transition-colors"
                        onClick={openMobileMenu}
                    >
                        <iconify-icon icon="solar:hamburger-menu-linear" width="22" style={{ color: '#1A0F0A' }}></iconify-icon>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`mobile-menu fixed inset-0 z-[1001] glass-dark flex flex-col items-center justify-center gap-6 ${isMobileMenuOpen ? 'open' : ''}`}>
                <button
                    className="absolute top-6 right-6 w-10 h-10 rounded-full glass flex items-center justify-center"
                    onClick={closeMobileMenu}
                >
                    <iconify-icon icon="solar:close-circle-linear" width="24" style={{ color: 'white' }}></iconify-icon>
                </button>

                {navLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.href}
                        className="font-chewy text-3xl text-white/90 hover:text-orange-400 transition-colors tracking-tight"
                        onClick={closeMobileMenu}
                    >
                        {link.name}
                    </a>
                ))}

                <div className="mt-6">
                    <a
                        href="https://maps.google.com/?q=Global+City+Virar"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glow-btn text-white font-fredoka font-medium text-base px-8 py-3 rounded-full inline-flex items-center gap-2"
                    >
                        <iconify-icon icon="solar:map-arrow-right-linear" width="20"></iconify-icon>
                        Get Directions
                    </a>
                </div>
            </div>
        </>
    );
}

export default Navbar;
