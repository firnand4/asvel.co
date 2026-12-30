import { createContext, useContext, useEffect, useState } from 'react';
import id from './id';
import en from './en';

const dictionaries = { id, en };
export const LANGUAGES = ['id', 'en'];
const STORAGE_KEY = 'asvel_lang';

const LanguageContext = createContext(null);

function readStoredLang() {
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        return LANGUAGES.includes(stored) ? stored : 'id';
    } catch {
        return 'id';
    }
}

export function LanguageProvider({ children }) {
    // Indonesian is the default; English is opt-in via the switcher.
    const [lang, setLangState] = useState('id');

    useEffect(() => {
        setLangState(readStoredLang());
    }, []);

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    const setLang = (next) => {
        setLangState(next);
        try {
            window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // Storage unavailable (private mode etc.): the choice just won't persist.
        }
    };

    return (
        <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLang() {
    return useContext(LanguageContext);
}

// Format a stored WhatsApp number (e.g. "6281559998144") for display: "0815-5999-8144".
export function formatWaDisplay(number) {
    if (!number) return '';
    let digits = String(number).replace(/\D/g, '');
    if (!digits) return String(number);
    if (digits.startsWith('62')) {
        digits = '0' + digits.slice(2);
    }
    return [digits.slice(0, 4), digits.slice(4, 8), digits.slice(8)].filter(Boolean).join('-');
}

// Normalize English read-time strings (e.g. "5 min read") to "5 menit baca".
export function formatReadTime(readTime) {
    if (!readTime) return '';
    return String(readTime).replace(/\bmin(?:s|utes?)?\s+read\b/gi, 'menit baca');
}

// Build a wa.me link with a prefilled message.
export function waLink(number, message) {
    let digits = String(number || '').replace(/\D/g, '');
    if (digits.startsWith('0')) {
        digits = '62' + digits.slice(1);
    }
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
