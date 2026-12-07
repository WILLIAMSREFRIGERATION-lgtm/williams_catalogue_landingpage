/**
 * Williams Refrigeration India — Structured Product Catalogue Data
 * Sourced strictly from verified commercial technical files & cloud brochure assets.
 *
 * 5 Updated Categories:
 * 1. Ice Cream (6 Products: Stella, Sierra ICD, Shea, Shiloh, Smart, Snowgel)
 * 2. Display Cabinet (8 Products: Shannon, Silya, Sherin, Stellina, Stellar, Slavia, StellarSphire, Scenic-Prima)
 * 3. Refrigeration Cabinet (9 Products: Open Deck, Refrigerated Cabinets, Blast Freezer, Hot/Cold Holding Cabinet, R290 Refrigerated Counter, Refrigerated Counter - Regular, Back Bar Cooler, Wine Chiller, Dual Temp Cabinet)
 * 4. Drop In Series (1 Product: Drop-In Series)
 * 5. Confectionery (5 Products: Sibyl, Sierra Pastry, Skyler, Steffania, Sonnet)
 *
 * Total: 29 Verified Commercial Models
 */

window.WILLIAMS_CATEGORIES = [
  {
    id: 'ice-cream',
    slug: 'ice-cream',
    name: 'Ice Cream',
    folderName: 'Ice Cream Display',
    productCount: 5
  },
  {
    id: 'display-cabinets',
    slug: 'display-cabinets',
    name: 'Display Cabinet',
    folderName: 'Display Cabinets',
    productCount: 7
  },
  {
    id: 'refrigeration-cabinat',
    slug: 'refrigeration-cabinat',
    name: 'Refrigeration Cabinet',
    folderName: 'Commercial Refrigerations',
    productCount: 12
  },
  {
    id: 'drop-in-series',
    slug: 'drop-in-series',
    name: 'Drop In Series',
    folderName: 'Drop In',
    productCount: 1
  },
  {
    id: 'confectionery',
    slug: 'confectionery',
    name: 'Confectionery',
    folderName: 'Display Cabinets',
    productCount: 5
  }
];

