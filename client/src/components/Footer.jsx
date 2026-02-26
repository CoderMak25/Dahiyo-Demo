function Footer({ openModal }) {
    return (
        <footer className="relative px-4 py-16" style={{ background: '#1A0F0A' }}>
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <a href="#home" className="font-chewy text-3xl tracking-tighter" style={{ color: '#FF7F00' }}>
                            dahiyo
                        </a>
                        <p className="font-fredoka text-sm mt-4" style={{ lineHeight: 1.8, color: 'rgba(255,255,255,0.3)' }}>
                            Premium frozen yogurt, handcrafted daily in Virar with love and the freshest ingredients.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-fredoka font-medium text-sm mb-5" style={{ color: 'rgba(255,255,255,0.7)' }}>Explore</h4>
                        <ul className="space-y-3">
                            {[
                                { name: 'Home', href: '#home' },
                                { name: 'Our Story', href: '#story' },
                                { name: 'Menu', href: '#menu' },
                                { name: 'Visit Us', href: '#visit' }
                            ].map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="font-fredoka text-sm transition-colors hover:text-orange-400"
                                        style={{ color: 'rgba(255,255,255,0.35)' }}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Flavors */}
                    <div>
                        <h4 className="font-fredoka font-medium text-sm mb-5" style={{ color: 'rgba(255,255,255,0.7)' }}>Popular</h4>
                        <ul className="space-y-3">
                            {[
                                { name: 'Mango Paradise', key: 'mango' },
                                { name: 'Berry Bliss', key: 'berry' },
                                { name: 'Matcha Zen', key: 'matcha' },
                                { name: 'Classic Tart', key: 'classic' }
                            ].map((flavor) => (
                                <li key={flavor.key}>
                                    <span
                                        className="font-fredoka text-sm cursor-pointer transition-colors hover:text-orange-400"
                                        style={{ color: 'rgba(255,255,255,0.35)' }}
                                        onClick={() => openModal && openModal(flavor.key)}
                                    >
                                        {flavor.name}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-fredoka font-medium text-sm mb-5" style={{ color: 'rgba(255,255,255,0.7)' }}>Contact</h4>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="tel:+919876543210"
                                    className="font-fredoka text-sm transition-colors hover:text-orange-400 flex items-center gap-2"
                                    style={{ color: 'rgba(255,255,255,0.35)' }}
                                >
                                    <iconify-icon icon="solar:phone-linear" width="14" style={{ color: 'rgba(255,127,0,0.6)' }}></iconify-icon>
                                    +91 98765 43210
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:hello@dahiyo.in"
                                    className="font-fredoka text-sm transition-colors hover:text-orange-400 flex items-center gap-2"
                                    style={{ color: 'rgba(255,255,255,0.35)' }}
                                >
                                    <iconify-icon icon="solar:letter-linear" width="14" style={{ color: 'rgba(255,127,0,0.6)' }}></iconify-icon>
                                    hello@dahiyo.in
                                </a>
                            </li>
                            <li>
                                <span
                                    className="font-fredoka text-sm flex items-center gap-2"
                                    style={{ color: 'rgba(255,255,255,0.35)' }}
                                >
                                    <iconify-icon icon="solar:clock-circle-linear" width="14" style={{ color: 'rgba(255,127,0,0.6)' }}></iconify-icon>
                                    Daily 11AM – 11PM
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div
                    className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
                    style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                >
                    <p className="font-fredoka text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
                        © 2025 Dahiyo. All rights reserved. Crafted in Virar.
                    </p>
                    <p className="font-fredoka text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
                        Made with 🧡 and real fruit
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
