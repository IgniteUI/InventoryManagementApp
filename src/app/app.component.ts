import { Component, ChangeDetectionStrategy } from '@angular/core';
import { IgxIconService } from 'igniteui-angular/icon';
import { finance } from '@igniteui/material-icons-extended';
import { MainNavigationComponent } from './main-navigation/main-navigation.component';
import { UserNavigationComponent } from './user-navigation/user-navigation.component';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MainNavigationComponent, UserNavigationComponent, RouterOutlet]
})

export class AppComponent {
    constructor(private iconService: IgxIconService) {
    this.addIcons();
    }

    addIcons(): void {
        for (const icon of [...finance]) {
            this.iconService.addSvgIconFromText(icon.name, icon.value, 'imx-icons');
        }
    }

}

