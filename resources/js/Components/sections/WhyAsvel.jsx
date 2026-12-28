import { useEffect, useRef, useState } from 'react';
import { useLang } from '../../i18n';

const CYCLE_MS = 4500;

const ICONS = [
    // Clear pricing & written scope
    (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
            <rect x="9" y="3" width="6" height="4" rx="1" />
            <path d="m9 14 2 2 4-4" />
        </svg>
    ),
    // Direct with founder
    (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 11a4 4 0 0 0-4-4h-1" />
            <path d="M17 15h3a2 2 0 0 1 2 2v1" />
        </svg>
    ),
    // Specialized expertise (WebGIS & AI computer vision)
    (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 12 12 17 22 12" />
            <polyline points="2 17 12 22 22 17" />
        </svg>
    ),
    // Post-handover support
    (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
        </svg>
    ),
];

function InteractiveCard({ item, index, isActive, inView, revealed, paused, onSelect }) {
    const [spot, setSpot] = useState({ x: 50, y: 50, visible: false });

    const handleMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpot({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
            visible: true,
        });
    };

    return (
        <div
            className={`h-full transition-all duration-700 ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: revealed ? '0ms' : `${index * 80}ms` }}
        >
            <button
                type="button"
                onClick={onSelect}
                onMouseEnter={onSelect}
                onFocus={onSelect}
                onMouseMove={handleMove}
                onMouseLeave={() => setSpot(s => ({ ...s, visible: false }))}
                aria-pressed={isActive}
                className={`group relative h-full w-full overflow-hidden text-left rounded-xl border p-6 flex flex-col transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${
                    isActive
                        ? 'bg-surface border-accent/45 -translate-y-1.5 shadow-[0_16px_36px_-22px_rgba(24,24,23,0.22)] dark:shadow-[0_20px_42px_-20px_rgba(0,0,0,0.68)]'
                        : 'bg-surface/65 border-line-soft hover:bg-surface hover:border-line'
                }`}
            >
                {/* Subtle cursor-following surface sheen */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                        opacity: spot.visible ? 1 : 0,
                        background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, rgb(var(--accent) / 0.11), transparent 70%)`,
                    }}
                />

                {/* Animated top progress bar on the active card */}
                <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden" aria-hidden="true">
                    {isActive && (
                        <div
                            key={`${index}-${paused}-${inView}`}
                            className={`h-full bg-accent origin-left ${inView && !paused ? 'why-progress' : 'w-full'}`}
                        />
                    )}
                </div>

                <div className="relative z-10 flex items-center justify-between gap-3 mb-5">
                    <div
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border shrink-0 transition-all duration-300 ${
                            isActive
                                ? 'bg-accent border-accent text-white dark:text-page scale-105'
                                : 'bg-accent/10 border-accent/20 text-accent group-hover:scale-105'
                        }`}
                    >
                        {item.icon}
                    </div>

                    <span
                        className={`text-xs font-semibold tabular-nums transition-colors duration-300 ${
                            isActive ? 'text-accent' : 'text-subtle'
                        }`}
                    >
                        {String(index + 1).padStart(2, '0')}
                    </span>
                </div>

                <h3
                    className={`relative z-10 text-base font-bold leading-snug tracking-tight transition-colors duration-300 ${
                        isActive ? 'text-fg' : 'text-fg/90 group-hover:text-fg'
                    }`}
                >
                    {item.title}
                </h3>

                <p className="relative z-10 mt-2.5 text-sm text-muted leading-relaxed">
                    {item.desc}
                </p>
            </button>
        </div>
    );
}

export default function WhyAsvel({ settings = {} }) {
    const { lang, t } = useLang();
    const ref = useRef(null);
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const [inView, setInView] = useState(false);
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        const section = ref.current;
        if (!section) return;

        const obs = new IntersectionObserver(([entry]) => {
            setInView(entry.isIntersecting);
            if (entry.isIntersecting) setRevealed(true);
        }, { threshold: 0.1 });
        obs.observe(section);

        return () => obs.disconnect();
    }, []);

    const pick = (value, fallback) => (lang === 'id' && value ? value : fallback);

    const title = pick(settings.why_asvel_title, t.whyAsvel.title);
    const items = t.whyAsvel.items.map((fallback, idx) => {
        const n = idx + 1;
        return {
            title: pick(settings[`why_asvel_${n}_title`], fallback.title),
            desc: pick(settings[`why_asvel_${n}_desc`], fallback.desc),
            icon: ICONS[idx],
        };
    });

    useEffect(() => {
        if (!inView || paused) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const timer = setInterval(() => {
            setActive(prev => (prev + 1) % items.length);
        }, CYCLE_MS);
        return () => clearInterval(timer);
    }, [inView, paused, items.length]);

    const step = (dir) => {
        setActive(prev => (prev + dir + items.length) % items.length);
    };

    return (
        <section id="why-asvel" className="py-20 md:py-24 text-fg overflow-hidden" ref={ref}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">

                <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
                    <div className={`max-w-2xl transition-all duration-700 ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                        <div className="inline-flex items-center gap-2 eyebrow mb-3">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                            {t.whyAsvel.eyebrow}
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                            {title}
                        </h2>
                    </div>

                    <div className={`transition-all duration-700 delay-100 flex items-center gap-2 ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                        <span className="mr-1 text-xs font-semibold tabular-nums text-subtle">
                            {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                        </span>
                        <button
                            type="button"
                            onClick={() => step(-1)}
                            aria-label={t.whyAsvel.prev}
                            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-fg-2 hover:text-fg hover:border-fg/35 transition-colors"
                        >
                            ←
                        </button>
                        <button
                            type="button"
                            onClick={() => step(1)}
                            aria-label={t.whyAsvel.next}
                            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-fg-2 hover:text-fg hover:border-fg/35 transition-colors"
                        >
                            →
                        </button>
                    </div>
                </div>

                <div
                    className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                >
                    {items.map((item, i) => (
                        <InteractiveCard
                            key={i}
                            item={item}
                            index={i}
                            isActive={i === active}
                            inView={inView}
                            revealed={revealed}
                            paused={paused}
                            onSelect={() => setActive(i)}
                        />
                    ))}
                </div>

            </div>

            <style>{`
                @keyframes why-progress {
                    from { transform: scaleX(0); }
                    to { transform: scaleX(1); }
                }
                .why-progress {
                    animation: why-progress ${CYCLE_MS}ms linear forwards;
                }
                @media (prefers-reduced-motion: reduce) {
                    .why-progress { animation: none; }
                }
            `}</style>
        </section>
    );
}