window.WILLIAMS_PRODUCTS = [
  /* =========================================================================
     FEATURED / UPDATED CATALOGUE MODELS (Top Priority in All Equipment)
     ========================================================================= */
  {
    id: 'comm-hot-cold-banquet-trolley',
    slug: 'hot-cold-holding-cabinet',
    oldSlug: 'hot-cold-banquet-trolley-r290',
    name: 'Hot/Cold Holding Cabinet',
    category: 'refrigeration-cabinat',
    categoryLabel: 'Refrigeration Cabinet',
    pdfFileName: 'Hot & Cold Banquet Trolley R290.pdf',
    pdfPath: 'https://drive.google.com/file/d/1lAWNPWxPyWV6pGAzc5lXsWj9M72qW2l4/view?usp=drivesdk',
    pdfSizeKB: 1708.7,
    badge: null
  },
  {
    id: 'disp-scenic-prima',
    slug: 'scenic-prima',
    name: 'Scenic-Prima',
    category: 'display-cabinets',
    categoryLabel: 'Display Cabinet',
    pdfFileName: 'Scenic-Prima.pdf',
    pdfPath: 'https://drive.google.com/file/d/1DKceNr7Z_QRDKk0qtw21x_J9RO_tfBmd/view?usp=drivesdk',
    pdfSizeKB: 997.5,
    badge: null
  },
  {
    id: 'disp-shannon',
    slug: 'shannon',
    name: 'Shannon',
    category: 'display-cabinets',
    categoryLabel: 'Display Cabinet',
    pdfFileName: 'Shannon.pdf',
    pdfPath: 'https://drive.google.com/file/d/1_8IJ1p6776SAzfalznOonYfpokeLTM4a/view?usp=drivesdk',
    pdfSizeKB: 1476.9,
    badge: null
  },
  {
    id: 'conf-skyler',
    slug: 'skyler',
    name: 'Skyler',
    category: 'confectionery',
    categoryLabel: 'Confectionery',
    pdfFileName: 'Skyler.pdf',
    pdfPath: 'https://drive.google.com/file/d/1gdcoKHdLNWUwkW_yCLS0_67KUAyIl3Fb/view?usp=drivesdk',
    pdfSizeKB: 1230.2,
    badge: 'Hot Selling'
  },
  {
    id: 'ice-shea',
    slug: 'shea',
    name: 'Shea',
    category: 'ice-cream',
    categoryLabel: 'Ice Cream',
    pdfFileName: 'Shea.pdf',
    pdfPath: 'https://drive.google.com/file/d/1NmPegyVE9rMMGd5VHTDLijUnQfUUOWj8/view?usp=drivesdk',
    pdfSizeKB: 875.7,
    badge: null
  },
  {
    id: 'refrig-chiller',
    slug: 'refrigerated-cabinets',
    oldSlug: 'chiller',
    name: 'Refrigerated Cabinets',
    category: 'refrigeration-cabinat',
    categoryLabel: 'Refrigeration Cabinet',
    pdfFileName: 'R290 Refrigerated Cabinets.pdf',
    pdfPath: 'https://drive.google.com/file/d/1ePHKyqHGOBId5frxY_4BNDp02yWh8y6V/view?usp=drivesdk',
    pdfSizeKB: 1145.9,
    badge: null
  },
  {
    id: 'comm-blast-freezer',
    slug: 'blast-freezer',
    name: 'Blast Freezer',
    category: 'refrigeration-cabinat',
    categoryLabel: 'Refrigeration Cabinet',
    pdfFileName: 'Blast Freezer.pdf',
    pdfPath: 'https://drive.google.com/file/d/11xfPrWGiPUj4lc-2bI-9MC4dEAHX3Qc8/view?usp=drivesdk',
    pdfSizeKB: 1114.8,
    badge: 'Hot Selling'
  },
  {
    id: 'comm-back-bar-cooler',
    slug: 'back-bar-cooler',
    name: 'Back Bar Cooler',
    category: 'refrigeration-cabinat',
    categoryLabel: 'Refrigeration Cabinet',
    pdfFileName: 'Back Bar cooler.pdf',
    pdfPath: 'https://drive.google.com/file/d/1wL-hkj62PACfCFF1E4NKAKApwZ1OMjAd/view?usp=drivesdk',
    pdfSizeKB: 1086.1,
    badge: 'Hot Selling'
  },
  {
    id: 'comm-r290-counter',
    slug: 'r290-refrigerated-counter',
    name: 'R290 Refrigerated Counter',
    category: 'refrigeration-cabinat',
    categoryLabel: 'Refrigeration Cabinet',
    pdfFileName: 'R290 Refrigerated Counter.pdf',
    pdfPath: 'https://drive.google.com/file/d/1fiyCCTycPCPvAjI6xUlj-IoP8mVU7FK1/view?usp=drivesdk',
    pdfSizeKB: 522.2,
    badge: null
  },
  {
    id: 'comm-wine-chiller',
    slug: 'wine-chiller',
    name: 'Wine Chiller',
    category: 'refrigeration-cabinat',
    categoryLabel: 'Refrigeration Cabinet',
    pdfFileName: 'wine chiller.pdf',
    pdfPath: 'https://drive.google.com/file/d/1FuOqVIInWDt_kulIjhcDEgLn9_DE4Bty/view?usp=drivesdk',
    pdfSizeKB: 562.3,
    badge: null
  },
  {
    id: 'comm-dual',
    slug: 'dual',
    name: 'Dual Temp Cabinet',
    category: 'refrigeration-cabinat',
    categoryLabel: 'Refrigeration Cabinet',
    pdfFileName: 'Dual Temp.pdf',
    pdfPath: 'https://drive.google.com/file/d/1PXl4mTpwX5ECf2I5mVAP-35e73Z-u5Fv/view?usp=drivesdk',
    pdfSizeKB: 373.1,
    badge: null
  },
  {
    id: 'comm-pan-cooler',
    slug: 'pan-cooler',
    name: 'Pan Cooler',
    category: 'refrigeration-cabinat',
    categoryLabel: 'Refrigeration Cabinet',
    pdfFileName: 'Pan cooler.pdf',
    pdfPath: 'https://drive.google.com/file/d/1j550dvidyinlslyAV1dsz0Yr5bZG1xeS/view?usp=drivesdk',
    pdfSizeKB: 950.0,
    badge: null
  },
  {
    id: 'comm-prep-stations',
    slug: 'prep-stations',
    name: 'Prep Stations',
    category: 'refrigeration-cabinat',
    categoryLabel: 'Refrigeration Cabinet',
    pdfFileName: 'Prep Stations.pdf',
    pdfPath: 'https://drive.google.com/file/d/15Vq4-gUDeqx4R2yJYvHrHjmq_Nww8Fl9/view?usp=drivesdk',
    pdfSizeKB: 950.0,
    badge: 'Best Value'
  },
  {
    id: 'comm-cabinet-regular',
    slug: 'refrigerated-cabinet-regular',
    name: 'Refrigerated Cabinet - Regular',
    category: 'refrigeration-cabinat',
    categoryLabel: 'Refrigeration Cabinet',
    pdfFileName: 'Refrigerated Cabinet_Regular.pdf',
    pdfPath: 'https://drive.google.com/file/d/1EpCbSNJVEqOS8m3ACKBWh6OsWl8iPtZn/view?usp=drivesdk',
    pdfSizeKB: 1145.9,
    badge: null
  },
  {
    id: 'comm-counter-regular',
    slug: 'refrigerated-counter-regular',
    name: 'Refrigerated Counter - Regular',
    category: 'refrigeration-cabinat',
    categoryLabel: 'Refrigeration Cabinet',
    pdfFileName: 'Refrigerated Counter-Regular.pdf',
    pdfPath: 'https://drive.google.com/file/d/1JJu93GJOJ6m3oSbVIINUNs_IKNYFWRMR/view?usp=drivesdk',
    pdfSizeKB: 1407.7,
    badge: 'Best Value'
  },
  {
    id: 'comm-thawing-cabinets',
    slug: 'thawing-cabinets',
    name: 'Thawing Cabinets',
    category: 'refrigeration-cabinat',
    categoryLabel: 'Refrigeration Cabinet',
    pdfFileName: 'Thawing  Cabinets.pdf',
    pdfPath: 'https://drive.google.com/file/d/1IGso8FCsa4V9p4vvQFeBgaJ6ICQgQRib/view?usp=drivesdk',
    pdfSizeKB: 950.0,
    badge: null
  },
  {
    id: 'drop-series',
    slug: 'drop-in-series',
    name: 'Drop-In Series',
    category: 'drop-in-series',
    categoryLabel: 'Drop In Series',
    pdfFileName: 'Dropin_Series_New_1 Draft_1.pdf',
    pdfPath: 'https://drive.google.com/file/d/1-awLFxfBA3lR0qEajycbBqmS_nFfXzkz/view?usp=sharing',
    pdfSizeKB: 164374.0,
    badge: 'Hot Selling',
    modelsCount: 9,
    image: 'assets/thumbnails/drop-in-series.jpg',
    // submodelThumbnails: [
    //   'assets/products/drop-in/drop-in-refrigerated-well.jpg',
    //   'assets/products/drop-in/drop-in-bain-marie.jpg',
    //   'assets/products/drop-in/drop-in-cold-well.jpg',
    //   'assets/products/drop-in/drop-in-hot-cold-plate.jpg'
    // ],
    modelsIncluded: [
      'Refrigerated Cold Wells (GN Pans)',
      'Bain Marie Hot Food Wells',
      'Frost Top Cold Displays',
      'Ceramic Hot & Cold Plates',
      'Drop-In Salad & Deli Wells',
      'Ventilated Showcase Wells',
      'Dual-Temperature Modules',
      'Heated Sneeze Guard Counters',
      'Custom Buffet Drop-In Systems'
    ],
    summary: 'Comprehensive 9-model modular drop-in collection featuring cold wells, bain marie, frost tops, ceramic plates & buffet counters'
  },

  /* =========================================================================
     CATEGORY 1: ICE CREAM
     ========================================================================= */
  {
    id: 'ice-stella',
    slug: 'stella',
    name: 'Stella',
    category: 'ice-cream',
    categoryLabel: 'Ice Cream',
    pdfFileName: 'Stella.pdf',
    pdfPath: 'https://drive.google.com/file/d/1a6OSSI67sOvjm0-8j8iljdL8_yeEUUOK/view?usp=drivesdk',
    pdfSizeKB: 893.2,
    badge: 'Hot Selling'
  },
  {
    id: 'ice-shiloh',
    slug: 'shiloh',
    name: 'Shiloh',
    category: 'ice-cream',
    categoryLabel: 'Ice Cream',
    pdfFileName: 'Shiloh.pdf',
    pdfPath: 'https://drive.google.com/file/d/1MVE2ys1k4-wp9AwLSRD-6ULoM-aFf2A1/view?usp=drivesdk',
    pdfSizeKB: 955.9,
    badge: null
  },
  {
    id: 'ice-smart',
    slug: 'smart',
    name: 'Smart',
    category: 'ice-cream',
    categoryLabel: 'Ice Cream',
    pdfFileName: 'Smart.pdf',
    pdfPath: 'https://drive.google.com/file/d/1oNs_PHgpvY-0h-RKD1E3iILBFB6RWRCf/view?usp=drivesdk',
    pdfSizeKB: 785.5,
    badge: 'Best Value'
  },
  {
    id: 'ice-snowgel',
    slug: 'snowgel',
    name: 'Snowgel',
    category: 'ice-cream',
    categoryLabel: 'Ice Cream',
    pdfFileName: 'Snowgel.pdf',
    pdfPath: 'https://drive.google.com/file/d/10FQwzFCWNnNAhm3zcOwWxTCXfJflbDTY/view?usp=drivesdk',
    pdfSizeKB: 1318.7,
    badge: null
  },

  /* =========================================================================
     CATEGORY 2: DISPLAY CABINET (Sweets & Namkeens)
     ========================================================================= */
  {
    id: 'disp-serenity',
    slug: 'serenity',
    name: 'Serenity',
    category: 'display-cabinets',
    categoryLabel: 'Display Cabinet',
    pdfFileName: 'Serenity.pdf',
    pdfPath: 'https://drive.google.com/file/d/1B4bE4ppZDOPBr_SbGz9NZ-8xLkjVQieR/view?usp=drivesdk',
    pdfSizeKB: 1050.0,
    badge: null
  },
  {
    id: 'disp-silya',
    slug: 'silya',
    name: 'Silya',
    category: 'display-cabinets',
    categoryLabel: 'Display Cabinet',
    pdfFileName: 'Silya.pdf',
    pdfPath: 'https://drive.google.com/file/d/1mdSKS58XacdhGGENyhu93104qNvm3j65/view?usp=drivesdk',
    pdfSizeKB: 1073.0,
    badge: null
  },
  {
    id: 'disp-sherin',
    slug: 'sherin',
    name: 'Sherin',
    category: 'display-cabinets',
    categoryLabel: 'Display Cabinet',
    pdfFileName: 'Sherin.pdf',
    pdfPath: 'assets/View Digital Catalogue/Display Cabinets/Sherin.pdf',
    pdfSizeKB: 1150.0,
    badge: null,
    hidden: true
  },
  {
    id: 'disp-stellina',
    slug: 'stellina',
    name: 'Stellina',
    category: 'display-cabinets',
    categoryLabel: 'Display Cabinet',
    pdfFileName: 'Stellina.pdf',
    pdfPath: 'https://drive.google.com/file/d/1T6l21cmPqdM4ZAMMKtB0WKBWOPxFFf76/view?usp=drivesdk',
    pdfSizeKB: 1150.0,
    badge: null,
    hidden: true
  },
  {
    id: 'disp-stellar',
    slug: 'stellar',
    name: 'Stellar',
    category: 'display-cabinets',
    categoryLabel: 'Display Cabinet',
    pdfFileName: 'Stellar.pdf',
    pdfPath: 'https://drive.google.com/file/d/1OkxKISGIFLbilcPC7gyYhBSfktMg_hAy/view?usp=drivesdk',
    pdfSizeKB: 997.6,
    badge: null
  },
  {
    id: 'disp-stellar-tower',
    slug: 'stellar-tower',
    name: 'Stellar Tower',
    category: 'display-cabinets',
    categoryLabel: 'Display Cabinet',
    pdfFileName: 'Stellar Tower.pdf',
    pdfPath: 'https://drive.google.com/file/d/1aVHupBErdV9AgFmtUft0Cz5vpwJJt1Hw/view?usp=drivesdk',
    pdfSizeKB: 1050.0,
    badge: null
  },
  {
    id: 'disp-sidney',
    slug: 'sidney',
    name: 'Sidney',
    category: 'display-cabinets',
    categoryLabel: 'Display Cabinet',
    pdfFileName: 'Sidney.pdf',
    pdfPath: 'https://drive.google.com/file/d/1U3RU53_dNRRPs6eghQ40lhk-GEtWihH_/view?usp=drivesdk',
    pdfSizeKB: 1026.9,
    badge: null
  },

  /* =========================================================================
     CATEGORY 3: CONFECTIONERY (Chocolate & Pastries)
     ========================================================================= */
  {
    id: 'ice-sierra-icd',
    slug: 'sierra-icd',
    name: 'Sierra ICD',
    category: 'confectionery',
    categoryLabel: 'Confectionery',
    pdfFileName: 'Sieara ICD.pdf',
    pdfPath: 'https://drive.google.com/file/d/19DbkFi0nZLiyaoo5MlDHaM4OYUI780lF/view?usp=drivesdk',
    pdfSizeKB: 33094.6,
    badge: null
  },
  {
    id: 'conf-sierra-pastry',
    slug: 'sierra-pastry',
    name: 'Sierra Pastry',
    category: 'confectionery',
    categoryLabel: 'Confectionery',
    pdfFileName: 'Sieara Pastry.pdf',
    pdfPath: 'https://drive.google.com/file/d/1HuRlYVhyy2M8vroAfxsG-F_NYxg2q38g/view?usp=drivesdk',
    pdfSizeKB: 44004.0,
    badge: null
  },
  {
    id: 'conf-steffania',
    slug: 'steffania',
    name: 'Steffania',
    category: 'confectionery',
    categoryLabel: 'Confectionery',
    pdfFileName: 'Steffania.pdf',
    pdfPath: 'https://drive.google.com/file/d/1fTqpSMVRJXAYJRsLiHIZVhrAIWgHcAi9/view?usp=drivesdk',
    pdfSizeKB: 1219.9,
    badge: null
  },
  {
    id: 'conf-sonnet',
    slug: 'sonnet',
    name: 'Sonnet',
    category: 'confectionery',
    categoryLabel: 'Confectionery',
    pdfFileName: 'Sonnet.pdf',
    pdfPath: 'https://drive.google.com/file/d/1MmDJPGzBNyizunuCpc2dCn-5_UbT5_50/view?usp=drivesdk',
    pdfSizeKB: 453.9,
    badge: null
  }
];

