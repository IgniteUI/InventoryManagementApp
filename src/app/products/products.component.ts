import { AfterViewInit, Component, input, viewChild } from '@angular/core';
import { PRODUCTS, ProductRecord } from './localData';
import { Product } from './product';
import { DefaultSortingStrategy, FilteringExpressionsTree, FilteringLogic, GridSummaryCalculationMode, ISortingExpression, IgxBooleanFilteringOperand, IgxNumberFilteringOperand, IgxNumberSummaryOperand, IgxSummaryResult, SortingDirection, Transaction } from 'igniteui-angular/core';
import { GridSelectionMode, GridSummaryPosition, IgxColumnComponent, IgxGridEditingActionsComponent, IgxGridPinningActionsComponent } from 'igniteui-angular/grids/core';
import { FormsModule } from '@angular/forms';
import { IgxActionStripComponent } from 'igniteui-angular/action-strip';
import { IgxDialogComponent } from 'igniteui-angular/dialog';
import { IgxGridComponent } from 'igniteui-angular/grids/grid';
import { IgxToastComponent } from 'igniteui-angular/toast';
import { IgxIconComponent } from 'igniteui-angular/icon';
import {
    IgxInputDirective,
    IgxInputGroupComponent,
    IgxLabelDirective,
    IgxPrefixDirective,
    IgxSuffixDirective
} from 'igniteui-angular/input-group';
import {
    IgxButtonDirective,
    IgxDividerComponent,
    IgxIconButtonDirective,
    IgxRippleDirective
} from 'igniteui-angular/directives';


class NumberSummary {
    public operate(data: unknown[]): IgxSummaryResult[] {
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
    selector: 'app-products',
    templateUrl: './products.component.html',
    styleUrls: ['./products.component.scss'],
    imports: [
        FormsModule,
        IgxGridComponent,
        IgxColumnComponent,
        IgxActionStripComponent,
        IgxGridPinningActionsComponent,
        IgxGridEditingActionsComponent,
        IgxDialogComponent,
        IgxToastComponent,
        IgxIconComponent,
        IgxInputGroupComponent,
        IgxInputDirective,
        IgxLabelDirective,
        IgxPrefixDirective,
        IgxSuffixDirective,
        IgxButtonDirective,
        IgxIconButtonDirective,
        IgxDividerComponent,
        IgxRippleDirective
    ]
})
export class ProductsComponent implements AfterViewInit {
    public readonly grid = viewChild.required('grid', { read: IgxGridComponent });
    public readonly dialog = viewChild.required('dialogAdd', { read: IgxDialogComponent });
    public data: ProductRecord[];
    public product: Product = new Product();
    public numSummary = NumberSummary;
    title = 'grid';
    public selectionMode: GridSelectionMode = 'multiple';
    public transactionsData: Transaction[] = [];
    public searchText = '';
    public caseSensitive = false;
    public exactMatch = false;
    public expr: ISortingExpression[];

    /** Not bound by any caller today; kept as the component's public surface. */
    public readonly sku = input<string>();

    constructor() {
        this.data = PRODUCTS;
        this.expr = [
            { dir: SortingDirection.Asc, fieldName: "supplier", ignoreCase: false,
              strategy: DefaultSortingStrategy.instance() }
        ];
    }

    ngAfterViewInit(): void {
        this.transactionsData = this.grid().transactions.getAggregatedChanges(true);
        this.grid().transactions.onStateUpdate?.subscribe(() => {
            this.transactionsData = this.grid().transactions.getAggregatedChanges(true);
        });
        this.grid().summaryCalculationMode = GridSummaryCalculationMode.rootAndChildLevels;
        this.grid().summaryPosition = GridSummaryPosition.top;
        this.grid().showSummaryOnCollapse = true;
    }

