import { BrowserModule, HammerModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule, routingComponents } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { IgxActionStripModule } from 'igniteui-angular/action-strip';
import { IgxGridModule } from 'igniteui-angular/grids/grid';
import { IgxIconModule } from 'igniteui-angular/icon';
import { IgxDialogModule } from 'igniteui-angular/dialog';
import { IgxDividerModule, IgxLayoutModule, IgxTooltipModule } from 'igniteui-angular/directives';
import { IgxDropDownModule } from 'igniteui-angular/drop-down';
import { IgxInputGroupModule } from 'igniteui-angular/input-group';
import { IgxToastModule } from 'igniteui-angular/toast';
import { IgxBadgeModule } from 'igniteui-angular/badge';
import { IgxButtonGroupModule } from 'igniteui-angular/button-group';
import { IgxProgressBarModule } from 'igniteui-angular/progressbar';
import { IgxComboModule } from 'igniteui-angular/combo';
import { IgxNavigationDrawerModule } from 'igniteui-angular/navigation-drawer';
import { IgxNavbarModule } from 'igniteui-angular/navbar';
import { IgxAvatarModule } from 'igniteui-angular/avatar';
import { IgxCarouselModule } from 'igniteui-angular/carousel';
import { IgxCardModule } from 'igniteui-angular/card';
import { IgxBarSeriesModule,
  IgxCategoryChartModule,
  IgxCategoryXAxisModule,
  IgxCategoryYAxisModule,
  IgxColumnSeriesModule,
  IgxDataChartCategoryModule,
  IgxDataChartCoreModule,
  IgxItemLegendModule,
  IgxLegendModule,
  IgxNumericXAxisModule,
  IgxNumericYAxisModule,
  IgxPieChartModule,
  IgxScatterSeriesModule} from 'igniteui-angular-charts';
import { IgxLinearGaugeModule } from "igniteui-angular-gauges";
import { MainNavigationComponent } from './main-navigation/main-navigation.component';
import { UserNavigationComponent } from './user-navigation/user-navigation.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IgxToggleModule } from 'igniteui-angular/directives';
import { IgxOverlayOutletDirective } from 'igniteui-angular/core';
@NgModule({ declarations: [
        AppComponent,
        routingComponents,
        MainNavigationComponent,
        UserNavigationComponent
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        HammerModule,
        AppRoutingModule,
        BrowserAnimationsModule,
        IgxActionStripModule,
        CommonModule,
        IgxToggleModule,
        // v21 tightened the NgModule re-export graph: IgxToggleModule no longer
        // re-exports the overlay outlet, so #outlet="overlay-outlet" needs it directly.
        IgxOverlayOutletDirective,
        FormsModule,
        IgxDropDownModule,
        IgxGridModule,
        IgxProgressBarModule,
        IgxDialogModule,
        IgxInputGroupModule,
        IgxToastModule,
        IgxIconModule,
        IgxBadgeModule,
        IgxButtonGroupModule,
        IgxComboModule,
        IgxDividerModule,
        IgxNavigationDrawerModule,
        IgxNavbarModule,
        IgxTooltipModule,
        IgxAvatarModule,
        IgxLayoutModule,
        IgxCarouselModule,
        IgxCardModule,
        IgxPieChartModule,
        IgxLegendModule,
        IgxItemLegendModule,
        IgxDataChartCoreModule,
        IgxDataChartCategoryModule,
        IgxNumericXAxisModule,
        IgxNumericYAxisModule,
        IgxCategoryXAxisModule,
        IgxCategoryYAxisModule,
        IgxBarSeriesModule,
        IgxColumnSeriesModule,
        IgxCategoryChartModule,
        IgxScatterSeriesModule,
        IgxLinearGaugeModule], providers: [provideHttpClient(withInterceptorsFromDi())] })
export class AppModule {
}
