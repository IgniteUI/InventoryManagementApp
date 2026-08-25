export interface InventoryProduct {
    product: string;
    sku: string;
    supplier: string;
    weight: string;
    pkgDims: string;
    physOnHand: number;
    available: number;
    commited: number;
    dropship: boolean;
    archived: boolean;
    kits?: boolean;
}

export class Product implements InventoryProduct {

    get Product(): string {
        return this.product;
    }

    set Product(val) {
        this.product = val;
    }

    get SKU(): string {
        return this.sku;
    }

    set SKU(val) {
        this.sku = val;
    }

    get Supplier(): string {
        return this.supplier;
    }

    set Supplier(val) {
        this.supplier = val;
    }

    get Weight(): string {
        return this.weight;
    }

    set Weight(val) {
        this.weight = val;
    }

    get PkgDims(): string {
        return this.pkgDims;
    }

    set PkgDims(val) {
        this.pkgDims = val;
    }

    get PhysOnHand(): number {
        return this.physOnHand;
    }

    set PhysOnHand(val) {
        this.physOnHand = val;
    }

    get Available(): number {
        return this.available;
    }

    set Available(val) {
        this.available = val;
    }

    get Commited(): number  {
        return this.commited;
    }

    set Commited(val) {
        this.commited = val;
    }

    get Dropship(): boolean  {
        return this.dropship;
    }

    set Dropship(val) {
        this.dropship = val;
    }

    get Archived(): boolean  {
        return this.archived;
    }

    set Archived(val) {
        this.archived = val;
    }

    public product: string;
    public sku: string;
    public supplier: string;
    public weight: string;
    public pkgDims: string;
    public physOnHand: number;
    public available: number;
    public commited: number;
    public dropship: boolean;
    public archived: boolean;

    constructor() {
        this.product = '';
        this.sku = '';
        this.supplier = '';
        this.weight = '';
        this.pkgDims = '';
        this.physOnHand = 0;
        this.available = 0;
        this.commited = 0;
        this.dropship = false;
        this.archived = false;
    }

    public toRecord(): InventoryProduct {
        return {
            product: this.product,
            sku: this.sku,
            supplier: this.supplier,
            weight: this.weight,
            pkgDims: this.pkgDims,
            physOnHand: this.physOnHand,
            available: this.available,
            commited: this.commited,
            dropship: this.dropship,
            archived: this.archived
        };
    }
}
