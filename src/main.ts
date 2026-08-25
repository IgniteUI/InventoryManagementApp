import { enableProdMode, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withHashLocation } from '@angular/router';
import { environment } from './environments/environment';
import { routes } from './app/app-routing.module';
import { AppComponent } from './app/app.component';

if (environment.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
    providers: [
    provideZoneChangeDetection(),provideHttpClient(withXhr()),
    provideRouter(routes, withHashLocation()),
        provideAnimations()
    ]
})
  .catch(err => console.error(err));
