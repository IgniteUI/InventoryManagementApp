import { Component, OnInit, ViewChild } from '@angular/core';
import { IgxNavigationDrawerComponent } from 'igniteui-angular/navigation-drawer';
import { mainNavItems } from '../app-routing.module';

@Component({
    selector: 'app-main-navigation',
    templateUrl: './main-navigation.component.html',
    styleUrls: ['./main-navigation.component.scss'],
    standalone: false
})
export class MainNavigationComponent implements OnInit {
    public mainNavItems = mainNavItems;

    public drawerState = {
        miniTemplate: true,
        open: true,
        pin: false
    };

    @ViewChild(IgxNavigationDrawerComponent, {static: true})
    public drawer: IgxNavigationDrawerComponent;

    constructor() {
    }

    ngOnInit(): void {
    }
}
