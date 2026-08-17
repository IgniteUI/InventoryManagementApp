import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IgxIconService } from 'igniteui-angular/icon';
import { finance } from '@igniteui/material-icons-extended';

import { MainNavigationComponent } from './main-navigation/main-navigation.component';
import { UserNavigationComponent } from './user-navigation/user-navigation.component';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterOutlet, MainNavigationComponent, UserNavigationComponent]
})

export class AppComponent implements OnInit {
    constructor(private iconService: IgxIconService) {
    }

    addIcons(): void {
        for (const icon of [...finance]) {
            this.iconService.addSvgIconFromText(icon.name, icon.value, 'imx-icons');
        }
    }

    ngOnInit(): void {
        this.addIcons();
    }
}

