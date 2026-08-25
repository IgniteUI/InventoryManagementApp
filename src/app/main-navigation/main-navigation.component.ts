import { Component, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { IgxNavDrawerItemDirective, IgxNavDrawerMiniTemplateDirective, IgxNavDrawerTemplateDirective, IgxNavigationDrawerComponent } from 'igniteui-angular/navigation-drawer';
import { IgxIconComponent } from 'igniteui-angular/icon';
import { IgxToggleActionDirective, IgxTooltipDirective, IgxTooltipTargetDirective } from 'igniteui-angular/directives';
import { mainNavItems } from '../app-routing.module';

import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-main-navigation',
    templateUrl: './main-navigation.component.html',
    styleUrls: ['./main-navigation.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [IgxNavigationDrawerComponent, IgxNavDrawerTemplateDirective, IgxNavDrawerItemDirective, RouterLink, RouterLinkActive, IgxIconComponent, IgxToggleActionDirective, IgxNavDrawerMiniTemplateDirective, IgxTooltipTargetDirective, IgxTooltipDirective]
})
export class MainNavigationComponent implements OnInit {
    public mainNavItems = mainNavItems;

    public drawerState = {
        miniTemplate: true,
        open: true,
        pin: false
    };

    @ViewChild(IgxNavigationDrawerComponent, {static: true})
    public drawer!: IgxNavigationDrawerComponent;

    constructor() {
    }

    ngOnInit(): void {
    }
}
