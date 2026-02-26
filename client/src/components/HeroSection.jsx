import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useSpring, useVelocity, useTransform, useMotionValue } from 'framer-motion';

// All 192 frames (index 0-191)
const TOTAL_FRAMES = 192;
const FRAME_PATH = '/frames/ezgif-frame-';

function HeroSection() {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const [images, setImages] = useState([]);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
    const [animationComplete, setAnimationComplete] = useState(false);
    const progressRef = useRef(0);
    const lastTouchYRef = useRef(null);

    // Motion value for scroll progress (0 to 1)
    const scrollProgress = useMotionValue(0);

    // Physics-based spring for smooth animation
    const smoothProgress = useSpring(scrollProgress, {
        stiffness: 50,
        damping: 20,
        restDelta: 0.0001
    });

    // Anti-gravity effect
    const scrollVelocity = useVelocity(smoothProgress);
    const floatY = useTransform(scrollVelocity, [-0.05, 0, 0.05], [10, 0, -10]);

    // Preload all frames
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages = [];
            let loaded = 0;

            const loadImage = (index) => {
                return new Promise((resolve) => {
                    const img = new Image();
                    const frameNum = String(index + 1).padStart(3, '0');
                    img.src = `${FRAME_PATH}${frameNum}.jpg`;
                    img.onload = () => {
                        loaded++;
                        setLoadingProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
                        resolve(img);
                    };
                    img.onerror = () => {
                        loaded++;
                        setLoadingProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
                        resolve(null);
                    };
                });
            };

            const batchSize = 24;
            for (let i = 0; i < TOTAL_FRAMES; i += batchSize) {
                const batch = [];
                for (let j = i; j < Math.min(i + batchSize, TOTAL_FRAMES); j++) {
                    batch.push(loadImage(j));
                }
                const results = await Promise.all(batch);
                loadedImages.push(...results);
            }

            const validImages = loadedImages.filter(img => img !== null);
            setImages(validImages);
            setIsLoaded(true);
        };

        loadImages();
    }, []);

    // Handle window resize
    useEffect(() => {
        const handleResize = () => {
            setDimensions({ width: window.innerWidth, height: window.innerHeight });
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Canvas rendering with COVER fit
    const renderFrame = useCallback((index) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');

        const safeIndex = Math.max(0, Math.min(index, images.length - 1));

        if (!ctx || !images[safeIndex]) return;

        const img = images[safeIndex];
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const imgRatio = img.width / img.height;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;
        if (imgRatio > canvasRatio) {
            drawHeight = canvasHeight;
            drawWidth = canvasHeight * imgRatio;
            offsetX = (canvasWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = canvasWidth;
            drawHeight = canvasWidth / imgRatio;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }, [images]);

    // Subscribe to smooth progress for frame rendering
    useEffect(() => {
        if (!isLoaded || images.length === 0) return;

        const unsubscribe = smoothProgress.on("change", (value) => {
            const frameIndex = Math.min(
                Math.max(0, Math.floor(value * (TOTAL_FRAMES - 1))),
                TOTAL_FRAMES - 1
            );
            renderFrame(frameIndex);
        });

        renderFrame(0);
        return () => unsubscribe();
    }, [smoothProgress, images, isLoaded, renderFrame]);

    // Check if hero section is in viewport
    const isHeroVisible = useCallback(() => {
        const container = containerRef.current;
        if (!container) return false;
        const rect = container.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < window.innerHeight;
    }, []);

    // SCROLL CONTROL - Only intercept when hero is visible, never block navigation
    useEffect(() => {
        if (!isLoaded) return;

        const sensitivity = 0.0008;

        const handleWheel = (e) => {
            // If hero is not visible or animation is done, allow normal scrolling
            if (!isHeroVisible()) return;

            // Animation complete - allow normal scrolling
            if (animationComplete) {
                // If at top and scrolling up, re-enter animation
                if (window.scrollY <= 0 && e.deltaY < 0) {
                    if (e.cancelable) e.preventDefault();
                    setAnimationComplete(false);
                    progressRef.current = 1; // Start from end
                    scrollProgress.set(1);
                }
                return; // Allow normal scroll otherwise
            }

            // Animation in progress - capture scroll
            if (e.cancelable) e.preventDefault();

            progressRef.current += e.deltaY * sensitivity;
            progressRef.current = Math.max(0, Math.min(1, progressRef.current));
            scrollProgress.set(progressRef.current);

            // Check if animation complete
            if (progressRef.current >= 0.99 && e.deltaY > 0) {
                setAnimationComplete(true);
            }
        };

        // Touch handling
        const handleTouchStart = (e) => {
            lastTouchYRef.current = e.touches[0].clientY;
        };

        const handleTouchMove = (e) => {
            const touchY = e.touches[0].clientY;

            // Prevent massive scroll jumps if touchmove fires before touchstart after a re-render
            if (lastTouchYRef.current === null) {
                lastTouchYRef.current = touchY;
            }

            const deltaY = lastTouchYRef.current - touchY;
            lastTouchYRef.current = touchY;

            // If hero is not visible, allow normal touch scroll
            if (!isHeroVisible()) return;

            if (animationComplete) {
                if (window.scrollY <= 0 && deltaY < 0) {
                    if (e.cancelable) e.preventDefault();
                    setAnimationComplete(false);
                    progressRef.current = 1;
                    scrollProgress.set(1);
                }
                return;
            }

            if (e.cancelable) e.preventDefault();

            progressRef.current += deltaY * sensitivity * 1.5;
            progressRef.current = Math.max(0, Math.min(1, progressRef.current));
            scrollProgress.set(progressRef.current);

            if (progressRef.current >= 0.99 && deltaY > 0) {
                setAnimationComplete(true);
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        window.addEventListener('touchstart', handleTouchStart, { passive: true });
        window.addEventListener('touchmove', handleTouchMove, { passive: false });

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('touchstart', handleTouchStart);
            window.removeEventListener('touchmove', handleTouchMove);
        };
    }, [isLoaded, animationComplete, scrollProgress, isHeroVisible]);

    // Allow navigation clicks to bypass the pin at any time
    useEffect(() => {
        const handleNavClick = () => {
            // When a nav link is clicked, immediately release the pin
            setAnimationComplete(true);
        };

        // Listen for hash changes (anchor links like #menu, #about, #visit)
        window.addEventListener('hashchange', handleNavClick);
        return () => window.removeEventListener('hashchange', handleNavClick);
    }, []);

    // Trigger fade-up animations
    useEffect(() => {
        if (isLoaded) {
            setTimeout(() => {
                const elements = containerRef.current?.querySelectorAll('.fade-up');
                elements?.forEach(el => el.classList.add('visible'));
            }, 100);
        }
    }, [isLoaded]);

    return (
        <>
            {/* Loading Screen */}
            {!isLoaded && (
                <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center" style={{ background: '#FFF5E6' }}>
                    <div className="text-center">
                        <span className="font-chewy text-5xl tracking-tighter" style={{ color: '#FF7F00' }}>dahiyo</span>
                        <h2 className="font-fredoka text-lg mt-4 mb-6" style={{ color: 'rgba(26,15,10,0.6)' }}>Loading Experience...</h2>
                        <div className="w-64 mx-auto rounded-full overflow-hidden" style={{ background: 'rgba(255, 127, 0, 0.1)', height: '8px' }}>
                            <div className="loader-bar" style={{ width: `${loadingProgress}%` }} />
                        </div>
                        <p className="mt-4 font-fredoka font-semibold text-xl" style={{ color: '#FF7F00' }}>{loadingProgress}%</p>
                    </div>
                </div>
            )}

            {/* Hero Section */}
            <section
                id="home"
                ref={containerRef}
                className="w-full"
                style={{
                    height: '100vh',
                    position: animationComplete ? 'relative' : 'fixed',
                    top: 0,
                    left: 0,
                    zIndex: animationComplete ? 1 : 40,
                    touchAction: animationComplete ? 'auto' : 'none'
                }}
            >
                {/* Canvas Container */}
                <motion.div
                    className="absolute inset-0 w-full h-full"
                    style={{ y: floatY }}
                >
                    <canvas
                        ref={canvasRef}
                        width={dimensions.width}
                        height={dimensions.height}
                        className="absolute inset-0 w-full h-full"
                    />
                </motion.div>

                {/* Hero Content Overlay */}
                <div
                    className="absolute inset-0 flex items-center overflow-hidden pt-28 pb-20 px-4"
                    style={{ zIndex: 10 }}
                >
                    {/* Ambient Blobs */}
                    <div
                        className="blob float-slow"
                        style={{
                            width: '500px',
                            height: '500px',
                            background: 'radial-gradient(circle,rgba(255,127,0,0.15),transparent 70%)',
                            top: '-10%',
                            left: '-5%',
                            animationDuration: '15s'
                        }}
                    />
                    <div
                        className="blob float-medium"
                        style={{
                            width: '400px',
                            height: '400px',
                            background: 'radial-gradient(circle,rgba(255,180,100,0.12),transparent 70%)',
                            bottom: '5%',
                            right: '-8%',
                            animationDuration: '12s'
                        }}
                    />

                    {/* Watermark */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none" style={{ zIndex: 1 }}>
                        <h2
                            className="font-chewy tracking-tighter leading-none text-center"
                            style={{ fontSize: 'clamp(8rem, 22vw, 28rem)', color: 'rgba(255,127,0,0.04)' }}
                        >
                            SWIRL
                        </h2>
                    </div>

                    <div className="relative z-10 max-w-6xl mx-auto w-full">
                        <div className="text-center lg:text-left max-w-xl">
                            <div className="fade-up delay-1">
                                <span
                                    className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 font-fredoka font-medium text-xs mb-8"
                                    style={{ color: 'rgba(26,15,10,0.6)' }}
                                >
                                    <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#22C55E' }}></span>
                                    Now Open in Virar — Global City
                                </span>
                            </div>

                            <h1
                                className="font-chewy tracking-tight leading-none mb-6 fade-up delay-2"
                                style={{ fontSize: 'clamp(3.2rem, 8vw, 6rem)', color: '#3E2723' }}
                            >
                                Swirls of<br />
                                <span style={{
                                    background: '#ef3838',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text'
                                }}>Happiness</span>
                            </h1>

                            <p
                                className="font-fredoka text-base md:text-lg max-w-md mx-auto lg:mx-0 mb-10 fade-up delay-3"
                                style={{ lineHeight: 1.8, color: 'rgba(26,15,10,0.5)' }}
                            >
                                Handcrafted frozen yogurt made with real fruit, no artificial nonsense. Every swirl is a little moment of joy — come taste it yourself.
                            </p>

                            <div className="flex flex-wrap gap-4 justify-center lg:justify-start fade-up delay-4">
                                <a
                                    href="#menu"
                                    className="glow-btn text-white font-fredoka font-semibold text-base px-8 py-3.5 rounded-full inline-flex items-center gap-2.5"
                                >
                                    Explore Flavors
                                    <iconify-icon icon="solar:arrow-down-linear" width="18"></iconify-icon>
                                </a>
                                <a
                                    href="#visit"
                                    className="outline-btn font-fredoka font-medium text-base px-8 py-3.5 rounded-full inline-flex items-center gap-2.5"
                                    style={{ color: '#1A0F0A' }}
                                >
                                    <iconify-icon icon="solar:map-point-linear" width="18" style={{ color: '#FF7F00' }}></iconify-icon>
                                    Find the Store
                                </a>
                            </div>

                            {/* Social Proof */}
                            <div className="flex items-center gap-6 mt-12 justify-center lg:justify-start fade-up delay-5">
                                <div className="flex -space-x-2">
                                    {['S', 'A', 'R', 'M'].map((letter, i) => (
                                        <div
                                            key={i}
                                            className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center font-chewy text-xs text-white"
                                            style={{
                                                background: [
                                                    'linear-gradient(135deg,#FF7F00,#FF5500)',
                                                    'linear-gradient(135deg,#E64A00,#FF7F00)',
                                                    'linear-gradient(135deg,#FF9933,#FF7F00)',
                                                    'linear-gradient(135deg,#FF5500,#E64A00)'
                                                ][i]
                                            }}
                                        >
                                            {letter}
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <div className="flex items-center gap-1">
                                        {[1, 2, 3, 4, 5].map(i => (
                                            <iconify-icon key={i} icon="solar:star-bold" width="14" style={{ color: '#FF7F00' }}></iconify-icon>
                                        ))}
                                    </div>
                                    <p className="font-fredoka text-xs mt-0.5" style={{ color: 'rgba(26,15,10,0.4)' }}>
                                        Loved by 2,000+ happy customers
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Scroll CTA */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 fade-up delay-6">
                        <span className="font-fredoka text-xs" style={{ color: 'rgba(26,15,10,0.3)' }}>
                            Scroll to explore
                        </span>
                        <div className="w-6 h-10 rounded-full border-2 flex justify-center pt-2" style={{ borderColor: 'rgba(26,15,10,0.15)' }}>
                            <div className="w-1 h-2.5 rounded-full float-medium" style={{ background: 'rgba(255,127,0,0.5)' }}></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Spacer when hero is fixed */}
            {!animationComplete && <div style={{ height: '100vh' }} />}
        </>
    );
}

export default HeroSection;
