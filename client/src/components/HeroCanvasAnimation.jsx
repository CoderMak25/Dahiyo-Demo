import { useRef, useEffect, useState, useCallback } from 'react';

const TOTAL_FRAMES = 192;
const FRAME_PATH = '/scroll-images/ezgif-frame-';

function HeroCanvasAnimation() {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const [images, setImages] = useState([]);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);
    const [currentFrame, setCurrentFrame] = useState(0);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    // Preload all images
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

            // Load in batches
            const batchSize = 20;
            for (let i = 0; i < TOTAL_FRAMES; i += batchSize) {
                const batch = [];
                for (let j = i; j < Math.min(i + batchSize, TOTAL_FRAMES); j++) {
                    batch.push(loadImage(j));
                }
                const results = await Promise.all(batch);
                loadedImages.push(...results);
            }

            setImages(loadedImages.filter(img => img !== null));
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

    // Render frame on canvas - COVER FIT
    const renderFrame = useCallback((index) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!ctx || !images[index]) return;

        const img = images[index];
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

    // Handle scroll - animate frames
    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current || !images.length) return;

            const scrollTop = window.scrollY;
            const containerTop = containerRef.current.offsetTop;
            const scrollableHeight = containerRef.current.offsetHeight - window.innerHeight;
            const scrolledWithinSection = scrollTop - containerTop;
            const progress = Math.max(0, Math.min(1, scrolledWithinSection / scrollableHeight));
            const frameIdx = Math.min(Math.floor(progress * TOTAL_FRAMES), TOTAL_FRAMES - 1);

            if (frameIdx !== currentFrame && frameIdx >= 0 && frameIdx < images.length) {
                setCurrentFrame(frameIdx);
                renderFrame(frameIdx);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, [currentFrame, images, renderFrame]);

    // Initial render
    useEffect(() => {
        if (isLoaded && images.length > 0) {
            renderFrame(0);
        }
    }, [isLoaded, images, renderFrame]);

    return (
        <section ref={containerRef} className="relative" style={{ height: '400vh' }}>
            {/* Loading Screen */}
            {!isLoaded && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center" style={{ background: '#FFF5E6' }}>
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

            {/* Sticky Canvas */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    width={dimensions.width}
                    height={dimensions.height}
                    className="absolute inset-0 w-full h-full"
                    style={{ background: '#FFF5E6' }}
                />
            </div>
        </section>
    );
}

export default HeroCanvasAnimation;
