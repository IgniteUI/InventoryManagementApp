import { ChangeDetectionStrategy, Component, ViewChild, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs/operators';
import {
    ConnectedPositioningStrategy,
    HorizontalAlignment,
    IBaseCancelableBrowserEventArgs,
    NoOpScrollStrategy,
    VerticalAlignment
} from 'igniteui-angular/core';
import { ISelectionEventArgs, IgxDropDownComponent, IgxDropDownItemComponent } from 'igniteui-angular/drop-down';
import { IgxNavbarComponent } from 'igniteui-angular/navbar';
import { IgxIconButtonDirective, IgxLayoutDirective, IgxToggleActionDirective } from 'igniteui-angular/directives';
import { IgxAvatarComponent } from 'igniteui-angular/avatar';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { IgxBadgeComponent } from 'igniteui-angular/badge';
import { IgxCircularProgressBarComponent } from 'igniteui-angular/progressbar';
import { ThemeService } from '../theming/theme.service';
import { THEMES, ThemeId } from '../theming/themes';

@Component({
    selector: 'app-user-navigation',
    templateUrl: './user-navigation.component.html',
    styleUrls: ['./user-navigation.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [
        IgxNavbarComponent,
        IgxLayoutDirective,
        IgxAvatarComponent,
        IgxIconComponent,
        IgxIconButtonDirective,
        IgxBadgeComponent,
        IgxToggleActionDirective,
        IgxDropDownComponent,
        IgxDropDownItemComponent,
        IgxCircularProgressBarComponent
    ]
})
export class UserNavigationComponent {

    @ViewChild('dropDown', { static: true }) public dropDown!: IgxDropDownComponent;

    private readonly router = inject(Router);
    private readonly themeService = inject(ThemeService);

    protected readonly themes = THEMES;
    protected readonly currentTheme = this.themeService.current;
    protected readonly isLoading = this.themeService.switching;

    protected readonly title = toSignal(
        this.router.events.pipe(
            filter(event => event instanceof NavigationEnd),
            map(() => this.routeTitle())
        ),
        { initialValue: this.routeTitle() }
    );

    public overlaySettings = {
        positionStrategy: new ConnectedPositioningStrategy({
            horizontalDirection: HorizontalAlignment.Left,
            horizontalStartPoint: HorizontalAlignment.Right,
            verticalStartPoint: VerticalAlignment.Bottom
        }),
        scrollStrategy: new NoOpScrollStrategy(),
        closeOnOutsideClick: false
    };

    protected async onThemeSelectionHandler(event: ISelectionEventArgs): Promise<void> {
        try {
            await this.themeService.use(event.newSelection.value as ThemeId);
        } catch (error) {
            // The previous theme stays applied, so the app remains usable.
            console.error(error);
        } finally {
            this.dropDown.close();
        }
    }

    /** Keeps the picker open while a theme bundle is still loading. */
    protected onDropDownClosing(event: IBaseCancelableBrowserEventArgs): void {
        event.cancel = this.isLoading();
    }

    private routeTitle(): string {
        const path = this.router.url.replace(/^\/+/, '');

        return path ? path.charAt(0).toUpperCase() + path.slice(1) : 'Products';
    }
}
