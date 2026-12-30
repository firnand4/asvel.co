import Seo from '../../Components/Seo';
import ThemeToggle from '../../Components/ThemeToggle';
import WhatsAppButton from '../../Components/WhatsAppButton';
import { LanguageSwitch } from '../../Components/Navbar';
import { LanguageProvider, useLang, formatReadTime } from '../../i18n';

function BlogList({ posts, settings, seo }) {
    const { lang, t } = useLang();
    const wa = settings?.whatsapp_number || settings?.whatsapp || '6281559998144';

    return (
        <>
            <Seo seo={seo} lang={lang} />

            <header className="border-b border-line bg-page">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
                    <a href="/" className="text-fg font-black text-lg sm:text-xl tracking-tighter lowercase whitespace-nowrap">
                        <span>asvel coding factory</span>
                        <span className="text-accent ml-0.5">.</span>
                    </a>
                    <div className="flex items-center gap-3">
                        <a href="/" className="hidden sm:inline text-sm text-muted hover:text-fg whitespace-nowrap">
                            {t.blog.back}
                        </a>
                        <ThemeToggle />
                        <LanguageSwitch />
                    </div>
                </div>
            </header>

            <main className="bg-page text-fg min-h-screen">
                <div className="hero-bg">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-12">
                        <nav aria-label="Breadcrumb" className="text-sm text-subtle">
                            <ol className="flex flex-wrap items-center gap-1.5">
                                <li><a href="/" className="hover:text-fg">{t.servicePage.home}</a></li>
                                <li aria-hidden="true">/</li>
                                <li aria-current="page" className="text-fg-2">{t.blog.eyebrow}</li>
                            </ol>
                        </nav>

                        <div className="mt-6 max-w-2xl">
                            <div className="eyebrow mb-3">{t.blog.eyebrow}</div>
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-fg">
                                {t.blog.title}
                            </h1>
                            <p className="mt-4 text-muted text-base sm:text-lg leading-relaxed">
                                {t.blog.subtitle}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
                    {posts.length > 0 ? (
                        <div className="grid md:grid-cols-3 gap-8">
                            {posts.map((p) => (
                                <article
                                    key={p.id ?? p.slug}
                                    className="bg-surface rounded-lg overflow-hidden border border-line-soft hover:border-brand/40 transition-all duration-300 group flex flex-col"
                                >
                                    <div className="relative h-48 flex items-center justify-center bg-accent/[0.07] border-b border-line-soft overflow-hidden">
                                        <span className="text-5xl transform group-hover:scale-110 transition-transform duration-500 relative z-10">
                                            {p.emoji}
                                        </span>

                                        {p.category && (
                                            <span
                                                className="absolute top-4 left-4 text-xs font-semibold px-2.5 py-1 rounded-full text-fg border border-line"
                                                style={{ background: p.color ? `${p.color}40` : 'rgba(99,102,241,0.2)' }}
                                            >
                                                {p.category}
                                            </span>
                                        )}
                                    </div>

                                    <div className="p-7 flex flex-col flex-1">
                                        <div className="text-xs text-subtle flex flex-wrap gap-3 mb-4">
                                            {p.published_at && (
                                                <span className="text-accent">
                                                    {new Date(p.published_at).toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                                                </span>
                                            )}
                                            {p.published_at && p.read_time && <span>/</span>}
                                            {p.read_time && <span>{formatReadTime(p.read_time)}</span>}
                                        </div>

                                        <h2 className="font-semibold text-lg mb-3 text-fg group-hover:text-accent transition-colors">
                                            <a href={p.slug ? `/blog/${p.slug}` : '/blog'} className="hover:underline">
                                                {p.title}
                                            </a>
                                        </h2>

                                        <p className="text-[13px] text-muted leading-relaxed flex-1 mb-6">
                                            {p.excerpt}
                                        </p>

                                        <a
                                            href={p.slug ? `/blog/${p.slug}` : '/blog'}
                                            className="inline-flex items-center text-sm font-semibold text-brand hover:text-accent transition-colors"
                                        >
                                            {t.blog.read} →
                                        </a>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-line py-16 text-center text-muted">
                            {t.blog.empty}
                        </div>
                    )}
                </div>
            </main>

            <footer className="footer-bg border-t border-line">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 text-sm text-subtle flex flex-wrap justify-between gap-2">
                    <span>© {new Date().getFullYear()} {settings?.company_name || 'Asvel Coding Factory'}</span>
                    <span>{settings?.office_address}</span>
                </div>
            </footer>

            <WhatsAppButton wa={wa} />
        </>
    );
}

export default function Index({ posts = [], settings = {}, seo = {} }) {
    return (
        <LanguageProvider>
            <BlogList posts={posts} settings={settings} seo={seo} />
        </LanguageProvider>
    );
}