    onMouseOver(event: Event, grid: IgxGridComponent, actionStrip: IgxActionStripComponent): void {
        const target = event.target as HTMLElement | null;

        if (target?.nodeName.toLowerCase() === 'igx-grid-cell') {
            const rowIndex = parseInt(target.getAttribute('data-rowindex') ?? '', 10);
            const row = grid.getRowByIndex(rowIndex);
            actionStrip.show(row);
        }
    }

    onMouseLeave(actionstrip: IgxActionStripComponent, event?: MouseEvent | FocusEvent): void {
        const related = event?.relatedTarget as HTMLElement | null;

        if (!event || related?.nodeName.toLowerCase() !== 'igx-drop-down-item') {
            actionstrip.hide();
        }
    }

    public clearSearch(): void {
        this.searchText = '';
        this.grid().clearSearch();
    }

    public searchKeyDown(ev: KeyboardEvent): void {
        if (ev.key === 'Enter' || ev.key === 'ArrowDown' || ev.key === 'ArrowRight') {
            ev.preventDefault();
            this.grid().findNext(this.searchText, this.caseSensitive, this.exactMatch);
        } else if (ev.key === 'ArrowUp' || ev.key === 'ArrowLeft') {
            ev.preventDefault();
            this.grid().findPrev(this.searchText, this.caseSensitive, this.exactMatch);
        }
    }

    public updateSearch(): void {
        this.caseSensitive = !this.caseSensitive;
        this.grid().findNext(this.searchText, this.caseSensitive, this.exactMatch);
    }

    public updateExactSearch(): void {
        this.exactMatch = !this.exactMatch;
        this.grid().findNext(this.searchText, this.caseSensitive, this.exactMatch);
    }

    public undo(): void {
        /* exit edit mode */
        this.grid().endEdit(/* commit the edit transaction */ false);
        this.grid().transactions.undo();
    }

    public redo(): void {
        this.grid().transactions.redo();
    }

    public commit(): void {
        this.grid().transactions.commit(this.data);
    }

    public get undoEnabled(): boolean {
        return this.grid().transactions.canUndo;
    }

    public get redoEnabled(): boolean {
        return this.grid().transactions.canRedo;
    }

    public get hasTransactions(): boolean {
        return this.grid().transactions.getAggregatedChanges(false).length > 0;
    }

    public addProduct(): void {
        const sku = this.product.SKU;
        this.grid().addRow(this.product);
        this.grid().cdr.detectChanges();
        this.cancel();
        this.grid().cdr.detectChanges();
        requestAnimationFrame(() => {
            const grid = this.grid();
            const index = grid.filteredSortedData
                ? grid.filteredSortedData.map(rec => rec.SKU).indexOf(sku)
                : grid.getRowByKey(sku)?.index;

            if (index !== undefined && index > -1) {
                grid.navigateTo(index, -1);
            }
        });
    }

    public cancel(): void {
        this.dialog().close();
        this.product = new Product();
    }

    public filterLowInventory(): void {
        this.grid().clearFilter();
        this.grid().filter("available", 13, IgxNumberFilteringOperand.instance().condition('lessThan'));
    }

    public filterTotalCommited(): void {
        this.grid().clearFilter();
        this.grid().filter("commited", 0, IgxNumberFilteringOperand.instance().condition('greaterThan'));
    }

    public filterOversold(): void {
        this.grid().clearFilter();
        this.grid().filter("commited", 200, IgxNumberFilteringOperand.instance().condition('greaterThan'));
    }

    public filterDropship(): void {
        this.grid().clearFilter();
        this.grid().filter("dropship", true, IgxBooleanFilteringOperand.instance().condition('true'));
    }

    public filterArchived(): void {
        this.grid().clearFilter();
        this.grid().filter("archived", true, IgxBooleanFilteringOperand.instance().condition('true'));
    }

    public filterKits(): void {
        this.grid().clearFilter();
        this.grid().filter("kits", true, IgxBooleanFilteringOperand.instance().condition('true'));
    }

    public filterActive(): void {
        this.grid().clearFilter();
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

        this.grid().filteringExpressionsTree = gridFilteringExpressionsTree;
    }
}
