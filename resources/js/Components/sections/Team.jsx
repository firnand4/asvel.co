import { useEffect, useRef } from 'react';
import { useLang, waLink } from '../../i18n';

const initials = (name = '') => name.split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();
const hasUrl = (url) => Boolean(url && url !== '#');
const hasLinkedIn = (m) => hasUrl(m.linkedin_url);

const DEFAULT_FOUNDER_SKILLS = ['Computer Vision', 'Python', 'Laravel', 'React', 'WebGIS', 'Android'];
const FOUNDER_FULL_NAME = 'Firnanda Al-Islama Achyunda Putra';

// Photo, or initials until a photo is uploaded
function MemberPhoto({ member, className = 'aspect-square', imgClassName = '', initialsClass = 'h-24 w-24 text-3xl' }) {
    return (
        <div className={`relative flex items-center justify-center bg-brand/[0.07] overflow-hidden ${className}`}>
            {member.photo ? (
                <img
                    src={`/${member.photo}`}
                    alt={member.name}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover ${imgClassName}`}
                />
            ) : (
                <span className={`grid place-items-center rounded-full bg-brand/15 font-bold text-brand ${initialsClass}`}>
                    {initials(member.name)}
                </span>
            )}
        </div>
    );
}

const iconLinkClass =
    'inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-fg-2 hover:text-fg hover:border-fg/35 hover:-translate-y-0.5 transition-all';

// A single member is presented as an editorial founder profile rather than a stretched card.
function FounderProfile({ member, settings, t }) {
    const memberSkills = (member.skills || []).filter(Boolean);
    const skills = memberSkills.length > 0 ? memberSkills : DEFAULT_FOUNDER_SKILLS;
    const fullName = member.full_name || (/firnanda/i.test(member.name || '') ? FOUNDER_FULL_NAME : null);
    const waHref = waLink(settings?.whatsapp_number || settings?.whatsapp || '6281559998144', t.wa.message);

    const profileLinks = [
        hasUrl(member.linkedin_url) && {
            key: 'linkedin',
            label: t.team.linkedin,
            href: member.linkedin_url,
            icon: (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
            ),
        },
        hasUrl(member.sinta_url) && {
            key: 'sinta',
            label: 'SINTA',
            href: member.sinta_url,
            icon: (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                    <path d="M14.5 7.5c0-.8-.9-1.5-2-1.5s-2 .6-2 1.4c0 1.8 4 1.2 4 3.2 0 .9-.9 1.5-2 1.5s-2-.6-2-1.4" />
                </svg>
            ),
        },
        hasUrl(member.scholar_url) && {
            key: 'scholar',
            label: 'Google Scholar',
            href: member.scholar_url,
            icon: (
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                    <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 14.18L5.38 13.5 5 13.72V17c0 1.93 3.13 3.5 7 3.5s7-1.57 7-3.5v-3.28l-.38-.22L12 17.18z" />
                </svg>
            ),
        },
    ].filter(Boolean);

    return (
        <div className="max-w-5xl mx-auto grid md:grid-cols-[290px_1fr] lg:grid-cols-[330px_1fr] gap-8 lg:gap-14 items-center">
            {/* Framed portrait */}
            <div className="fade-up opacity-0 translate-y-6 transition duration-700 group w-full max-w-[300px] sm:max-w-[320px] md:max-w-none mx-auto md:mx-0">
                <div className="rounded-2xl border border-line bg-surface p-2 shadow-[0_18px_40px_-24px_rgba(24,24,23,0.22)] dark:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.65)]">
                    <MemberPhoto
                        member={member}
                        className="aspect-[4/5] rounded-xl"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        initialsClass="h-32 w-32 text-5xl"
                    />
                </div>
            </div>

            {/* Editorial profile content */}
            <div className="fade-up opacity-0 translate-y-6 transition duration-700 delay-150">
                <div className="eyebrow">{t.team.founderTitle}</div>

                <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-fg leading-tight">
                    {member.name}
                </h2>

                {fullName && fullName !== member.name && (
                    <p className="mt-1 text-xs sm:text-[13px] text-subtle">
                        {fullName}
                    </p>
                )}

                <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
                    <span className="font-semibold text-brand">{member.role}</span>
                    {member.expertise && (
                        <>
                            <span className="text-line" aria-hidden="true">·</span>
                            <span className="text-subtle">{member.expertise}</span>
                        </>
                    )}
                </div>

                {member.bio && (
                    <p className="mt-6 pt-6 border-t border-line text-fg-2 text-[15px] sm:text-base leading-relaxed max-w-xl">
                        {member.bio}
                    </p>
                )}

                {skills.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                        {skills.map(skill => (
                            <span
                                key={skill}
                                className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                        href={waHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-indigo-700 hover:bg-indigo-800 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(67,56,202,0.45)] transition-colors"
                    >
                        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        {t.team.contactCta}
                    </a>

                    {profileLinks.length > 0 && (
                        <div className="flex items-center gap-2">
                            {profileLinks.map(link => (
                                <a
                                    key={link.key}
                                    href={link.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={link.label}
                                    title={link.label}
                                    className={iconLinkClass}
                                >
                                    {link.icon}
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function Team({ team = [], settings = {} }) {
    const { t } = useLang();
    const ref = useRef(null);

    useEffect(() => {
        const items = ref.current?.querySelectorAll('.fade-up');
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) e.target.classList.add('opacity-100', 'translate-y-0');
            });
        }, { threshold: 0.1 });

        items?.forEach(i => obs.observe(i));
        return () => obs.disconnect();
    }, [team.length]);

    if (!team.length) return null;

    const isFounder = team.length === 1;

    return (
        <section id="team" className="py-20 md:py-24 text-fg overflow-hidden" ref={ref}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">

                {!isFounder && (
                    <div className="mb-12 max-w-2xl fade-up opacity-0 translate-y-6 transition duration-700">
                        <div className="eyebrow mb-4">{t.team.eyebrow}</div>

                        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                            {t.team.title}
                        </h2>

                        <p className="text-muted mt-6 max-w-xl leading-relaxed">
                            {t.team.subtitle}
                        </p>
                    </div>
                )}

                {isFounder ? (
                    <FounderProfile member={team[0]} settings={settings} t={t} />
                ) : (
                    // Centred so a small team does not leave the row half empty
                    <div className="flex flex-wrap justify-center gap-8">
                        {team.map((m, i) => (
                            <div
                                key={m.id ?? i}
                                className="w-full sm:w-[calc(50%-1rem)] md:w-[calc(25%-1.5rem)] bg-surface rounded-lg border border-line-soft hover:border-brand/40 transition-all duration-500 fade-up opacity-0 translate-y-6 group relative overflow-hidden"
                                style={{ transitionDelay: `${i * 100}ms` }}
                            >
                                <div className="relative border-b border-line-soft">
                                    <MemberPhoto member={m} />

                                    {hasLinkedIn(m) && (
                                        <a
                                            href={m.linkedin_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="absolute bottom-3 right-3 bg-surface border border-line hover:bg-indigo-700 hover:text-white w-8 h-8 flex items-center justify-center rounded text-xs font-bold text-fg transition-colors z-20"
                                            aria-label={`LinkedIn ${m.name}`}
                                        >
                                            In
                                        </a>
                                    )}
                                </div>

                                <div className="p-6">
                                    <h3 className="font-bold text-fg text-lg group-hover:text-accent transition-colors tracking-tight">
                                        {m.name}
                                    </h3>

                                    <div className="text-sm text-brand my-2">
                                        {m.role}
                                    </div>

                                    {m.expertise && (
                                        <div className="text-xs text-accent bg-accent/10 border border-accent/20 px-2.5 py-1 rounded inline-block mb-4">
                                            {m.expertise}
                                        </div>
                                    )}

                                    {m.bio && (
                                        <p className="text-[13px] text-subtle leading-relaxed mb-6 line-clamp-2">
                                            {m.bio}
                                        </p>
                                    )}

                                    {(m.skills || []).length > 0 && (
                                        <div className="flex flex-wrap gap-2 pt-4 border-t border-line-soft">
                                            {m.skills.map(s => (
                                                <span key={s} className="text-[11px] text-muted bg-line-soft border border-line px-2 py-0.5 rounded">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </section>
    );
}
