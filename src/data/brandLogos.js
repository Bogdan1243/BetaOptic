// Monochrome black letter-mark logos bundled from src/assets/brand-logos
const BRAND_LOGOS = import.meta.glob('../assets/brand-logos/*.png', {
    eager: true,
    import: 'default',
});

const SLUG_OVERRIDES = {
    'gigi-studios': 'gigistudios',
    'tiffany-co': 'tiffany',
};

export const slugify = (name = '') => {
    const base = String(name)
        .toLowerCase()
        .replace(/&co\.?/g, '')
        .replace(/&/g, '-')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    return SLUG_OVERRIDES[base] || base;
};

export const getBrandLogo = (name = '') =>
    BRAND_LOGOS[`../assets/brand-logos/${slugify(name)}.png`];

/**
 * Splits a brand name into 1 or 2 balanced uppercase lines for plain black
 * typographic fallback when no monochrome letter-mark file is used.
 */
export const getBrandWordmarkLines = (name = '') => {
    const clean = String(name).trim();
    if (!clean) return [];

    if (clean.length <= 9 && !clean.includes('&')) {
        return [clean.toUpperCase()];
    }

    if (clean.includes('&')) {
        const [left, right] = clean.split('&').map((part) => part.trim());
        if (left && right) {
            if (right.toLowerCase().startsWith('co')) {
                return [left.toUpperCase(), `& ${right.toUpperCase()}`];
            }
            return [`${left.toUpperCase()} &`, right.toUpperCase()];
        }
    }

    const parts = clean.split(/\s+/);
    if (parts.length === 2) {
        return [parts[0].toUpperCase(), parts[1].toUpperCase()];
    }

    return [clean.toUpperCase()];
};
