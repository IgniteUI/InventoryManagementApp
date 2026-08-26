
/** A row of the Northwind-style reference set below. */
export interface OrderRecord {
    ProductID: number;
    ProductName: string;
    SupplierID: number;
    CategoryID: number;
    QuantityPerUnit?: string;
    UnitPrice: number;
    UnitsInStock: number;
    UnitsOnOrder: number;
    ReorderLevel: number;
    Discontinued: boolean;
    OrderDate: Date;
}

/** A row of the inventory the products grid is bound to. */
export interface ProductRecord {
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
    /** Only present on bundled products. */
    kits?: boolean;
}

export const DATA: OrderRecord[] = [{
  ProductID: 1,
  ProductName: "Chai",
  SupplierID: 1,
  CategoryID: 1,
  QuantityPerUnit: "10 boxes x 20 bags",
  UnitPrice: 18.0000,
  UnitsInStock: 39,
  UnitsOnOrder: 0,
  ReorderLevel: 10,
  Discontinued: false,
  OrderDate: new Date("2012-02-12")
}, {
  ProductID: 2,
  ProductName: "Chang",
  SupplierID: 1,
  CategoryID: 1,
  QuantityPerUnit: "24 - 12 oz bottles",
  UnitPrice: 19.0000,
  UnitsInStock: 17,
  UnitsOnOrder: 40,
  ReorderLevel: 25,
  Discontinued: true,
  OrderDate: new Date("2003-03-17")
}, {
  ProductID: 3,
  ProductName: "Aniseed Syrup",
  SupplierID: 1,
  CategoryID: 2,
  QuantityPerUnit: "12 - 550 ml bottles",
  UnitPrice: 10.0000,
  UnitsInStock: 13,
  UnitsOnOrder: 70,
  ReorderLevel: 25,
  Discontinued: false,
  OrderDate: new Date("2006-03-17")
}, {
  ProductID: 4,
  ProductName: "Chef Antons Cajun Seasoning",
  SupplierID: 2,
  CategoryID: 2,
  QuantityPerUnit: "48 - 6 oz jars",
  UnitPrice: 22.0000,
  UnitsInStock: 53,
  UnitsOnOrder: 0,
  ReorderLevel: 0,
  Discontinued: false,
  OrderDate: new Date("2016-03-17")
}, {
  ProductID: 5,
  ProductName: "Chef Antons Gumbo Mix",
  SupplierID: 2,
  CategoryID: 2,
  QuantityPerUnit: "36 boxes",
  UnitPrice: 21.3500,
  UnitsInStock: 0,
  UnitsOnOrder: 0,
  ReorderLevel: 0,
  Discontinued: true,
  OrderDate: new Date("2011-11-11")
}, {
  ProductID: 6,
  ProductName: "Grandmas Boysenberry Spread",
  SupplierID: 3,
  CategoryID: 2,
  QuantityPerUnit: "12 - 8 oz jars",
  UnitPrice: 25.0000,
  UnitsInStock: 0,
  UnitsOnOrder: 0,
  ReorderLevel: 25,
  Discontinued: false,
  OrderDate: new Date("2017-12-17")
}, {
  ProductID: 7,
  ProductName: "Uncle Bobs Organic Dried Pears",
  SupplierID: 3,
  CategoryID: 7,
  QuantityPerUnit: "12 - 1 lb pkgs.",
  UnitPrice: 30.0000,
  UnitsInStock: 150,
  UnitsOnOrder: 0,
  ReorderLevel: 10,
  Discontinued: false,
  OrderDate: new Date("2016-07-17")
}, {
  ProductID: 8,
  ProductName: "Northwoods Cranberry Sauce",
  SupplierID: 3,
  CategoryID: 2,
  QuantityPerUnit: "12 - 12 oz jars",
  UnitPrice: 40.0000,
  UnitsInStock: 6,
  UnitsOnOrder: 0,
  ReorderLevel: 0,
  Discontinued: false,
  OrderDate: new Date("2018-01-17")
}, {
  ProductID: 9,
  ProductName: "Mishi Kobe Niku",
  SupplierID: 4,
  CategoryID: 6,
  QuantityPerUnit: "18 - 500 g pkgs.",
  UnitPrice: 97.0000,
  UnitsInStock: 29,
  UnitsOnOrder: 0,
  ReorderLevel: 0,
  Discontinued: true,
  OrderDate: new Date("2010-02-17")
}, {
  ProductID: 10,
  ProductName: "Ikura",
  SupplierID: 4,
  CategoryID: 8,
  QuantityPerUnit: "12 - 200 ml jars",
  UnitPrice: 31.0000,
  UnitsInStock: 31,
  UnitsOnOrder: 0,
  ReorderLevel: 0,
  Discontinued: false,
  OrderDate: new Date("2008-05-17")
}, {
  ProductID: 11,
  ProductName: "Queso Cabrales",
  SupplierID: 5,
  CategoryID: 4,
  QuantityPerUnit: "1 kg pkg.",
  UnitPrice: 21.0000,
  UnitsInStock: 22,
  UnitsOnOrder: 30,
  ReorderLevel: 30,
  Discontinued: false,
  OrderDate: new Date("2009-01-17")
}, {
  ProductID: 12,
  ProductName: "Queso Manchego La Pastora",
  SupplierID: 5,
  CategoryID: 4,
  QuantityPerUnit: "10 - 500 g pkgs.",
  UnitPrice: 38.0000,
  UnitsInStock: 86,
  UnitsOnOrder: 0,
  ReorderLevel: 0,
  Discontinued: false,
  OrderDate: new Date("2015-11-17")
}, {
  ProductID: 13,
  ProductName: "Konbu",
  SupplierID: 6,
  CategoryID: 8,
  QuantityPerUnit: "2 kg box",
  UnitPrice: 6.0000,
  UnitsInStock: 24,
  UnitsOnOrder: 0,
  ReorderLevel: 5,
  Discontinued: false,
  OrderDate: new Date("2015-03-17")
}, {
  ProductID: 14,
  ProductName: "Tofu",
  SupplierID: 6,
  CategoryID: 7,
  QuantityPerUnit: "40 - 100 g pkgs.",
  UnitPrice: 23.2500,
  UnitsInStock: 35,
  UnitsOnOrder: 0,
  ReorderLevel: 0,
  Discontinued: false,
  OrderDate: new Date("2017-06-17")
}, {
  ProductID: 15,
  ProductName: "Genen Shouyu",
  SupplierID: 6,
  CategoryID: 2,
  QuantityPerUnit: "24 - 250 ml bottles",
  UnitPrice: 15.5000,
  UnitsInStock: 39,
  UnitsOnOrder: 0,
  ReorderLevel: 5,
  Discontinued: false,
  OrderDate: new Date("2014-03-17")
}, {
  ProductID: 16,
  ProductName: "Pavlova",
  SupplierID: 7,
  CategoryID: 3,
  QuantityPerUnit: "32 - 500 g boxes",
  UnitPrice: 17.4500,
  UnitsInStock: 29,
  UnitsOnOrder: 0,
  ReorderLevel: 10,
  Discontinued: false,
  OrderDate: new Date("2018-03-28")
}, {
  ProductID: 17,
  ProductName: "Alice Mutton",
  SupplierID: 7,
  CategoryID: 6,
  QuantityPerUnit: "20 - 1 kg tins",
  UnitPrice: 39.0000,
  UnitsInStock: 0,
  UnitsOnOrder: 0,
  ReorderLevel: 0,
  Discontinued: true,
  OrderDate: new Date("2015-08-17")
}, {
  ProductID: 18,
  ProductName: "Carnarvon Tigers",
  SupplierID: 7,
  CategoryID: 8,
  QuantityPerUnit: "16 kg pkg.",
  UnitPrice: 62.5000,
  UnitsInStock: 42,
  UnitsOnOrder: 0,
  ReorderLevel: 0,
  Discontinued: false,
  OrderDate: new Date("2005-09-27")
}, {
  ProductID: 19,
  ProductName: "Teatime Chocolate Biscuits",
  SupplierID: 8,
  CategoryID: 3,
  QuantityPerUnit: "",
  UnitPrice: 9.2000,
  UnitsInStock: 25,
  UnitsOnOrder: 0,
  ReorderLevel: 5,
  Discontinued: false,
  OrderDate: new Date("2001-03-17")
}, {
  ProductID: 20,
  ProductName: "Sir Rodneys Marmalade",
  SupplierID: 8,
  CategoryID: 3,
  QuantityPerUnit: undefined,
  UnitPrice: 4.5,
  UnitsInStock: 40,
  UnitsOnOrder: 0,
  ReorderLevel: 0,
  Discontinued: false,
  OrderDate: new Date("2005-03-17")
}
];

