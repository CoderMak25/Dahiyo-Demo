import { useEffect, useRef, useState } from 'react';

const flavors = {
    mango: {
        emoji: '🥭',
        title: 'Mango Paradise',
        desc: 'Our signature creation. Creamy Alphonso mango puree swirled into our house-made vanilla bean yogurt base. Topped with fresh mango chunks, a drizzle of raw honey, and toasted coconut flakes. Every bite is pure tropical sunshine.',
        tags: ['Sweet', 'Tropical', 'Creamy', 'Fruity', 'Refreshing'],
        ingredients: 'Fresh yogurt, Alphonso mango puree, vanilla bean, raw honey, toasted coconut, live probiotic cultures.',
        dietary: ['Gluten Free', 'Probiotic', 'No Added Sugar'],
        badge: 'Signature',
        bgGradient: 'linear-gradient(135deg, rgba(255,200,50,0.15), rgba(255,165,0,0.08))'
    },
    berry: {
        emoji: '🍓',
        title: 'Berry Bliss',
        desc: 'A vibrant medley of wild strawberries, raspberries, and blueberries folded into our tangy yogurt base. Finished with a berry compote swirl and crunchy granola clusters for the perfect texture contrast.',
        tags: ['Tangy', 'Sweet', 'Crunchy', 'Fruity', 'Vibrant'],
        ingredients: 'Fresh yogurt, wild strawberries, raspberries, blueberries, berry compote, house-made granola, live probiotic cultures.',
        dietary: ['Gluten Free Option', 'Probiotic', 'Seasonal Berries'],
        badge: 'Popular',
        bgGradient: 'linear-gradient(135deg, rgba(220,38,38,0.1), rgba(255,105,180,0.06))'
    },
    choco: {
        emoji: '🍫',
        title: 'Choco Fudge',
        desc: 'For the chocolate lovers. Rich Belgian dark cocoa swirled into our creamy yogurt base with ribbons of warm fudge sauce. Topped with chocolate shavings and a hint of sea salt for that perfect sweet-salty balance.',
        tags: ['Rich', 'Indulgent', 'Salty-Sweet', 'Decadent', 'Velvety'],
        ingredients: 'Fresh yogurt, Belgian dark cocoa, house-made fudge sauce, chocolate shavings, Himalayan pink salt, live probiotic cultures.',
        dietary: ['Gluten Free', 'Probiotic', 'Indulgent'],
        badge: null,
        bgGradient: 'linear-gradient(135deg, rgba(92,58,30,0.12), rgba(139,69,19,0.06))'
    },
    matcha: {
        emoji: '🍵',
        title: 'Matcha Zen',
        desc: 'Ceremonial-grade Uji matcha from Kyoto whisked into our smooth yogurt base. Delicately earthy with a natural sweetness. Topped with white chocolate pearls and a light dusting of matcha powder.',
        tags: ['Earthy', 'Subtle', 'Smooth', 'Zen', 'Umami'],
        ingredients: 'Fresh yogurt, ceremonial Uji matcha, white chocolate pearls, matcha powder, live probiotic cultures.',
        dietary: ['Gluten Free', 'Probiotic', 'Antioxidant Rich'],
        badge: 'Staff Pick',
        bgGradient: 'linear-gradient(135deg, rgba(34,139,34,0.1), rgba(144,238,144,0.06))'
    },
    acai: {
        emoji: '🫐',
        title: 'Açaí Bowl',
        desc: 'Our superfood powerhouse. Organic açaí berry blended with our probiotic yogurt, topped with fresh banana slices, granola clusters, chia seeds, and a generous drizzle of açaí honey. Fuel your body beautifully.',
        tags: ['Superfood', 'Energizing', 'Crunchy', 'Antioxidant', 'Fresh'],
        ingredients: 'Fresh yogurt, organic açaí puree, banana, house-made granola, chia seeds, açaí honey, live probiotic cultures.',
        dietary: ['Gluten Free Option', 'Probiotic', 'Superfood'],
        badge: 'Healthy Choice',
        bgGradient: 'linear-gradient(135deg, rgba(75,0,130,0.1), rgba(138,43,226,0.05))'
    },
    passion: {
        emoji: '🌅',
        title: 'Passion Fruit Sunset',
        desc: 'Limited edition magic. Fresh passion fruit pulp layered with citrus-infused yogurt, topped with candied orange zest and edible flowers. A tropical sunset in every spoonful. Available this month only.',
        tags: ['Tropical', 'Citrusy', 'Exotic', 'Floral', 'Limited'],
        ingredients: 'Fresh yogurt, passion fruit pulp, citrus zest, candied orange, edible flowers, live probiotic cultures.',
        dietary: ['Gluten Free', 'Limited Edition', 'Seasonal'],
        badge: 'Limited Edition',
        bgGradient: 'linear-gradient(135deg, rgba(255,127,0,0.15), rgba(255,69,0,0.08))'
    },
    lemon: {
        emoji: '🍋',
        title: 'Lemon Sorbet',
        desc: 'Bright, zesty, and impossibly refreshing. Fresh Meyer lemon juice churned into a light sorbet base with our yogurt. Finished with lemon zest curls and a touch of mint. The perfect palate cleanser.',
        tags: ['Zesty', 'Refreshing', 'Light', 'Citrusy', 'Clean'],
        ingredients: 'Fresh yogurt, Meyer lemon juice, lemon zest, fresh mint, live probiotic cultures.',
        dietary: ['Dairy Light', 'Probiotic', 'Low Calorie'],
        badge: null,
        bgGradient: 'linear-gradient(135deg, rgba(253,224,71,0.15), rgba(250,204,21,0.06))'
    },
    coconut: {
        emoji: '🥥',
        title: 'Coconut Cloud',
        desc: 'Dreamy and tropical. Rich coconut cream blended with our yogurt base, swirled with pandan-infused syrup. Topped with toasted coconut chips and a dusting of freeze-dried pineapple. Close your eyes and drift away.',
        tags: ['Tropical', 'Creamy', 'Dreamy', 'Nutty', 'Aromatic'],
        ingredients: 'Fresh yogurt, coconut cream, pandan syrup, toasted coconut chips, freeze-dried pineapple, live probiotic cultures.',
        dietary: ['Gluten Free', 'Probiotic', 'Plant-Based Option'],
        badge: null,
        bgGradient: 'linear-gradient(135deg, rgba(139,90,43,0.1), rgba(210,180,140,0.06))'
    },
    classic: {
        emoji: '🤍',
        title: 'Classic Tart',
        desc: "Where it all begins. Our original frozen yogurt — perfectly tangy, perfectly smooth. No frills, no fuss. Just exceptional yogurt culture, balanced sweetness, and that unmistakable fresh tart finish. The purist's choice.",
        tags: ['Tangy', 'Pure', 'Classic', 'Smooth', 'Clean'],
        ingredients: 'Fresh yogurt, organic cane sugar, vanilla extract, live probiotic cultures.',
        dietary: ['Gluten Free', 'Probiotic', 'The Original'],
        badge: 'The OG',
        bgGradient: 'linear-gradient(135deg, rgba(255,255,255,0.3), rgba(245,245,245,0.15))'
    },
    pista: {
        emoji: '🟢',
        title: 'Pista Kulfi',
        desc: 'A love letter to Indian desserts. Roasted Rajasthani pistachios ground into our cardamom-scented yogurt base. Topped with saffron strands, crushed pistachios, and rose petals. Desi flavors, frozen yogurt style.',
        tags: ['Desi', 'Nutty', 'Aromatic', 'Cardamom', 'Saffron'],
        ingredients: 'Fresh yogurt, Rajasthani pistachios, green cardamom, Kashmiri saffron, rose petals, live probiotic cultures.',
        dietary: ['Gluten Free', 'Probiotic', 'Indian Inspired'],
        badge: 'Desi Special',
        bgGradient: 'linear-gradient(135deg, rgba(34,139,34,0.08), rgba(144,238,144,0.04))'
    }
};

