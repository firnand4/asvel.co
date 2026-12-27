import { Marked } from 'marked';
import DOMPurify from 'isomorphic-dompurify';

const INTERNAL_HOSTS = new Set(['asvel.id', 'www.asvel.id', 'asvel.co', 'www.asvel.co']);

const md = new Marked({
    gfm: true,
    breaks: true,
});

function isExternalHref(href) {
    if (!href) return false;
    const trimmed = href.trim();
    if (!/^(https?:)?\/\//i.test(trimmed)) return false;
    try {
        const url = new URL(trimmed.startsWith('//') ? `https:${trimmed}` : trimmed);
        return !INTERNAL_HOSTS.has(url.hostname.toLowerCase());
    } catch {
        return false;
    }
}

let hookInstalled = false;
function ensurePurifyHook() {
    if (hookInstalled || typeof DOMPurify?.addHook !== 'function') return;
    hookInstalled = true;

    DOMPurify.addHook('afterSanitizeAttributes', (node) => {
        if (node.tagName === 'A' && node.hasAttribute('href')) {
            const href = node.getAttribute('href') || '';
            if (isExternalHref(href) || node.getAttribute('target') === '_blank') {
                node.setAttribute('target', '_blank');
                const existing = (node.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
                if (!existing.includes('noopener')) existing.push('noopener');
                node.setAttribute('rel', existing.join(' '));
            }
        }
    });
}

export function renderArticleHtml(content) {
    if (!content) return '';
    ensurePurifyHook();
    const rawHtml = md.parse(String(content));
    return DOMPurify.sanitize(rawHtml, {
        ADD_ATTR: ['target', 'rel'],
    });
}

export default function ArticleBody({ content }) {
    const html = renderArticleHtml(content);
    if (!html) return null;

    return <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />;
}