export const PRODUCTS: ProductRecord[] = [
  {product:"Apple Watch 5 Aluminum",sku:"APMWV72LLA",supplier:"Apple",weight:"0.86 lb",pkgDims:"44 x 38 x 10.74 mm",physOnHand:0,available:0,commited:0,dropship:false,archived:false},
  {product:"Apple 10.2\" iPad (Late 2019, 128GB, Wi-Fi + 4G LTE, Gray)",sku:"APIPWC128G10",supplier:"Apple",weight:"1.94 lb",pkgDims:"10 x 7 x 2\"",physOnHand:1200,available:1200,commited:0,dropship:true,archived:false},
  {product:"Apple 16\" MacBook Pro (Mid 2020, Silver)",sku:"APZ0Y3MVVM76",supplier:"Apple",weight:"8.385 lb",pkgDims:"Not Set",physOnHand:99,available:99,commited:0,dropship:false,archived:false},
  {product:"Apple 16\" MacBook Pro (Mid 2020, Space Gray)",sku:"APZ0Y0MVVK77",supplier:"Apple",weight:"Not Set",pkgDims:"Not Set",physOnHand:111,available:109,commited:2,dropship:false,archived:false},
  {product:"Apple 27\" iMac with Retina 5K Display (Mid 2020)",sku:"APZ0ZXMXWV06",supplier:"Apple",weight:"30.48 lb",pkgDims:"30.8 x 24.1 x 10.8\"",physOnHand:96,available:94,commited:2,dropship:false,archived:false},
  {product:"Apple 21.5\" iMac with Retina 4K Display (Early 2019)",sku:"APMRT4223",supplier:"Apple",weight:"20.665 lb",pkgDims:"26.1 x 21.7 x 9\"",physOnHand:16,available:16,commited:0,dropship:false,archived:true},
  {product:"Apple Clear Case for iPhone 11 Pro",sku:"APMWYK2ZMA",supplier:"Apple",weight:"0.07 lb",pkgDims:"24.55 x 10 x 1\"",physOnHand:18,available:15,commited:1,dropship:true,archived:false},
  {product:"Apple iPhone 11 Pro White + Clear Case",sku:"APMWYK2WDI",supplier:"Apple",weight:"0.075 lb",pkgDims:"24.55 x 10 x 1\"",physOnHand:11,available:14,commited:2,dropship:false,archived:false,kits:true},
  {product:"Canon EOS R5 (Body Only)",sku:"CAER5",supplier:"Canon",weight:"3.56 lb",pkgDims:"Not Set",physOnHand:127,available:12,commited:0,dropship:true,archived:false},
  {product:"Canon EOS R6 (Body Only)",sku:"CAER6",supplier:"Canon",weight:"3.31 lb",pkgDims:"Not Set",physOnHand:250,available:240,commited:0,dropship:false,archived:true},
  {product:"Canon Speedlite 600EX II-RT",sku:"CA600EX2",supplier:"Canon",weight:"1.93 lb",pkgDims:"Not Set",physOnHand:13,available:12,commited:0,dropship:true,archived:false},
  {product:"Canon RF 24-70mm f/2.8L IS USM Lens",sku:"CA2470RF",supplier:"Canon",weight:"2.7 lb",pkgDims:"10.1 x 5.5 x 5.4\"",physOnHand:16,available:10,commited:6,dropship:false,archived:false},
  {product:"Canon RF 15-35mm f/2.8L IS USM Lens",sku:"CA1535RF",supplier:"Canon",weight:"2.7 lb",pkgDims:"9.9 x 5.4 x 5.4\"",physOnHand:23,available:20,commited:3,dropship:false,archived:false},
  {product:"Canon RF 85mm f/1.2L USM DS Lens",sku:"CA8512DSRF",supplier:"Canon",weight:"3.5 lb",pkgDims:"11 x 10 x 6\"",physOnHand:20,available:20,commited:0,dropship:false,archived:false},
  {product:"Canon EOS-1D X Mark II DSLR Camera (Body Only)",sku:"CAE1DX2",supplier:"Canon",weight:"7.2 lb",pkgDims:"9.5 x 8.05 x 7.7\"",physOnHand:67,available:60,commited:7,dropship:true,archived:false},
  {product:"Canon EOS-1D X Mark III DSLR Camera (Body Only)",sku:"CAE1DX3",supplier:"Canon",weight:"6.95 lb",pkgDims:"11 x 11 x 9\"",physOnHand:121,available:21,commited:100,dropship:false,archived:false},
  {product:"Canon EOS 5DS R DSLR Camera (Body Only)",sku:"CAE5DSR",supplier:"Canon",weight:"3.765 lb",pkgDims:"9.8 x 7.25 x 5.9\"",physOnHand:19,available:19,commited:0,dropship:false,archived:false},
  {product:"Canon EOS 5D Mark IV DSLR Camera (Body Only)",sku:"CAE5D4ACK",supplier:"Canon",weight:"4.555 lb",pkgDims:"9.8 x 7.35 x 5.85\"",physOnHand:180,available:180,commited:0,dropship:true,archived:false},
  {product:"Canon RF 28-70mm f/2L USM Lens",sku:"CA28702LRF",supplier:"Canon",weight:"4.0 lb",pkgDims:"Not Set",physOnHand:15,available:10,commited:0,dropship:false,archived:false},
  {product:"Canon LP-E6N Lithium-Ion Battery Pack",sku:"CALPE6N",supplier:"Canon",weight:"0.25 lb",pkgDims:"7.1 x 2.8 x 1.2\"",physOnHand:312,available:9,commited:303,dropship:false,archived:false},
  {product:"DJI Pocket 2 Gimbal",sku:"DJOP2",supplier:"DJI",weight:"4.1 oz",pkgDims:"4.9 x 1.5 x 1.2\"",physOnHand:213,available:189,commited:24,dropship:true,archived:false},
  {product:"DJI Mavic 2 Pro",sku:"DJMAVIC2P",supplier:"DJI",weight:"5.61 lb",pkgDims:"11.3 x 11.05 x 4.35\"",physOnHand:112,available:110,commited:2,dropship:false,archived:false},
  {product:"DJI Phantom 4 Pro Version 2.0 Quadcopter",sku:"DJP4P20NA",supplier:"DJI",weight:"10.2 lb",pkgDims:"16.5 x 13.5 x 9.25\"",physOnHand:78,available:70,commited:8,dropship:false,archived:false},
  {product:"DJI RS 2 Gimbal Stabilizer",sku:"DJRONINS2",supplier:"DJI",weight:"7.28 lb",pkgDims:"13.2 x 10.9 x 6.5\"",physOnHand:100,available:100,commited:0,dropship:true,archived:false},
  {product:"DJI Mavic Air 2",sku:"DJMAVICAIR2",supplier:"DJI",weight:"4.385 lb",pkgDims:"8.6 x 7.4 x 5.6\"",physOnHand:17,available:15,commited:2,dropship:false,archived:false},
  {product:"LG CXPUA 77\" Class HDR 4K UHD Smart OLED TV",sku:"LGOLED77CXPU",supplier:"LG",weight:"103 lb",pkgDims:"74 x 44.5 x 11\"",physOnHand:206,available:200,commited:6,dropship:false,archived:false},
  {product:"LG GXPUA 65\" Class HDR 4K UHD Smart OLED TV",sku:"LGOLED65GXPU",supplier:"LG",weight:"65 lb",pkgDims:"64.7 x 38 x 7.5\"",physOnHand:89,available:89,commited:0,dropship:true,archived:false},
  {product:"LG Q70 64GB Smartphone (Unlocked, Mirror Black)",sku:"LGQ70",supplier:"LG",weight:"0.9 lb",pkgDims:"11.8 x 7.4 x 4.5\"",physOnHand:314,available:14,commited:300,dropship:false,archived:false},
  {product:"LG Q70 64GB Smartphone Blue + Clear Case",sku:"LGQ71",supplier:"LG",weight:"0.95 lb",pkgDims:"11.8 x 7.4 x 4.5\"",physOnHand:224,available:34,commited:90,dropship:false,archived:false,kits:true},
  {product:"LG K31 32GB Smartphone (Unlocked)",sku:"LGK31SLV",supplier:"LG",weight:"0.63 lb",pkgDims:"6.4 x 3.4 x 2.1\"",physOnHand:900,available:820,commited:80,dropship:false,archived:false},
  {product:"LG K31 32GB Smartphone Black + Black Leather Case",sku:"LGK32SLM",supplier:"LG",weight:"0.66 lb",pkgDims:"6.4 x 3.4 x 2.1\"",physOnHand:200,available:120,commited:50,dropship:false,archived:false,kits:true},
  {product:"Sennheiser EW 112P G4",sku:"SEEW112PG4A",supplier:"Sennheiser",weight:"1.85 lb",pkgDims:"16.05 x 7.25 x 3\"",physOnHand:17,available:17,commited:0,dropship:false,archived:true},
  {product:"Sennheiser EW 100 G4",sku:"SEEW100ENGAK",supplier:"Sennheiser",weight:"4.65 lb",pkgDims:"14.3 x 12.05 x 6.35\"",physOnHand:90,available:80,commited:10,dropship:true,archived:false},
  {product:"Sennheiser HD 650 Stereo Reference Headphones",sku:"SEHD650",supplier:"Sennheiser",weight:"1.35 lb",pkgDims:"12.7 x 10.15 x 4.35\"",physOnHand:156,available:56,commited:100,dropship:false,archived:false},
  {product:"Sennheiser HD 26 PRO Headphones",sku:"SEHD26PRO",supplier:"Sennheiser",weight:"1.05 lb",pkgDims:"9.9 x 7.4 x 3.3\"",physOnHand:212,available:200,commited:12,dropship:false,archived:false},
  {product:"Sennheiser HD 600 Circumaural Headphones",sku:"SEHD600",supplier:"Sennheiser",weight:"1.2 lb",pkgDims:"12.9 x 10.2 x 4.35\"",physOnHand:84,available:81,commited:3,dropship:false,archived:false},
  {product:"Sony Alpha a7S III Mirrorless Digital Camera (Body Only)",sku:"SOA7S3",supplier:"Sony",weight:"3.15 lb",pkgDims:"9.6 x 6.1 x 5.6\"",physOnHand:112,available:110,commited:2,dropship:false,archived:false},
  {product:"Sony Alpha a9 II Mirrorless Digital Camera (Body Only)",sku:"SOA92",supplier:"Sony",weight:"3.395 lb",pkgDims:"9.6 x 6.1 x 5.6\"",physOnHand:100,available:99,commited:1,dropship:false,archived:false},
  {product:"Sony Alpha a7R IV Mirrorless Digital Camera (Body Only)",sku:"SOA7R4",supplier:"Sony",weight:"3.05 lb",pkgDims:"9.7 x 6.1 x 5.5\"",physOnHand:90,available:90,commited:0,dropship:false,archived:false},
  {product:"Sony Alpha a7 III Mirrorless Digital Camera (Body Only)",sku:"SOA73",supplier:"Sony",weight:"2.5 lb",pkgDims:"8.1 x 6 x 5.4\"",physOnHand:55,available:55,commited:0,dropship:false,archived:false},
  {product:"Sony FE 20mm f/1.8 G Lens",sku:"SO2018G",supplier:"Sony",weight:"1.48 lb",pkgDims:"8.6 x 4.7 x 4.6\"",physOnHand:12,available:11,commited:1,dropship:true,archived:false},
  {product:"Sony FE 24mm f/1.4 GM Lens",sku:"SO2414GM",supplier:"Sony",weight:"1.93 lb",pkgDims:"6.85 x 5.65 x 5.1\"",physOnHand:90,available:61,commited:29,dropship:false,archived:false},
  {product:"Sony FE 70-200mm f/2.8 GM OSS Lens with UV Filter Kit",sku:"SO7020028GMF",supplier:"Sony",weight:"0.295 lb",pkgDims:"4.9 x 4 x 0.9\"",physOnHand:11,available:11,commited:0,dropship:false,archived:false},
  {product:"Sony FE 24-70mm f/2.8 GM Lens",sku:"SO247028GM",supplier:"Sony",weight:"3.01 lb",pkgDims:"8.35 x 5.7 x 5.1\"",physOnHand:12,available:9,commited:3,dropship:true,archived:false},
  {product:"Sony Cyber-shot DSC-RX100 VII",sku:"SODSCRX1007",supplier:"Sony",weight:"1.05 lb",pkgDims:"9.8 x 7.1 x 6.4\"",physOnHand:900,available:900,commited:0,dropship:false,archived:true},
  {product:"Sony ZV-1 Digital Camera (Black)",sku:"SOZV1",supplier:"Sony",weight:"0.935 lb",pkgDims:"6.2 x 4.7 x 2.9\"",physOnHand:781,available:780,commited:1,dropship:true,archived:false},
  {product:"Sony MDR-7506 Headphones",sku:"SOMDR7506",supplier:"Sony",weight:"1.35 lb",pkgDims:"9.7 x 7.4 x 3.6\"",physOnHand:1251,available:1001,commited:250,dropship:true,archived:false},
  {product:"Sony Cyber-shot DSC-RX10 IV Digital Camera",sku:"SODSCRX10M4",supplier:"Sony",weight:"3.555 lb",pkgDims:"8.5 x 6.5 x 6.4\"",physOnHand:1200,available:1200,commited:0,dropship:false,archived:false},
  {product:"WD 2TB My Passport Wireless SSD",sku:"WEBAMJ0020BG",supplier:"WD",weight:"1.55 lb",pkgDims:"7.8 x 6.1 x 2.2\"",physOnHand:611,available:600,commited:11,dropship:false,archived:false},
  {product:"WD 1TB My Passport Wireless Pro USB 3.0",sku:"WESSMPWL1000",supplier:"WD",weight:"1.345 lb",pkgDims:"7.8 x 6.1 x 2.25\"",physOnHand:321,available:21,commited:300,dropship:false,archived:false},
  {product:"WD My Cloud Home 8TB 1-Bay Personal Cloud NAS",sku:"WEBVXC0080HW",supplier:"WD",weight:"3.28 lb",pkgDims:"9 x 8.1 x 3.65\"",physOnHand:190,available:90,commited:100,dropship:false,archived:false},
  {product:"WD 3TB Red 5400 rpm SATA III 3.5\" Internal NAS HDD",sku:"WEIDDTNW3",supplier:"WD",weight:"1.67 lb",pkgDims:"7.55 x 5.05 x 2.55\"",physOnHand:400,available:140,commited:260,dropship:false,archived:false},
  {product:"WD 2TB Desktop Everyday SATA III 3.5\" Internal HDD",sku:"WEIDDM2",supplier:"WD",weight:"1.25 lb",pkgDims:"7.55 x 5 x 2.5\"",physOnHand:822,available:801,commited:21,dropship:false,archived:false}
  ]

