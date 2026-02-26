import { useEffect, useRef } from 'react';

function VisitSection() {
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
        <section id="visit" ref={sectionRef} className="map-container relative py-24 md:py-32 px-4 overflow-hidden">
            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <span
                        className="fade-up font-fredoka font-medium text-xs tracking-widest uppercase mb-4 block section-label"
                        style={{ color: 'rgba(255,127,0,0.7)' }}
                    >
                        Visit Us
                    </span>
                    <h2
                        className="fade-up delay-1 font-chewy tracking-tight gradient-text"
                        style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)' }}
                    >
                        Come Say Hello
                    </h2>
                    <p
                        className="fade-up delay-2 font-fredoka text-sm md:text-base max-w-lg mx-auto mt-4"
                        style={{ lineHeight: 1.8, color: 'rgba(26,15,10,0.45)' }}
                    >
                        Walk in anytime. Grab a cup. Stay for a while.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
                    {/* Map Embed */}
                    <div
                        className="lg:col-span-3 fade-up delay-3 rounded-3xl overflow-hidden shadow-xl"
                        style={{ border: '1px solid rgba(255,127,0,0.1)', minHeight: '400px' }}
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.123456789!2d72.81!3d19.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sGlobal+City+Virar!5e0!3m2!1sen!2sin!4v1234567890"
                            width="100%"
                            height="400"
                            style={{ border: 0, filter: 'saturate(0.85) contrast(1.05) brightness(1.02)' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Dahiyo Store Location"
                        />
                    </div>

                    {/* Info Card */}
                    <div className="lg:col-span-2 flex flex-col gap-4">
                        {/* Address Card */}
                        <div
                            className="fade-up delay-4 glass-strong rounded-3xl p-7 visit-card"
                            style={{ border: '1px solid rgba(255,127,0,0.08)' }}
                        >
                            <div className="flex items-start gap-4 mb-5">
                                <div
                                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: 'linear-gradient(135deg,rgba(255,127,0,0.12),rgba(255,127,0,0.04))' }}
                                >
                                    <iconify-icon icon="solar:map-point-linear" width="24" style={{ color: '#FF7F00' }}></iconify-icon>
                                </div>
                                <div>
                                    <h3 className="font-chewy text-lg tracking-tight" style={{ color: '#1A0F0A' }}>Our Store</h3>
                                    <p className="font-fredoka text-sm mt-1" style={{ color: 'rgba(26,15,10,0.5)', lineHeight: 1.7 }}>
                                        Shop No. 73, Avenue M,<br />
                                        Global City, Virar (W)<br />
                                        Maharashtra 401303
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 mb-5">
                                <div
                                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: 'linear-gradient(135deg,rgba(255,127,0,0.12),rgba(255,127,0,0.04))' }}
                                >
                                    <iconify-icon icon="solar:clock-circle-linear" width="24" style={{ color: '#FF7F00' }}></iconify-icon>
                                </div>
                                <div>
                                    <h3 className="font-chewy text-lg tracking-tight" style={{ color: '#1A0F0A' }}>Hours</h3>
                                    <p className="font-fredoka text-sm mt-1" style={{ color: 'rgba(26,15,10,0.5)', lineHeight: 1.7 }}>
                                        Open Daily<br />
                                        <span className="font-medium" style={{ color: '#1A0F0A' }}>11:00 AM — 11:00 PM</span>
                                    </p>
                                    <span
                                        className="inline-flex items-center gap-1.5 mt-2 font-fredoka text-xs font-medium"
                                        style={{ color: '#22C55E' }}
                                    >
                                        <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#22C55E' }}></span>
                                        Open Now
                                    </span>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col gap-3 mt-6">
                                <a
                                    href="https://maps.google.com/?q=Shop+No+73+Avenue+M+Global+City+Virar"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="glow-btn text-white font-fredoka font-medium text-sm py-3 rounded-2xl flex items-center justify-center gap-2.5 w-full"
                                >
                                    <iconify-icon icon="solar:map-arrow-right-linear" width="20"></iconify-icon>
                                    Get Directions
                                </a>
                                <a
                                    href="tel:+919876543210"
                                    className="outline-btn font-fredoka font-medium text-sm py-3 rounded-2xl flex items-center justify-center gap-2.5 w-full"
                                    style={{ color: '#1A0F0A' }}
                                >
                                    <iconify-icon icon="solar:phone-calling-linear" width="20" style={{ color: '#FF7F00' }}></iconify-icon>
                                    Call for Takeaway
                                </a>
                            </div>
                        </div>

                        {/* Social Card */}
                        <div
                            className="fade-up delay-5 glass rounded-3xl p-6 visit-card"
                            style={{ border: '1px solid rgba(255,127,0,0.06)' }}
                        >
                            <p className="font-fredoka font-medium text-sm mb-4" style={{ color: '#1A0F0A' }}>Follow the Swirl</p>
                            <div className="flex gap-3">
                                {[
                                    { icon: 'solar:camera-linear', label: 'Instagram' },
                                    { icon: 'solar:chat-round-dots-linear', label: 'WhatsApp' },
                                    { icon: 'solar:link-round-linear', label: 'Website' },
                                    { icon: 'solar:share-circle-linear', label: 'Share' }
                                ].map((social, i) => (
                                    <a
                                        key={i}
                                        href="#"
                                        className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                                        style={{
                                            background: 'rgba(255,127,0,0.08)',
                                            border: '1px solid rgba(255,127,0,0.1)'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,127,0,0.15)'}
                                        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,127,0,0.08)'}
                                        aria-label={social.label}
                                    >
                                        <iconify-icon icon={social.icon} width="20" style={{ color: '#FF7F00' }}></iconify-icon>
                                    </a>
                                ))}
                            </div>
                            <p className="font-fredoka text-xs mt-3" style={{ color: 'rgba(26,15,10,0.3)' }}>@dahiyo.virar</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default VisitSection;
