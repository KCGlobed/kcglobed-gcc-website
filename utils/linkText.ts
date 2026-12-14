// Turns a LinkedIn profile URL into a readable name for link text / alt text.
// e.g. "https://www.linkedin.com/in/senthil-kumar-5b8a1b8a/" -> "Senthil Kumar"
export const linkedinName = (url?: string): string => {
    const slug = (url || '').match(/linkedin\.com\/in\/([^/?#]+)/i)?.[1] || '';
    const words = decodeURIComponent(slug)
        .split('-')
        .filter((w) => w && !/\d/.test(w));
    return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
};

// Accessible text for a link to a LinkedIn profile.
export const linkedinLinkText = (url?: string, fallback = 'Mentor'): string =>
    `${linkedinName(url) || fallback} on LinkedIn`;
