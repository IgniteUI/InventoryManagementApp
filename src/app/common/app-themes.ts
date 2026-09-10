export interface ThemeSwatch {
    primary: string;
    secondary: string;
}

export type AppDesignSystem = 'material' | 'fluent' | 'bootstrap' | 'indigo';

export interface AppTheme {
    /**
     * Stable identifier of the theme. It is also the name of the compiled
     * stylesheet (`theme-<id>.css`) produced from `src/themes/<id>.scss`.
     */
    id: string;
    /** Label shown in the theme picker. */
    name: string;
    /** Class set on `<body>` so app-level styles can target a design system. */
    bodyClass: string;
    /** Ignite UI design system used by components with theme-specific markup. */
    designSystem: AppDesignSystem;
    /** Colors previewed in the picker; mirror the palettes in src/themes. */
    colors: ThemeSwatch;
}

const asTheme = (
    id: string,
    name: string,
    designSystem: AppDesignSystem,
    colors: ThemeSwatch
): AppTheme => ({
    id,
    name,
    bodyClass: `igx-${id}-theme`,
    designSystem,
    colors
});

export const APP_THEMES: AppTheme[] = [
    asTheme('material-light', 'Material Light', 'material', { primary: '#09f', secondary: '#e41c77' }),
    asTheme('material-dark', 'Material Dark', 'material', { primary: '#09f', secondary: '#72da67' }),
    asTheme('fluent-light', 'Fluent Light', 'fluent', { primary: '#2b579a', secondary: '#2b579a' }),
    asTheme('fluent-dark', 'Fluent Dark', 'fluent', { primary: '#217346', secondary: '#217346' }),
    asTheme('bootstrap-light', 'Bootstrap Light', 'bootstrap', { primary: '#007bff', secondary: '#6c757d' }),
    asTheme('bootstrap-dark', 'Bootstrap Dark', 'bootstrap', { primary: '#007bff', secondary: '#6c757d' }),
    asTheme('indigo-light', 'Indigo Light', 'indigo', { primary: '#3f51b5', secondary: '#3f51b5' }),
    asTheme('indigo-dark', 'Indigo Dark', 'indigo', { primary: '#3f51b5', secondary: '#3f51b5' })
];

/** Must match the stylesheet referenced by `#igniteui-theme` in index.html. */
export const DEFAULT_THEME_ID = 'indigo-light';
