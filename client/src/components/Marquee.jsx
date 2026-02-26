function Marquee({ reverse = false }) {
    const text = reverse
        ? "SWIRL IT \u00A0✦\u00A0 TASTE THE JOY \u00A0✦\u00A0 VIRAR'S FAVORITE \u00A0✦\u00A0 COME SAY HI \u00A0✦\u00A0 OPEN DAILY 11-11 \u00A0✦\u00A0 WALK IN ANYTIME \u00A0✦\u00A0"
        : "HANDCRAFTED IN VIRAR \u00A0✦\u00A0 NO ARTIFICIAL FLAVORS \u00A0✦\u00A0 REAL FRUIT \u00A0✦\u00A0 PROBIOTIC RICH \u00A0✦\u00A0 MADE FRESH DAILY \u00A0✦\u00A0 PLANT BASED OPTIONS \u00A0✦\u00A0 GLUTEN FREE \u00A0✦\u00A0";

    const style = reverse
        ? {
            background: 'linear-gradient(90deg,#FF7F00,#FF5500,#FF7F00)',
            transform: 'rotate(1deg) scale(1.05)',
            zIndex: 20
        }
        : {
            background: 'linear-gradient(90deg,#FFE0A0,#FFD080,#FFE0A0)',
            transform: 'rotate(-1.2deg) scale(1.05)',
            zIndex: 20
        };

    return (
        <div className="relative py-4 overflow-hidden" style={style}>
            <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}>
                {[1, 2, 3].map((i) => (
                    <span
                        key={i}
                        className={`font-chewy text-lg md:text-xl tracking-tight whitespace-nowrap px-4 ${reverse ? 'text-white/80' : ''
                            }`}
                        style={{ color: reverse ? undefined : '#FF7F00' }}
                    >
                        {text}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default Marquee;
