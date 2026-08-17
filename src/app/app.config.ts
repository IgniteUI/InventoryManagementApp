import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Angular 22 bootstraps zoneless by default. The app still relies on zone.js
    // change detection (imperative grid mutation, requestAnimationFrame callbacks),
    // so keep it explicit rather than inherit the new default.
    provideZoneChangeDetection(),
    // withHashLocation() replaces the RouterModule.forRoot(routes, { useHash: true })
    // that AppRoutingModule used before the standalone conversion.
    provideRouter(routes, withHashLocation()),
    provideHttpClient(withInterceptorsFromDi()),
    provideAnimations()
  ]
};
