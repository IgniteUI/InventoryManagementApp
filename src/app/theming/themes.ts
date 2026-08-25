/** The Ignite UI design systems the app ships themes for. */
export type DesignSystem = 'material' | 'fluent' | 'bootstrap' | 'indigo';

/** The light/dark variant of a design system. */
export type ThemeVariant = 'light' | 'dark';

/**
 * Identifies one compiled theme. Every id maps 1:1 to `src/themes/<id>.scss`
 * and to the `theme-<id>.css` bundle declared in angular.json.
 */
export type ThemeId = `${DesignSystem}-${ThemeVariant}`;

export interface ThemeDescriptor {
    readonly id: ThemeId;
    readonly name: string;
    readonly designSystem: DesignSystem;
    readonly variant: ThemeVariant;
    /**
     * Swatch colors for the theme picker. These mirror the `$primary` and
     * `$secondary` palette seeds in `src/themes/<id>.scss` - a theme that is
     * not loaded yet cannot be read from CSS custom properties, so the picker
     * needs its own copy. Keep the two in sync when reseeding a palette.
     */
    readonly primary: string;
    readonly secondary: string;
}

export const THEMES: readonly ThemeDescriptor[] = [
    { id: 'material-light',  name: 'Material Light',  designSystem: 'material',  variant: 'light', primary: '#09f',    secondary: '#e41c77' },
    { id: 'material-dark',   name: 'Material Dark',   designSystem: 'material',  variant: 'dark',  primary: '#09f',    secondary: '#72da67' },
    { id: 'fluent-light',    name: 'Fluent Light',    designSystem: 'fluent',    variant: 'light', primary: '#2b579a', secondary: '#2b579a' },
    { id: 'fluent-dark',     name: 'Fluent Dark',     designSystem: 'fluent',    variant: 'dark',  primary: '#217346', secondary: '#217346' },
    { id: 'bootstrap-light', name: 'Bootstrap Light', designSystem: 'bootstrap', variant: 'light', primary: '#007bff', secondary: '#6c757d' },
    { id: 'bootstrap-dark',  name: 'Bootstrap Dark',  designSystem: 'bootstrap', variant: 'dark',  primary: '#007bff', secondary: '#6c757d' },
    { id: 'indigo-light',    name: 'Indigo Light',    designSystem: 'indigo',    variant: 'light', primary: '#3f51b5', secondary: '#3f51b5' },
    { id: 'indigo-dark',     name: 'Indigo Dark',     designSystem: 'indigo',    variant: 'dark',  primary: '#3f51b5', secondary: '#3f51b5' }
];

/** Applied when nothing is stored and the OS expresses no dark preference. */
export const DEFAULT_THEME: ThemeId = 'indigo-light';

/**
 * localStorage key holding the last picked theme. Shared with the inline
 * bootstrap script in index.html, which applies it before the first paint.
 */
export const THEME_STORAGE_KEY = 'ig-theme';

export function isThemeId(value: unknown): value is ThemeId {
    return THEMES.some(theme => theme.id === value);
}
