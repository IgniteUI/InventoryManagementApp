import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';
import {
    DEFAULT_THEME,
    THEMES,
    THEME_STORAGE_KEY,
    ThemeDescriptor,
    ThemeId,
    ThemeVariant,
    isThemeId
} from './themes';

/**
 * Applies one of the compiled Ignite UI themes at runtime.
 *
 * Each theme is a self-contained CSS bundle built from `src/themes/<id>.scss`
 * (see the `styles` array in angular.json). Switching means swapping the
 * `<link>` that points at the active bundle - the palette, the schema and the
 * type scale all come from the stylesheet, so nothing here computes colors.
 *
 * The matching `data-theme` attribute on `<html>` lets app-level CSS react to
 * the current design system without duplicating that knowledge in components.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
    /** Identifies the `<link>` the service owns and swaps. */
    private static readonly LINK_ID = 'ig-theme';

    private readonly document = inject(DOCUMENT);

    private readonly _current = signal<ThemeId>(this.readInitialTheme());
    private readonly _switching = signal(false);

    /** The theme currently applied to the document. */
    readonly current = this._current.asReadonly();

    /** True while a theme bundle is being fetched. */
    readonly switching = this._switching.asReadonly();

    readonly descriptor = computed<ThemeDescriptor>(
        () => THEMES.find(theme => theme.id === this._current()) ?? THEMES[0]
    );

    readonly variant = computed<ThemeVariant>(() => this.descriptor().variant);

    constructor() {
        effect(() => {
            this.document.documentElement.dataset['theme'] = this._current();
        });
    }

    /**
     * Loads `theme` and applies it once its stylesheet is in place. Resolves
     * when the switch is complete; rejects if the bundle cannot be fetched,
     * leaving the previous theme applied.
     */
    async use(theme: ThemeId): Promise<void> {
        if (theme === this._current() || this._switching()) {
            return;
        }

        this._switching.set(true);

        try {
            await this.swapStylesheet(theme);
            this._current.set(theme);
            this.persist(theme);
        } finally {
            this._switching.set(false);
        }
    }

    /** Switches between the light and dark variant of the current design system. */
    toggleVariant(): Promise<void> {
        const { designSystem, variant } = this.descriptor();

        return this.use(`${designSystem}-${variant === 'dark' ? 'light' : 'dark'}`);
    }

    /**
     * Adds the incoming stylesheet after the current one and only drops the
     * current one once the new sheet has loaded. Both are live for a moment,
     * and the later one wins the cascade, so the UI never paints unstyled.
     */
    private swapStylesheet(theme: ThemeId): Promise<void> {
        const previous = this.document.getElementById(ThemeService.LINK_ID);
        const next = this.document.createElement('link');

        next.rel = 'stylesheet';
        next.href = `theme-${theme}.css`;

        const loaded = new Promise<void>((resolve, reject) => {
            next.addEventListener('load', () => resolve(), { once: true });
            next.addEventListener(
                'error',
                () => reject(new Error(`Could not load the "${theme}" theme bundle.`)),
                { once: true }
            );
        });

        if (previous) {
            previous.after(next);
        } else {
            this.document.head.appendChild(next);
        }

        return loaded.then(
            () => {
                previous?.remove();
                next.id = ThemeService.LINK_ID;
            },
            error => {
                next.remove();
                throw error;
            }
        );
    }

    /**
     * The inline script in index.html has already resolved the theme and
     * stamped it on `<html>` before the first paint, so the DOM is the source
     * of truth here - re-reading storage could disagree with what is painted.
     */
    private readInitialTheme(): ThemeId {
        const applied = this.document.documentElement.dataset['theme'];

        return isThemeId(applied) ? applied : DEFAULT_THEME;
    }

    private persist(theme: ThemeId): void {
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            // Storage can be unavailable (private mode, blocked cookies).
            // The theme still applies for the rest of the session.
        }
    }
}
