import { ApplicationConfig } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // withHashLocation() replaces the RouterModule.forRoot(routes, { useHash: true })
    // that AppRoutingModule used before the standalone conversion.
    provideRouter(routes, withHashLocation()),
    provideAnimations()
  ]
};