function MenuSection() {
    const sectionRef = useRef(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedFlavor, setSelectedFlavor] = useState(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
        );

        const elements = sectionRef.current?.querySelectorAll('.fade-up');
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    const openModal = (key) => {
        setSelectedFlavor(flavors[key]);
        setModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setModalOpen(false);
        document.body.style.overflow = '';
    };

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') closeModal();
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, []);

    // 3D tilt effect
    const handleMouseMove = (e, cardRef) => {
        if (!cardRef) return;
        const rect = cardRef.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateX = (y - 0.5) * -8;
        const rotateY = (x - 0.5) * 8;
        const inner = cardRef.querySelector('.card-inner');
        if (inner) {
            inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
        }
    };

    const handleMouseLeave = (cardRef) => {
        if (!cardRef) return;
        const inner = cardRef.querySelector('.card-inner');
        if (inner) {
            inner.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        }
    };

    return (
        <>
            <section id="menu" ref={sectionRef} className="mesh-bg relative py-24 md:py-32 px-4 overflow-hidden">
                {/* Background blob */}
                <div
                    className="blob"
                    style={{
                        width: '400px',
                        height: '400px',
                        background: 'radial-gradient(circle,rgba(255,127,0,0.1),transparent 70%)',
                        top: '20%',
                        right: '-8%'
                    }}
                />

                <div className="max-w-6xl mx-auto relative z-10">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <span
                            className="fade-up font-fredoka font-medium text-xs tracking-widest uppercase mb-4 block section-label"
                            style={{ color: 'rgba(255,127,0,0.7)' }}
                        >
                            The Menu
                        </span>
                        <h2
                            className="fade-up delay-1 font-chewy tracking-tight gradient-text"
                            style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)' }}
                        >
                            Our Flavor Collection
                        </h2>
                        <p
                            className="fade-up delay-2 font-fredoka text-sm md:text-base max-w-lg mx-auto mt-4"
                            style={{ lineHeight: 1.8, color: 'rgba(26,15,10,0.45)' }}
                        >
                            Each flavor is a work of art. Tap any to discover its story.
                        </p>
                    </div>

                    {/* Bento Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-auto">
                        {/* Mango Paradise - Large 2x2 */}
                        <div
                            className="col-span-2 row-span-2 flavor-card fade-up delay-2"
                            onClick={() => openModal('mango')}
                            onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                            onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
                        >
                            <div
                                className="card-inner glass-strong rounded-3xl p-6 md:p-8 h-full flex flex-col justify-between relative overflow-hidden"
                                style={{ minHeight: '400px', border: '1px solid rgba(255,127,0,0.08)' }}
                            >
                                <div className="absolute inset-0 rounded-3xl" style={{ background: 'linear-gradient(135deg, rgba(255,200,50,0.08) 0%, rgba(255,127,0,0.04) 100%)', pointerEvents: 'none' }} />
                                <div className="relative z-10">
                                    <span
                                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-fredoka text-xs font-medium mb-4"
                                        style={{ background: 'rgba(255,127,0,0.1)', color: '#FF7F00', border: '1px solid rgba(255,127,0,0.15)' }}
                                    >
                                        <iconify-icon icon="solar:fire-linear" width="14"></iconify-icon>
                                        Signature
                                    </span>
                                    <h3 className="font-chewy text-2xl md:text-3xl tracking-tight flavor-name" style={{ color: '#1A0F0A' }}>Mango Paradise</h3>
                                    <p className="font-fredoka text-sm mt-2 max-w-xs" style={{ color: 'rgba(26,15,10,0.4)', lineHeight: 1.7 }}>Alphonso mango swirled with vanilla bean yogurt. Our most-loved creation.</p>
                                </div>
                                <div className="absolute top-6 right-6 flavor-emoji" style={{ fontSize: '7rem', opacity: 0.9, filter: 'drop-shadow(0 12px 30px rgba(255,165,0,0.2))' }}>🥭</div>
                                <div className="flavor-overlay absolute inset-0 rounded-3xl flex items-end p-6 md:p-8" style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(26,15,10,0.7) 100%)' }}>
                                    <span className="font-fredoka font-medium text-sm text-white flex items-center gap-2">
                                        <iconify-icon icon="solar:eye-linear" width="18"></iconify-icon>
                                        Tap to discover
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Berry Bliss */}
                        <FlavorCard flavorKey="berry" name="Berry Bliss" emoji="🍓" subtitle="Mixed berry medley" onClick={() => openModal('berry')} delay={3} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />

                        {/* Choco Fudge */}
                        <FlavorCard flavorKey="choco" name="Choco Fudge" emoji="🍫" subtitle="Rich dark cocoa" onClick={() => openModal('choco')} delay={4} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />

                        {/* Matcha Zen */}
                        <FlavorCard flavorKey="matcha" name="Matcha Zen" emoji="🍵" subtitle="Ceremonial grade" onClick={() => openModal('matcha')} delay={5} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />

                        {/* Açaí Bowl */}
                        <FlavorCard flavorKey="acai" name="Açaí Bowl" emoji="🫐" subtitle="Superfood blend" onClick={() => openModal('acai')} delay={6} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />

                        {/* Limited Edition - Wide */}
                        <div
                            className="col-span-2 flavor-card fade-up delay-5"
                            onClick={() => openModal('passion')}
                            onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                            onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
                        >
                            <div
                                className="card-inner rounded-3xl p-6 md:p-8 h-full flex flex-col md:flex-row items-center gap-5 justify-between relative overflow-hidden"
                                style={{ background: 'linear-gradient(135deg, #FF7F00 0%, #FF5500 50%, #E64A00 100%)', minHeight: '160px' }}
                            >
                                <div className="relative z-10">
                                    <span className="font-fredoka text-xs font-medium uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.6)' }}>Limited Edition — This Month Only</span>
                                    <h3 className="font-chewy text-2xl md:text-3xl tracking-tight text-white mt-1 flavor-name">Passion Fruit Sunset</h3>
                                    <p className="font-fredoka text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>A tropical explosion of passion fruit and citrus.</p>
                                </div>
                                <div className="flavor-emoji" style={{ fontSize: '4rem', filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.15))' }}>🌅</div>
                                <div className="flavor-overlay absolute inset-0 rounded-3xl flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.25)' }}>
                                    <span className="font-fredoka font-medium text-sm text-white flex items-center gap-2">
                                        <iconify-icon icon="solar:eye-linear" width="18"></iconify-icon>
                                        Discover this flavor
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Lemon Sorbet */}
                        <FlavorCard flavorKey="lemon" name="Lemon Sorbet" emoji="🍋" subtitle="Tangy & refreshing" onClick={() => openModal('lemon')} delay={6} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />

                        {/* Coconut Cloud */}
                        <FlavorCard flavorKey="coconut" name="Coconut Cloud" emoji="🥥" subtitle="Tropical & creamy" onClick={() => openModal('coconut')} delay={7} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />

                        {/* Classic Tart */}
                        <FlavorCard flavorKey="classic" name="Classic Tart" emoji="🤍" subtitle="The OG frozen yogurt" onClick={() => openModal('classic')} delay={7} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />

                        {/* Pista Kulfi */}
                        <FlavorCard flavorKey="pista" name="Pista Kulfi" emoji="🟢" subtitle="Desi meets frozen" onClick={() => openModal('pista')} delay={8} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} />
                    </div>

                    {/* Bottom text */}
                    <p className="fade-up delay-8 text-center mt-10 font-fredoka text-sm" style={{ color: 'rgba(26,15,10,0.35)' }}>
                        <iconify-icon icon="solar:info-circle-linear" width="16" style={{ verticalAlign: '-3px', marginRight: '4px' }}></iconify-icon>
                        Seasonal flavors rotate monthly. Visit the store for the full experience.
                    </p>
                </div>
            </section>

            {/* Modal */}
            <div
                className={`modal-backdrop fixed inset-0 z-[2000] flex items-center justify-center p-4 ${modalOpen ? 'active' : ''}`}
                onClick={closeModal}
            >
                {selectedFlavor && (
                    <div
                        className="modal-content rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative"
                        style={{ border: '1px solid rgba(255,127,0,0.15)', background: '#FEFEFE', boxShadow: '0 25px 80px rgba(0,0,0,0.12)' }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={closeModal}
                            className="absolute top-5 right-5 w-10 h-10 rounded-full glass flex items-center justify-center z-20 transition-all hover:scale-110 hover:bg-white/60"
                            style={{ backdropFilter: 'blur(12px)' }}
                        >
                            <iconify-icon icon="solar:close-circle-linear" width="22" style={{ color: '#1A0F0A' }}></iconify-icon>
                        </button>

                        <div
                            className="rounded-t-3xl flex items-center justify-center relative overflow-hidden"
                            style={{ minHeight: '220px', background: selectedFlavor.bgGradient }}
                        >
                            <span className="float-medium" style={{ fontSize: '7rem', filter: 'drop-shadow(0 12px 30px rgba(255,127,0,0.15))' }}>
                                {selectedFlavor.emoji}
                            </span>
                            {selectedFlavor.badge && (
                                <span
                                    className="absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-fredoka text-xs font-medium"
                                    style={{ background: 'rgba(255,127,0,0.18)', color: '#C2410C', border: '1px solid rgba(255,127,0,0.3)' }}
                                >
                                    <iconify-icon icon="solar:fire-linear" width="14"></iconify-icon>
                                    {selectedFlavor.badge}
                                </span>
                            )}
                        </div>

                        <div className="p-7 md:p-8">
                            <h3 className="font-chewy text-2xl md:text-3xl tracking-tight" style={{ color: '#1A0F0A' }}>{selectedFlavor.title}</h3>
                            <p className="font-fredoka text-sm mt-3" style={{ lineHeight: 1.8, color: '#374151' }}>{selectedFlavor.desc}</p>

                            <div className="mt-6">
                                <h4 className="font-fredoka font-medium text-xs tracking-widest uppercase mb-3" style={{ color: '#C2410C' }}>Tasting Notes</h4>
                                <div className="flex flex-wrap gap-2">
                                    {selectedFlavor.tags.map((tag) => (
                                        <span key={tag} className="taste-tag rounded-full px-3.5 py-1.5 font-fredoka text-xs font-medium" style={{ color: '#C2410C' }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-6">
                                <h4 className="font-fredoka font-medium text-xs tracking-widest uppercase mb-3" style={{ color: '#C2410C' }}>Ingredients</h4>
                                <p className="font-fredoka text-sm" style={{ lineHeight: 1.8, color: '#4B5563' }}>{selectedFlavor.ingredients}</p>
                            </div>

                            <div className="mt-6 flex flex-wrap gap-3">
                                {selectedFlavor.dietary.map((item) => (
                                    <span key={item} className="inline-flex items-center gap-1.5 font-fredoka text-xs" style={{ color: '#4B5563' }}>
                                        <iconify-icon icon="solar:verified-check-linear" width="14" style={{ color: '#15803D' }}></iconify-icon>
                                        {item}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-8 pt-6" style={{ borderTop: '1px solid rgba(26,15,10,0.1)' }}>
                                <p className="font-fredoka text-xs text-center mb-4" style={{ color: '#6B7280' }}>Available at our Virar store</p>
                                <div className="flex gap-3">
                                    <a href="https://maps.google.com/?q=Shop+No+73+Avenue+M+Global+City+Virar" target="_blank" rel="noopener noreferrer" className="glow-btn text-white font-fredoka font-medium text-sm py-3 rounded-2xl flex items-center justify-center gap-2 flex-1">
                                        <iconify-icon icon="solar:map-arrow-right-linear" width="18"></iconify-icon>
                                        Visit Store
                                    </a>
                                    <a href="tel:+919876543210" className="outline-btn font-fredoka font-medium text-sm py-3 rounded-2xl flex items-center justify-center gap-2 flex-1" style={{ color: '#1A0F0A' }}>
                                        <iconify-icon icon="solar:phone-calling-linear" width="18" style={{ color: '#FF7F00' }}></iconify-icon>
                                        Call Us
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

function FlavorCard({ name, emoji, subtitle, onClick, delay, onMouseMove, onMouseLeave }) {
    return (
        <div
            className={`col-span-1 flavor-card fade-up delay-${delay}`}
            onClick={onClick}
            onMouseMove={(e) => onMouseMove(e, e.currentTarget)}
            onMouseLeave={(e) => onMouseLeave(e.currentTarget)}
        >
            <div
                className="card-inner glass rounded-3xl p-5 h-full flex flex-col justify-between relative overflow-hidden"
                style={{ minHeight: '210px', border: '1px solid rgba(255,127,0,0.06)' }}
            >
                <div className="flavor-emoji text-center mb-3" style={{ fontSize: '3.5rem', filter: 'drop-shadow(0 6px 16px rgba(255,127,0,0.15))' }}>
                    {emoji}
                </div>
                <div className="relative z-10">
                    <h3 className="font-chewy text-lg tracking-tight flavor-name" style={{ color: '#1A0F0A' }}>{name}</h3>
                    <p className="font-fredoka text-xs mt-0.5" style={{ color: 'rgba(26,15,10,0.35)' }}>{subtitle}</p>
                </div>
                <div className="flavor-overlay absolute inset-0 rounded-3xl flex items-center justify-center" style={{ background: 'rgba(26,15,10,0.5)' }}>
                    <iconify-icon icon="solar:eye-linear" width="24" style={{ color: 'white' }}></iconify-icon>
                </div>
            </div>
        </div>
    );
}

export default MenuSection;
