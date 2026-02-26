import { useEffect, useRef } from 'react';

const values = [
    {
        icon: 'solar:leaf-linear',
        title: 'Real Ingredients',
        description: 'No artificial colors, flavors, or preservatives. We source fresh from local farms and bring it to your cup the same day.'
    },
    {
        icon: 'solar:heart-pulse-linear',
        title: 'Gut-Friendly',
        description: 'Every cup is packed with live probiotic cultures. A dessert that actually loves your gut back. Indulge without the guilt.'
    },
    {
        icon: 'solar:hand-stars-linear',
        title: 'Crafted by Hand',
        description: 'Every batch is made in small quantities to ensure the creamiest texture and the most vibrant flavors. Quality over everything.'
    }
];

const stats = [
    { value: '24', label: 'Unique Flavors' },
    { value: '2K+', label: 'Happy Customers' },
    { value: '4.9', label: 'Google Rating' }
];

function StorySection() {
    const sectionRef = useRef(null);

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

    return (
        <section id="story" ref={sectionRef} className="story-bg relative py-24 md:py-32 px-4 overflow-hidden">
            {/* Background blob */}
            <div
                className="blob"
                style={{
                    width: '350px',
                    height: '350px',
                    background: 'radial-gradient(circle,rgba(255,127,0,0.08),transparent 70%)',
                    top: '10%',
                    left: '-5%'
                }}
            />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span
                        className="fade-up font-fredoka font-medium text-xs tracking-widest uppercase mb-4 block section-label"
                        style={{ color: 'rgba(255,127,0,0.7)' }}
                    >
                        Our Story
                    </span>
                    <h2
                        className="fade-up delay-1 font-chewy tracking-tight gradient-text"
                        style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)' }}
                    >
                        Born From a Simple Craving
                    </h2>
                    <p
                        className="fade-up delay-2 font-fredoka text-sm md:text-base max-w-2xl mx-auto mt-4"
                        style={{ lineHeight: 1.8, color: 'rgba(26,15,10,0.45)' }}
                    >
                        What started as a search for the perfect frozen treat became Dahiyo — a place where every swirl tells a story of fresh ingredients, honest flavors, and pure happiness.
                    </p>
                </div>

                {/* Story Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
                    {values.map((value, index) => (
                        <div
                            key={value.title}
                            className={`fade-up delay-${index + 3} glass-strong rounded-3xl p-8 md:p-10 text-center group hover:shadow-xl transition-all duration-500`}
                            style={{ border: '1px solid rgba(255,127,0,0.08)' }}
                        >
                            <div
                                className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                                style={{ background: 'linear-gradient(135deg, rgba(255,127,0,0.12) 0%, rgba(255,127,0,0.04) 100%)' }}
                            >
                                <iconify-icon icon={value.icon} width="30" style={{ color: '#FF7F00' }}></iconify-icon>
                            </div>
                            <h3 className="font-chewy text-xl tracking-tight mb-3" style={{ color: '#1A0F0A' }}>
                                {value.title}
                            </h3>
                            <p className="font-fredoka text-sm" style={{ lineHeight: 1.8, color: 'rgba(26,15,10,0.45)' }}>
                                {value.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Counter row */}
                <div className="grid grid-cols-3 gap-4 mt-12 max-w-2xl mx-auto">
                    {stats.map((stat, index) => (
                        <div key={stat.label} className={`fade-up delay-${index + 6} text-center`}>
                            <span
                                className="font-chewy tracking-tight block"
                                style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: '#FF7F00' }}
                            >
                                {stat.value}
                            </span>
                            <p className="font-fredoka text-xs" style={{ color: 'rgba(26,15,10,0.35)' }}>
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default StorySection;
