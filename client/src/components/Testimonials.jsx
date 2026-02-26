import { useEffect, useRef } from 'react';

const reviews = [
    {
        text: "The mango swirl here is genuinely the best frozen yogurt I've tasted. Nothing artificial — you can taste the real fruit. My kids refuse to go anywhere else now.",
        name: 'Sneha M.',
        location: 'Virar West',
        initial: 'S',
        gradient: 'linear-gradient(135deg,#FF7F00,#FF5500)'
    },
    {
        text: "Finally a place in Virar that serves quality frozen yogurt. The ambiance is amazing, the staff is super friendly, and the matcha flavor is absolutely insane.",
        name: 'Rahul T.',
        location: 'Global City',
        initial: 'R',
        gradient: 'linear-gradient(135deg,#E64A00,#FF7F00)'
    },
    {
        text: "Went for the açaí bowl and I'm already planning my next visit. It's so refreshing, you can tell everything is fresh. The whole Global City area needed this spot.",
        name: 'Ananya P.',
        location: 'Virar East',
        initial: 'A',
        gradient: 'linear-gradient(135deg,#FF9933,#FF7F00)'
    }
];

function Testimonials() {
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
        <section
            ref={sectionRef}
            className="relative py-24 md:py-32 px-4 overflow-hidden"
            style={{ background: 'linear-gradient(180deg, #FFF5E6 0%, #FFFAF2 50%, #FFF5E6 100%)' }}
        >
            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <span
                        className="fade-up font-fredoka font-medium text-xs tracking-widest uppercase mb-4 block section-label"
                        style={{ color: 'rgba(255,127,0,0.7)' }}
                    >
                        What People Say
                    </span>
                    <h2
                        className="fade-up delay-1 font-chewy tracking-tight gradient-text"
                        style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)' }}
                    >
                        Word on the Street
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {reviews.map((review, index) => (
                        <div
                            key={review.name}
                            className={`fade-up delay-${index + 2} glass-strong rounded-3xl p-7 transition-all duration-400 hover:shadow-xl hover:-translate-y-1`}
                            style={{ border: '1px solid rgba(255,127,0,0.06)' }}
                        >
                            <div className="flex items-center gap-0.5 mb-5">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <iconify-icon key={i} icon="solar:star-bold" width="15" style={{ color: '#FF7F00' }}></iconify-icon>
                                ))}
                            </div>
                            <p
                                className="font-fredoka text-sm mb-6"
                                style={{ lineHeight: 1.9, color: 'rgba(26,15,10,0.6)' }}
                            >
                                "{review.text}"
                            </p>
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center font-chewy text-sm text-white"
                                    style={{ background: review.gradient }}
                                >
                                    {review.initial}
                                </div>
                                <div>
                                    <p className="font-fredoka font-medium text-sm" style={{ color: '#1A0F0A' }}>{review.name}</p>
                                    <p className="font-fredoka text-xs" style={{ color: 'rgba(26,15,10,0.3)' }}>{review.location}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