// Verified high-resolution PDF front-page cover page counts
var WILLIAMS_PAGE_COUNTS = {
  // Ice Cream (6 models)
  'stella': 6,
  'sierra-icd': 6,
  'shea': 6,
  'shiloh': 8,
  'smart': 6,
  'snowgel': 6,

  // Display Cabinet (9 models)
  'serenity': 8,
  'shannon': 8,
  'silya': 8,
  'sherin': 8,
  'stellina': 8,
  'stellar': 8,
  'stellar-tower': 8,
  'sidney': 8,
  'scenic-prima': 8,

  // Confectionery (4 models)
  'sierra-pastry': 8,
  'skyler': 8,
  'steffania': 8,
  'sonnet': 8,

  // Refrigeration Cabinet (12 models)
  'refrigerated-cabinets': 12,
  'chiller': 12,
  'refrigerated-cabinet-regular': 12,
  'blast-freezer': 8,
  'hot-cold-holding-cabinet': 10,
  'hot-cold-banquet-trolley-r290': 10,
  'r290-refrigerated-counter': 12,
  'refrigerated-counter-regular': 12,
  'back-bar-cooler': 8,
  'wine-chiller': 12,
  'dual': 8,
  'pan-cooler': 8,
  'prep-stations': 8,
  'thawing-cabinets': 8,

  // Drop In Series (1 model)
  'drop-in-series': 30
};

