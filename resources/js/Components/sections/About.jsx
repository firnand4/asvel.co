import { useEffect, useRef, useState } from 'react';
import { useLang } from '../../i18n';

const CYCLE_MS = 4200;

export default function About({ copy }) {
    const { t } = useLang();
    const ref = useRef(null);
    const [activePillar, setActivePillar] = useState(0);
    const [paused, setPaused] = useState(false);
    const [inView, setInView] = useState(false);
    const [flowStep, setFlowStep] = useState(0);

    const pillars = [
        { label: t.about.vision, text: copy.vision },
        { label: t.about.mission, text: copy.mission },
        { label: t.about.approachTitle, text: t.about.approachText },
    ];

    const flow = t.about.flow || ['Diskusi', 'Desain', 'Bangun', 'Rilis'];
    const ticker = t.about.ticker || [];

    useEffect(() => {
        const section = ref.current;
        if (!section) return;

        const items = section.querySelectorAll('.fade-up');
        const fadeObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) e.target.classList.add('opacity-100', 'translate-y-0');
            });
        }, { threshold: 0.1 });
        items.forEach(c => fadeObs.observe(c));

        const viewObs = new IntersectionObserver(([entry]) => {
            setInView(entry.isIntersecting);
        }, { threshold: 0.15 });
        viewObs.observe(section);

        return () => {
            fadeObs.disconnect();
            viewObs.disconnect();
        };
    }, []);

    // Smoothly cycle active pillar while visible (pauses on hover/focus)
    useEffect(() => {
        if (!inView || paused) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const timer = setInterval(() => {
            setActivePillar(prev => (prev + 1) % pillars.length);
        }, CYCLE_MS);
        return () => clearInterval(timer);
    }, [inView, paused, pillars.length]);

    // Gentle step pulse across the 4-stage delivery rail
    useEffect(() => {
        if (!inView) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const timer = setInterval(() => {
            setFlowStep(prev => (prev + 1) % flow.length);
        }, 1600);
        return () => clearInterval(timer);
    }, [inView, flow.length]);

    return (
        <section id="about" className="py-20 md:py-24 text-fg overflow-hidden" ref={ref}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">

                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-5 fade-up opacity-0 translate-y-6 transition duration-700">
                        <div className="inline-flex items-center gap-2 eyebrow">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                            {t.about.eyebrow}
                        </div>
                        <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight leading-[1.18] text-fg">
                            {t.about.title}
                        </h2>
                    </div>

                    <div className="lg:col-span-7 lg:pt-7 fade-up opacity-0 translate-y-6 transition duration-700 delay-100">
                        <p className="text-muted text-base sm:text-lg leading-relaxed">
                            {copy.about_intro}
                        </p>

                        {/* Compact animated workflow rail */}
                        <div className="mt-7 pt-5 border-t border-line-soft">
                            <div className="relative flex items-center justify-between gap-2">
                                {/* Base line + moving progress highlight */}
                                <div className="absolute left-0 right-0 top-[9px] h-px bg-line" aria-hidden="true">
                                    <div
                                        className="h-full bg-accent transition-all duration-700 ease-out"
                                        style={{ width: `${(flowStep / (flow.length - 1)) * 100}%` }}
                                    />
                                </div>

                                {flow.map((step, i) => {
                                    const active = i === flowStep;
                                    const passed = i <= flowStep;
                                    return (
                                        <button
                                            key={step}
                                            type="button"
                                            onClick={() => setFlowStep(i)}
                                            className="relative z-10 flex flex-col items-start first:items-start last:items-end sm:items-center sm:first:items-start sm:last:items-end group focus:outline-none"
                                        >
                                            <span className="relative flex h-[18px] w-[18px] items-center justify-center rounded-full bg-section">
                                                {active && (
                                                    <span className="about-ping absolute inset-0 rounded-full bg-accent/35" aria-hidden="true" />
                                                )}
                                                <span
                                                    className={`h-2 w-2 rounded-full transition-all duration-500 ${
                                                        active
                                                            ? 'bg-accent scale-125'
                                                            : passed
                                                                ? 'bg-accent/70'
                                                                : 'bg-subtle/40 group-hover:bg-subtle'
                                                    }`}
                                                />
                                            </span>
                                            <span
                                                className={`mt-2 text-xs font-medium transition-colors duration-300 ${
                                                    active ? 'text-fg font-semibold' : 'text-subtle group-hover:text-fg-2'
                                                }`}
                                            >
                                                {step}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Interactive 3-pillar strip with smooth auto-cycling highlight */}
                <div
                    className="fade-up opacity-0 translate-y-6 transition duration-700 delay-200 mt-12 grid sm:grid-cols-3 gap-4 sm:gap-5"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                >
                    {pillars.map((pillar, i) => {
                        const isActive = i === activePillar;
                        return (
                            <div
                                key={pillar.label}
                                onMouseEnter={() => setActivePillar(i)}
                                onClick={() => setActivePillar(i)}
                                className={`relative overflow-hidden rounded-xl border p-6 cursor-pointer transition-all duration-500 ${
                                    isActive
                                        ? 'bg-surface border-accent/40 -translate-y-1 shadow-[0_14px_32px_-20px_rgba(24,24,23,0.18)] dark:shadow-[0_16px_36px_-18px_rgba(0,0,0,0.65)]'
                                        : 'bg-surface/55 border-line-soft hover:bg-surface/85 hover:border-line'
                                }`}
                            >
                                {/* Animated top progress bar on the active card */}
                                <div className="absolute inset-x-0 top-0 h-[2px] bg-transparent overflow-hidden" aria-hidden="true">
                                    {isActive && (
                                        <div
                                            key={`${activePillar}-${paused}-${inView}`}
                                            className={`h-full bg-accent origin-left ${inView && !paused ? 'about-progress' : 'w-full'}`}
                                        />
                                    )}
                                </div>

                                <div className="flex items-center justify-between gap-2 mb-2.5">
                                    <span
                                        className={`text-xs font-semibold uppercase tracking-wider transition-colors duration-300 ${
                                            isActive ? 'text-accent' : 'text-subtle'
                                        }`}
                                    >
                                        {pillar.label}
                                    </span>
                                    <span
                                        className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                                            isActive ? 'bg-accent scale-100' : 'bg-line scale-75'
                                        }`}
                                        aria-hidden="true"
                                    />
                                </div>

                                <p className="text-sm text-fg-2 leading-relaxed">
                                    {pillar.text}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Smooth kinetic capability ticker */}
                {ticker.length > 0 && (
                    <div
                        className="fade-up opacity-0 translate-y-6 transition duration-700 delay-300 mt-10 pt-7 border-t border-line-soft overflow-hidden about-marquee-mask group"
                        aria-hidden="true"
                    >
                        <div className="about-marquee flex w-max group-hover:[animation-play-state:paused]">
                            {[0, 1].map(copyIndex => (
                                <div key={copyIndex} className="flex shrink-0 items-center gap-3 pr-3">
                                    {ticker.map(item => (
                                        <span
                                            key={`${copyIndex}-${item}`}
                                            className="inline-flex items-center gap-3 text-xs sm:text-[13px] font-medium text-muted whitespace-nowrap"
                                        >
                                            <span className="rounded-full border border-line bg-surface/70 px-3.5 py-1.5 transition-colors hover:border-accent/40 hover:text-fg">
                                                {item}
                                            </span>
                                        </span>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>

            <style>{`
                @keyframes about-marquee {
                    from { transform: translate3d(0, 0, 0); }
                    to { transform: translate3d(-50%, 0, 0); }
                }
                .about-marquee {
                    animation: about-marquee 30s linear infinite;
                }
                .about-marquee-mask {
                    -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
                    mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
                }
                @keyframes about-progress {
                    from { transform: scaleX(0); }
                    to { transform: scaleX(1); }
                }
                .about-progress {
                    animation: about-progress ${CYCLE_MS}ms linear forwards;
                }
                @keyframes about-ping {
                    0% { transform: scale(0.8); opacity: 0.7; }
                    80%, 100% { transform: scale(1.7); opacity: 0; }
                }
                .about-ping {
                    animation: about-ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                    .about-marquee, .about-progress, .about-ping { animation: none; }
                }
            `}</style>
        </section>
    );
}
