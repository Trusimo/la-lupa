import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type KeyboardEvent,
    type MouseEvent,
    type TouchEvent,
} from 'react';

type ImageCarouselProps = {
    images: string[];
    interval?: number;
};

type Dir = 'none' | 'next' | 'prev';

const pad = (n: number) => String(n).padStart(2, '0');

function ImageCarousel({ images, interval = 5000 }: ImageCarouselProps) {
    const total = images.length;

    const [state, setState] = useState<{ current: number; prev: number; dir: Dir }>({
        current: 0,
        prev: -1,
        dir: 'none',
    });
    const [isVisible, setIsVisible] = useState(false);
    // chi ha disattivato le animazioni nel sistema: niente autoplay
    const [reduced] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    const rootRef = useRef<HTMLDivElement>(null);
    const touchX = useRef<number | null>(null);

    // parte solo quando il carosello entra nello schermo
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.2 }
        );

        if (rootRef.current) observer.observe(rootRef.current);
        return () => observer.disconnect();
    }, []);

    const step = (delta: 1 | -1) => {
        if (total < 2) return;
        setState((s) => ({
            current: (s.current + delta + total) % total,
            prev: s.current,
            dir: delta === 1 ? 'next' : 'prev',
        }));
    };

    const goTo = (target: number) =>
        setState((s) =>
            target === s.current
                ? s
                : { current: target, prev: s.current, dir: target > s.current ? 'next' : 'prev' }
        );

    // effetto "luce" + parallasse che seguono il mouse
    const handleMove = (e: MouseEvent<HTMLDivElement>) => {
        const el = rootRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        el.style.setProperty('--px', ((x - 0.5) * 2).toFixed(3));
        el.style.setProperty('--py', ((y - 0.5) * 2).toFixed(3));
    };

    const handleLeave = () => {
        const el = rootRef.current;
        if (!el) return;
        el.style.setProperty('--px', '0');
        el.style.setProperty('--py', '0');
    };

    const handleKey = (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
    };

    const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
        touchX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
        if (touchX.current === null) return;
        const diff = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(diff) > 40) step(diff < 0 ? 1 : -1);
        touchX.current = null;
    };

    const running = isVisible && !reduced && total > 1;

    return (
        <div
            ref={rootRef}
            className={`lc reveal-carousel ${isVisible ? 'is-visible' : ''}`}
            style={{ '--interval': `${interval}ms` } as CSSProperties}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="I nostri piatti"
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            onKeyDown={handleKey}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            <div className="lc-stage">
                <div className="lc-parallax">
                    {images.map((image, index) => {
                        let cls = 'lc-img';
                        if (index === state.current) cls += ` active dir-${state.dir}`;
                        else if (index === state.prev) cls += ' leaving';

                        return (
                            <img
                                key={index}
                                src={image}
                                alt={`Piatto ${index + 1}`}
                                className={cls}
                                draggable={false}
                            />
                        );
                    })}
                </div>

                <div className="lc-vignette" />

                {/* linea rossa che accompagna il cambio foto */}
                {state.dir !== 'none' && (
                    <span key={state.current} className={`lc-sweep ${state.dir}`} />
                )}

                <div className="lc-glare" />

                {total > 1 && (
                    <>
                        <button className="lc-arrow prev" onClick={() => step(-1)} aria-label="Foto precedente">
                            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="15 18 9 12 15 6" />
                            </svg>
                        </button>
                        <button className="lc-arrow next" onClick={() => step(1)} aria-label="Foto successiva">
                            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </button>
                    </>
                )}

                <div className="lc-ui">
                    <div className="lc-count" aria-hidden="true">
                        <span className="lc-num-wrap">
                            <span key={state.current} className="lc-num">
                                {pad(state.current + 1)}
                            </span>
                        </span>
                        <span className="lc-sep" />
                        <span className="lc-total">{pad(total)}</span>
                    </div>

                    {total > 1 && (
                        <div className="lc-bars">
                            {images.map((_, index) => {
                                const isActive = index === state.current;
                                return (
                                    <button
                                        key={index}
                                        className={`lc-bar ${isActive ? 'active' : ''} ${index < state.current ? 'done' : ''}`}
                                        onClick={() => goTo(index)}
                                        aria-label={`Vai alla foto ${index + 1}`}
                                    >
                                        <span
                                            className={`lc-fill ${isActive && running ? 'running' : ''}`}
                                            // l'autoplay è guidato dalla barra: quando finisce, si passa alla foto dopo
                                            onAnimationEnd={isActive && running ? () => step(1) : undefined}
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ImageCarousel;