// Local Multi-Page Brochure Image Directories (8-Page High-Res Streams)
var WILLIAMS_LOCAL_BROCHURES = {
  'sherin': 'assets/brochures/sherin',
  'stellina': 'assets/brochures/stellina'
};

// Verified Cloud Google Drive Brochure Links for Fast Streaming & Direct Downloads
var WILLIAMS_DRIVE_LINKS = {
  // Drop In Series (Official Drive Asset)
  'drop-in-series': '1-awLFxfBA3lR0qEajycbBqmS_nFfXzkz',

  // Refrigeration Cabinet
  'refrigerated-cabinets': '1ePHKyqHGOBId5frxY_4BNDp02yWh8y6V',
  'chiller': '1ePHKyqHGOBId5frxY_4BNDp02yWh8y6V',
  'refrigerated-cabinet-regular': '1EpCbSNJVEqOS8m3ACKBWh6OsWl8iPtZn',
  'blast-freezer': '11xfPrWGiPUj4lc-2bI-9MC4dEAHX3Qc8',
  'hot-cold-holding-cabinet': '1lAWNPWxPyWV6pGAzc5lXsWj9M72qW2l4',
  'hot-cold-banquet-trolley-r290': '1lAWNPWxPyWV6pGAzc5lXsWj9M72qW2l4',
  'r290-refrigerated-counter': '1fiyCCTycPCPvAjI6xUlj-IoP8mVU7FK1',
  'refrigerated-counter-regular': '1JJu93GJOJ6m3oSbVIINUNs_IKNYFWRMR',
  'back-bar-cooler': '1wL-hkj62PACfCFF1E4NKAKApwZ1OMjAd',
  'wine-chiller': '1FuOqVIInWDt_kulIjhcDEgLn9_DE4Bty',
  'dual': '1PXl4mTpwX5ECf2I5mVAP-35e73Z-u5Fv',
  'pan-cooler': '1j550dvidyinlslyAV1dsz0Yr5bZG1xeS',
  'prep-stations': '15Vq4-gUDeqx4R2yJYvHrHjmq_Nww8Fl9',
  'thawing-cabinets': '1IGso8FCsa4V9p4vvQFeBgaJ6ICQgQRib',

  // Display Cabinet
  'serenity': '1B4bE4ppZDOPBr_SbGz9NZ-8xLkjVQieR',
  'scenic-prima': '1DKceNr7Z_QRDKk0qtw21x_J9RO_tfBmd',
  'shannon': '1_8IJ1p6776SAzfalznOonYfpokeLTM4a',
  'silya': '1mdSKS58XacdhGGENyhu93104qNvm3j65',
  'stellar': '1OkxKISGIFLbilcPC7gyYhBSfktMg_hAy',
  'stellar-tower': '1aVHupBErdV9AgFmtUft0Cz5vpwJJt1Hw',
  'sidney': '1U3RU53_dNRRPs6eghQ40lhk-GEtWihH_',
  'stellina': '1T6l21cmPqdM4ZAMMKtB0WKBWOPxFFf76',

  // Confectionery
  'sierra-pastry': '1HuRlYVhyy2M8vroAfxsG-F_NYxg2q38g',
  'skyler': '1gdcoKHdLNWUwkW_yCLS0_67KUAyIl3Fb',
  'steffania': '1fTqpSMVRJXAYJRsLiHIZVhrAIWgHcAi9',
  'sonnet': '1MmDJPGzBNyizunuCpc2dCn-5_UbT5_50',

  // Ice Cream
  'shea': '1NmPegyVE9rMMGd5VHTDLijUnQfUUOWj8',
  'shiloh': '1MVE2ys1k4-wp9AwLSRD-6ULoM-aFf2A1',
  'sierra-icd': '19DbkFi0nZLiyaoo5MlDHaM4OYUI780lF',
  'smart': '1oNs_PHgpvY-0h-RKD1E3iILBFB6RWRCf',
  'snowgel': '10FQwzFCWNnNAhm3zcOwWxTCXfJflbDTY',
  'stella': '1a6OSSI67sOvjm0-8j8iljdL8_yeEUUOK'
};

if (window.WILLIAMS_PRODUCTS && Array.isArray(window.WILLIAMS_PRODUCTS)) {
  window.WILLIAMS_PRODUCTS.forEach(function (prod) {
    if (!prod.image) {
      prod.image = 'assets/thumbnails/' + prod.slug + '.jpg?v=15';
    }
    prod.pageCount = WILLIAMS_PAGE_COUNTS[prod.slug] || 8;

    if (WILLIAMS_LOCAL_BROCHURES[prod.slug]) {
      prod.localBrochureDir = WILLIAMS_LOCAL_BROCHURES[prod.slug];
    }

    var driveId = WILLIAMS_DRIVE_LINKS[prod.slug];
    if (driveId) {
      prod.driveId = driveId;
      prod.driveUrl = 'https://drive.google.com/file/d/' + driveId + '/view?usp=drive_link';
      prod.drivePreviewUrl = 'https://drive.google.com/file/d/' + driveId + '/preview';
      prod.driveDownloadUrl = 'https://drive.google.com/uc?export=download&id=' + driveId;
    }
  });
}
