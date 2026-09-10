import { DOCUMENT, Injectable, inject, signal } from '@angular/core';
import { THEME_TOKEN } from 'igniteui-angular/core';
import { APP_THEMES, AppTheme, DEFAULT_THEME_ID } from '../common/app-themes';

const STORAGE_KEY = 'currentThemeId';
const LINK_ID = 'igniteui-theme';

/**
 * Swaps the active Ignite UI theme.
 *
 * Every theme is compiled ahead of time into its own stylesheet
 * (`src/themes/<id>.scss` -> `theme-<id>.css`, declared with `inject: false` in
 * angular.json), so switching is a single stylesheet swap instead of a request
 * to the retired theming widget / TaaS endpoint that generated CSS at runtime.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
    private readonly document = inject(DOCUMENT);
    private readonly igniteUiTheme = inject(THEME_TOKEN);

    private readonly _theme = signal<AppTheme>(this.restore());

    /** The currently applied theme. */
    public readonly theme = this._theme.asReadonly();

    public readonly themes = APP_THEMES;

    /**
     * Applies a theme by id and resolves once its stylesheet has loaded. The
     * previous stylesheet is kept in the document until then, so the app is
     * never rendered unstyled while the new bundle is downloading.
     */
    public async setTheme(id: string): Promise<void> {
        const theme = APP_THEMES.find(t => t.id === id);

        if (!theme) {
            throw new Error(`Unknown theme '${id}'.`);
        }

        await this.loadStylesheet(theme);

        this.applyBodyClass(theme);
        this.igniteUiTheme.set(theme.designSystem);
        this._theme.set(theme);
        localStorage.setItem(STORAGE_KEY, theme.id);
    }

    /** Syncs the document with the restored theme on application start. */
    public init(): Promise<void> {
        return this.setTheme(this._theme().id);
    }

    private loadStylesheet(theme: AppTheme): Promise<void> {
        const current = this.document.getElementById(LINK_ID) as HTMLLinkElement | null;
        const href = `theme-${theme.id}.css`;

        if (current?.getAttribute('href') === href) {
            return Promise.resolve();
        }

        const link = this.document.createElement('link');

        link.rel = 'stylesheet';
        link.href = href;

        return new Promise<void>((resolve, reject) => {
            link.addEventListener('load', () => {
                current?.remove();
                link.id = LINK_ID;
                resolve();
            }, { once: true });

            link.addEventListener('error', () => {
                link.remove();
                reject(new Error(`Failed to load '${href}'.`));
            }, { once: true });

            if (current) {
                current.after(link);
            } else {
                this.document.head.append(link);
            }
        });
    }

    private applyBodyClass(theme: AppTheme): void {
        const classes = this.document.body.classList;

        APP_THEMES.forEach(t => classes.remove(t.bodyClass));
        classes.add(theme.bodyClass);
    }

    private restore(): AppTheme {
        const stored = localStorage.getItem(STORAGE_KEY);

        return APP_THEMES.find(t => t.id === stored)
            ?? APP_THEMES.find(t => t.id === DEFAULT_THEME_ID)!;
    }
}
