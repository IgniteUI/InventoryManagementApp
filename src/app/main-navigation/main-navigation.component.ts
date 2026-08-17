import { Component, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
    IgxNavDrawerItemDirective,
    IgxNavDrawerMiniTemplateDirective,
    IgxNavDrawerTemplateDirective,
    IgxNavigationDrawerComponent
} from 'igniteui-angular/navigation-drawer';
import { IgxIconComponent } from 'igniteui-angular/icon';
import {
    IgxIconButtonDirective,
    IgxRippleDirective,
    IgxToggleActionDirective,
    IgxTooltipDirective,
    IgxTooltipTargetDirective
} from 'igniteui-angular/directives';

import { mainNavItems } from '../app.routes';

@Component({
    selector: 'app-main-navigation',
    templateUrl: './main-navigation.component.html',
    styleUrls: ['./main-navigation.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [
        RouterLink,
        RouterLinkActive,
        IgxNavigationDrawerComponent,
        IgxNavDrawerTemplateDirective,
        IgxNavDrawerMiniTemplateDirective,
        IgxNavDrawerItemDirective,
        IgxIconComponent,
        IgxIconButtonDirective,
        IgxRippleDirective,
        IgxToggleActionDirective,
        IgxTooltipDirective,
        IgxTooltipTargetDirective
    ]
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
