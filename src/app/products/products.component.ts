import { Component, OnInit, ViewChild, Input, Output, EventEmitter, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { PRODUCTS } from './localData';
import { InventoryProduct, Product } from './product';
import { DefaultSortingStrategy, FilteringExpressionsTree, FilteringLogic, GridSummaryCalculationMode, ISortingExpression, IgxBooleanFilteringOperand, IgxNumberFilteringOperand, IgxSummaryResult, IgxTransactionService, SortingDirection, Transaction } from 'igniteui-angular/core';
import { IgxActionStripComponent } from 'igniteui-angular/action-strip';
import { IgxDialogComponent } from 'igniteui-angular/dialog';
import { IgxGridComponent } from 'igniteui-angular/grids/grid';
import { GridSelectionMode, GridSummaryPosition, IgxColumnComponent, IgxGridEditingActionsComponent, IgxGridPinningActionsComponent, IgxGridTransaction, IgxNumberSummaryOperand } from 'igniteui-angular/grids/core';
import { IgxToastComponent } from 'igniteui-angular/toast';
import { IgxButtonDirective, IgxDividerDirective, IgxIconButtonDirective } from 'igniteui-angular/directives';
import { IgxInputDirective, IgxInputGroupComponent, IgxLabelDirective, IgxPrefixDirective, IgxSuffixDirective } from 'igniteui-angular/input-group';
import { IgxIconComponent } from 'igniteui-angular/icon';

import { FormsModule } from '@angular/forms';


class NumberSummary {
    public operate(data: number[]): IgxSummaryResult[] {
        const result = [];
        result.push({
            key: 'min',
            label: 'Min',
            summaryResult: IgxNumberSummaryOperand.min(data)
        });
        result.push({
            key: 'max',
            label: 'Max',
            summaryResult: IgxNumberSummaryOperand.max(data)
        });
        result.push({
            key: 'sum',
            label: 'Sum',
            summaryResult: IgxNumberSummaryOperand.sum(data)
        });
        return result;
    }
}

@Component({
    providers: [
        { provide: IgxGridTransaction, useClass: IgxTransactionService }
    ],
    selector: 'app-products',
    templateUrl: './products.component.html',
    styleUrls: ['./products.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [IgxButtonDirective, IgxDividerDirective, IgxInputGroupComponent, IgxPrefixDirective, IgxIconComponent, FormsModule, IgxInputDirective, IgxSuffixDirective, IgxGridComponent, IgxColumnComponent, IgxActionStripComponent, IgxGridPinningActionsComponent, IgxGridEditingActionsComponent, IgxToastComponent, IgxDialogComponent, IgxLabelDirective, IgxIconButtonDirective]
})
export class ProductsComponent implements OnInit {
    @ViewChild('grid', {read: IgxGridComponent, static: true}) public grid!: IgxGridComponent;
    @ViewChild('actionstrip') actionStrip!: IgxActionStripComponent;
    @ViewChild('dialogAdd', {read: IgxDialogComponent, static: true})
    public dialog!: IgxDialogComponent;
    @ViewChild('toast', {read: IgxToastComponent, static: false})
    public toast!: IgxToastComponent;
    public data: InventoryProduct[];
    public product = new Product();
    public numSummary = NumberSummary;
    title = 'grid';
    public selectionMode: GridSelectionMode = GridSelectionMode.multiple;
    public transactionsData: Transaction[] = [];
    public searchText = '';
    public caseSensitive = false;
    public exactMatch = false;
    public expr: ISortingExpression[];

    @Input()
    public sku = '';

    constructor() {
        this.data = PRODUCTS;
        this.expr = [
            { dir: SortingDirection.Asc, fieldName: "supplier", ignoreCase: false,
              strategy: DefaultSortingStrategy.instance() }
        ];
    }

    ngOnInit(): void {
        this.transactionsData = this.grid.transactions.getAggregatedChanges(true);
        this.grid.transactions.onStateUpdate?.subscribe(() => {
            this.transactionsData = this.grid.transactions.getAggregatedChanges(true);
        });
        this.grid.summaryCalculationMode = GridSummaryCalculationMode.rootAndChildLevels;
        this.grid.summaryPosition = GridSummaryPosition.top;
        this.grid.showSummaryOnCollapse = true;
    }

    onMouseOver(event: MouseEvent, grid: IgxGridComponent, actionStrip: IgxActionStripComponent): void {
        const target = event.target;
        if (target instanceof HTMLElement && target.nodeName.toLowerCase() === 'igx-grid-cell') {
            const rowIndex = Number.parseInt(target.dataset['rowindex'] ?? '', 10);
            const row = grid.getRowByIndex(rowIndex);
            actionStrip.show(row);
        }
    }

    onMouseLeave(actionStrip: IgxActionStripComponent, event?: MouseEvent): void {
        const relatedTarget = event?.relatedTarget;
        if (!(relatedTarget instanceof HTMLElement) || relatedTarget.nodeName.toLowerCase() !== 'igx-drop-down-item') {
            actionStrip.hide();
        }
    }

    public clearSearch(): void {
        this.searchText = '';
        this.grid.clearSearch();
    }

    public searchKeyDown(ev: KeyboardEvent): void {
        if (ev.key === 'Enter' || ev.key === 'ArrowDown' || ev.key === 'ArrowRight') {
            ev.preventDefault();
            this.grid.findNext(this.searchText, this.caseSensitive, this.exactMatch);
        } else if (ev.key === 'ArrowUp' || ev.key === 'ArrowLeft') {
            ev.preventDefault();
            this.grid.findPrev(this.searchText, this.caseSensitive, this.exactMatch);
        }
    }

    public updateSearch(): void {
        this.caseSensitive = !this.caseSensitive;
        this.grid.findNext(this.searchText, this.caseSensitive, this.exactMatch);
    }

    public updateExactSearch(): void {
        this.exactMatch = !this.exactMatch;
        this.grid.findNext(this.searchText, this.caseSensitive, this.exactMatch);
    }

    public undo(): void {
        /* exit edit mode */
        this.grid.endEdit(/* commit the edit transaction */ false);
        this.grid.transactions.undo();
    }

    public redo(): void {
        this.grid.transactions.redo();
    }

    public commit(): void {
        this.grid.transactions.commit(this.data);
    }

    public get undoEnabled(): boolean {
        return this.grid.transactions.canUndo;
    }

    public get redoEnabled(): boolean {
        return this.grid.transactions.canRedo;
    }

    public get hasTransactions(): boolean {
        return this.grid.transactions.getAggregatedChanges(false).length > 0;
    }

    public addProduct(): void {
        const product = this.product.toRecord();
        const sku = product.sku;
        this.grid.addRow(product);
        this.grid.cdr.detectChanges();
        this.cancel();
        this.grid.cdr.detectChanges();
        requestAnimationFrame(() => {
            const row = this.grid.getRowByKey(sku);
            const index = this.grid.filteredSortedData
                ? this.grid.filteredSortedData.findIndex((record: InventoryProduct) => record.sku === sku)
                : row?.index;
            if (index !== undefined && index >= 0) {
                this.grid.navigateTo(index, -1);
            }
        });
    }

    public cancel(): void {
        this.dialog.close();
        this.product = new Product();
    }

    public filterLowInventory(): void {
        this.grid.clearFilter();
        this.grid.filter("available", 13, IgxNumberFilteringOperand.instance().condition('lessThan'));
    }

    public filterTotalCommited(): void {
        this.grid.clearFilter();
        this.grid.filter("commited", 0, IgxNumberFilteringOperand.instance().condition('greaterThan'));
    }

    public filterOversold(): void {
        this.grid.clearFilter();
        this.grid.filter("commited", 200, IgxNumberFilteringOperand.instance().condition('greaterThan'));
    }

    public filterDropship(): void {
        this.grid.clearFilter();
        this.grid.filter("dropship", true, IgxBooleanFilteringOperand.instance().condition('true'));
    }

    public filterArchived(): void {
        this.grid.clearFilter();
        this.grid.filter("archived", true, IgxBooleanFilteringOperand.instance().condition('true'));
    }

    public filterKits(): void {
        this.grid.clearFilter();
        this.grid.filter("kits", true, IgxBooleanFilteringOperand.instance().condition('true'));
    }

    public filterActive(): void {
        this.grid.clearFilter();
        const gridFilteringExpressionsTree = new FilteringExpressionsTree(FilteringLogic.And);
        const availableFilteringExpressionsTree = new FilteringExpressionsTree(FilteringLogic.And, "available");
        const availableExpression = {
            condition: IgxNumberFilteringOperand.instance().condition('greaterThan'),
            fieldName: "available",
            ignoreCase: true,
            searchVal: 0
        };
        availableFilteringExpressionsTree.filteringOperands.push(availableExpression);
        gridFilteringExpressionsTree.filteringOperands.push(availableFilteringExpressionsTree);

        const physOnHandFilteringExpressionsTree = new FilteringExpressionsTree(FilteringLogic.And, "physOnHand");
        const physOnHandExpression = {
            condition: IgxNumberFilteringOperand.instance().condition("greaterThan"),
            fieldName: "physOnHand",
            ignoreCase: true,
            searchVal: 0
        };
        physOnHandFilteringExpressionsTree.filteringOperands.push(physOnHandExpression);
        gridFilteringExpressionsTree.filteringOperands.push(physOnHandFilteringExpressionsTree);

        this.grid.filteringExpressionsTree = gridFilteringExpressionsTree;
    }
}
