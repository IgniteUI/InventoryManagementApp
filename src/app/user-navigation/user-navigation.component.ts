import { ChangeDetectionStrategy, Component, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { ConnectedPositioningStrategy, HorizontalAlignment, NoOpScrollStrategy, VerticalAlignment } from 'igniteui-angular/core';
import { ISelectionEventArgs, IgxDropDownComponent, IgxDropDownItemComponent } from 'igniteui-angular/drop-down';
import { IgxOverlayOutletDirective } from 'igniteui-angular/core';
import { IgxNavbarComponent } from 'igniteui-angular/navbar';
import { IgxAvatarComponent } from 'igniteui-angular/avatar';
import { IgxBadgeComponent } from 'igniteui-angular/badge';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { IgxCircularProgressBarComponent } from 'igniteui-angular/progressbar';
import {
    IgxIconButtonDirective,
    IgxLayoutDirective,
    IgxRippleDirective,
    IgxToggleActionDirective
} from 'igniteui-angular/directives';
import { NavigationEnd, Router } from '@angular/router';

import { ThemeService } from '../services/theme.service';

@Component({
    selector: 'app-user-navigation',
    templateUrl: './user-navigation.component.html',
    styleUrls: ['./user-navigation.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [
        IgxNavbarComponent,
        IgxAvatarComponent,
        IgxBadgeComponent,
        IgxIconComponent,
        IgxDropDownComponent,
        IgxDropDownItemComponent,
        IgxCircularProgressBarComponent,
        IgxOverlayOutletDirective,
        IgxIconButtonDirective,
        IgxLayoutDirective,
        IgxRippleDirective,
        IgxToggleActionDirective
    ]
})
export class UserNavigationComponent implements OnInit {
    private router = inject(Router);
    private themeService = inject(ThemeService);

    @ViewChild('dropDown', { static: true }) public dropDown: IgxDropDownComponent;

    public title = 'Products';

    public themes = this.themeService.themes;

    public theme = this.themeService.theme;

    public activeThemeId = computed(() => this.theme().id);

    public isLoading = signal(false);

    public overlaySettings = {
        positionStrategy: new ConnectedPositioningStrategy({
            horizontalDirection: HorizontalAlignment.Left,
            horizontalStartPoint: HorizontalAlignment.Right,
            verticalStartPoint: VerticalAlignment.Bottom
        }),
        scrollStrategy: new NoOpScrollStrategy(),
        closeOnOutsideClick: false
    };

    constructor() {
        this.router.events.subscribe(event => (event instanceof NavigationEnd) && this.handleRouteChange());
    }

    public ngOnInit(): void {
        void this.themeService.init();
    }

    public onThemeSelectionHandler(event: ISelectionEventArgs): void {
        void this.applyTheme(event.newSelection.value as string);
    }

    public onDropDownClosing(event: { cancel: boolean }): void {
        event.cancel = this.isLoading();
    }

    private async applyTheme(id: string): Promise<void> {
        this.isLoading.set(true);

        try {
            await this.themeService.setTheme(id);
            this.dropDown.close();
        } finally {
            this.isLoading.set(false);
        }
    }

    private handleRouteChange(): void {
        const routerPath = this.router.url.substring(1);

        this.title = routerPath.charAt(0).toUpperCase() + routerPath.slice(1);
    }
}
