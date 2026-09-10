import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';

import { routes } from './app.routes';
import { ThemeService } from './services/theme.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withHashLocation()),
    provideAnimations(),
    // Components that pick a design system at creation time read THEME_TOKEN once
    // in ngOnInit - IgxIconComponent resolves its icon reference and family class
    // there and never re-resolves. Applying the stored theme before the app renders
    // keeps those first resolutions correct instead of leaving them on the default.
    provideAppInitializer(() => inject(ThemeService).init())
  ]
};
