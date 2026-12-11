window.PORTFOLIO_PROJECTS = [
  {
    id: 'kayroq',
    number: '01',
    title: 'KAYROQ — Cosmetics Supply Chain & Marketplace Operations Panel',
    client: 'KAYROQ Cosmetics Brand (Amazon & Flipkart Seller)',
    industry: 'D2C Cosmetics & E-Commerce Operations',
    type: 'Supply Chain, Stock, Forecasting & Label Operations ERP',
    category: 'Enterprise & ERP',
    businessContext:
      'KAYROQ sells skincare and haircare products across Amazon and Flipkart while working with external bottle, cap, label, and box vendors plus third-party filling factories. Every day, the owner and godown staff coordinate raw material orders, factory manufacturing batches, advance marketplace packing, daily dispatches, and hundreds of shipping labels.',
    summary:
      'Mobile-friendly CodeIgniter 4 + MySQL operations panel unifying two-step manufacturing orders, movement-based stock ledgers, advance packing, daily sell entry, sales analytics, velocity forecasting, and browser-side shipping label sorting.',
    issueSummary:
      'Running a D2C cosmetics brand through outsourced packaging vendors and third-party factories created constant blind spots across bottle/box stock, late vendor deliveries, godown vs. packed units, and sorting 400+ daily marketplace parcels.',
    solutionSummary:
      'Built a fast, zero-build-step PHP 8.2 / CodeIgniter 4 + MySQL panel with a 7-KPI dashboard, two-step order pipeline, immutable stock movements, advance packing tally, automated velocity forecasting, and browser-side Amazon/Flipkart PDF label sorting.',
    issuePoints: [
      'No unified view of which packaging vendors (bottles, caps, labels, boxes) were still pending before a lot could move to the filling manufacturer.',
      'Late vendor or factory dates caused Amazon and Flipkart stockouts without early warnings or lead-time reorder dates.',
      'Godown stock, units already boxed ahead for Amazon/Flipkart, and daily sales were tracked separately, causing overselling or courier-box shortages.',
      'Sorting 400+ daily Amazon and Flipkart shipping labels into single-piece, repeat, and mixed-combo picking runs wasted hours every afternoon.',
      'Previous cloud setups felt slow; the owner needed an instant, phone-friendly panel running reliably on standard Indian shared hosting.'
    ],
    solutionPoints: [
      'Two-step Manufacturing & Material Order Pipeline tracking multiple Step-1 packaging vendors in parallel, Step-2 factory runs, godown part-deliveries, attachments, and call follow-ups.',
      'Real-time Alerts & Bell Notifications calculated automatically from promised vendor dates, overdue factory lots, and low/out-of-stock shelves.',
      'Immutable Movement-Based Stock Ledger + Advance Packing Tally keeping godown balances, marketplace-packed boxes, and free-to-promise units always accurate.',
      'Daily Sell Entry & Browser PDF Import deducting sold products (and combo recipes) alongside their courier boxes off the godown.',
      'Analytics & Next-Week Forecasting comparing 7-day vs. 30-day sales velocity against vendor lead times to flag exact "order by" dates and browser-side phase-sorted shipping labels.'
    ],
    mainFeatures: [
      {
        title: '1. Live Operations Dashboard & Bell Alerts',
        description:
          'Opens with 7 live KPI tiles (sold today, sold in 7 days, orders in hand, packed waiting, needs chasing, low stock, out of stock), a 14-day sales bar chart, open orders, best sellers, and permission-filtered bell notices.',
        src: 'assets/kayroq/dashboard.png',
        caption: 'Dashboard — 7 live operational KPIs, 14-day sales chart, urgent stock chases, and best sellers.'
      },
      {
        title: '2. Two-Step Manufacturing & Vendor Orders',
        description:
          'Tracks Step 1 (multiple packaging vendors making bottles, caps, labels, and boxes in parallel) and Step 2 (handoff to the filling manufacturer through partial/full godown delivery), plus raw-material orders, invoice attachments, and follow-up logs.',
        src: 'assets/kayroq/order-detail.png',
        caption: 'Order #44 Detail — 3-step progress bar, courier-box shelf shortfall warning, and vendor-by-vendor supply tracking.'
      },
      {
        title: '3. Movement-Based Stock Ledger & Advance Packing',
        description:
          'Stock is never overwritten—every figure is summed from immutable movement rows across Final Products and Raw Materials, paired with Advance Packing showing on-shelf, boxed for Amazon/Flipkart, and still-free quantities.',
        src: 'assets/kayroq/stock.png',
        caption: 'Stock Ledger — Final products and raw materials with in-stock, low-stock, and on-order quantities.'
      },
      {
        title: '4. Daily Sell Entry & Browser PDF Import',
        description:
          'Records daily Amazon and Flipkart dispatches (including multi-product combos) off the godown and automatically deducts courier boxes per unit sold, with browser-side marketplace PDF import.',
        src: 'assets/kayroq/sales.png',
        caption: 'Sell Entry — Day-by-day sales across Amazon and Flipkart with one-click PDF import and CSV export.'
      },
      {
        title: '5. Sales Analytics & Next-Week Velocity Forecasting',
        description:
          'Compares any date range against the previous stretch for best sellers and marketplace split, while Next Week calculates stock runway days and vendor lead-time replacement dates ("order by") for both products and raw materials.',
        src: 'assets/kayroq/analytics.png',
        caption: 'Analytics — Custom date-range sales comparison, best-seller bars, and marketplace filters.'
      },
      {
        title: '6. Browser-Side Amazon & Flipkart Shipping Label Sorter',
        description:
          'Parses marketplace PDFs directly in the browser (zero server upload) and reorders hundreds of pages into contiguous picking phases: single-piece orders, repeat multiples, and mixed combo parcels.',
        src: 'assets/kayroq/labels.png',
        caption: 'Shipping Labels — Browser-side Flipkart and Amazon PDF sorter producing print-ready picking runs.'
      }
    ],
    impact: [
      { value: '830+ Orders/Day', label: 'Amazon & Flipkart parcel sorting verified on real PDFs' },
      { value: '14 Modules', label: 'Orders, Stock, Packing, Sales, Alerts, Analytics, Forecast & Labels' },
      { value: 'Zero Build Step', label: 'Runs on PHP 8.2 / CodeIgniter 4 shared hosting with SQL backups' }
    ],
    techStack: ['CodeIgniter 4', 'PHP 8.2', 'MySQL', 'Bootstrap 5', 'Chart.js', 'Browser PDF Engine', 'WebP Media', 'cPanel Deploy'],
    statusBadge: 'Production Client Panel (HostGator / MySQL)',
    links: [
      { label: 'Live Demo', url: 'https://democo-panel.ifree.page', primary: true }
    ],
    demoNote: 'Separate demo with its own database and invented products, vendors and a year of sales. Press "Owner (full access)" on the sign-in page; a limited "Staff" login is there too.',
    gallery: [
      {
        src: 'assets/kayroq/dashboard.png',
        caption: 'Dashboard — 7 live KPI tiles, 14-day sales chart, urgent chases, and best-selling products.'
      },
      {
        src: 'assets/kayroq/orders.png',
        caption: 'Orders List — Filterable two-step product orders and raw-material orders with stage chips and due dates.'
      },
      {
        src: 'assets/kayroq/order-detail.png',
        caption: 'Order Detail (#44) — 3-step pipeline bar, courier-box shortfall alert, and parallel vendor supply lines.'
      },
      {
        src: 'assets/kayroq/stock.png',
        caption: 'Stock Shelves — Movement-summed product & raw material balances with low-stock warnings and incoming order counts.'
      },
      {
        src: 'assets/kayroq/packing.png',
        caption: 'Advance Packing Overview — Shows godown shelf, units boxed ahead for Amazon and Flipkart, and still-free stock.'
      },
      {
        src: 'assets/kayroq/sales.png',
        caption: 'Sell Entry — Daily marketplace sales by product and channel with browser PDF import.'
      },
      {
        src: 'assets/kayroq/alerts.png',
        caption: 'Alerts — Real-time due-soon, late vendor, late factory, and low/out-of-stock chase list.'
      },
      {
        src: 'assets/kayroq/forecast.png',
        caption: 'Next Week Forecast — 7-day vs. 30-day velocity, stock runway days, and vendor lead-time "order by" dates.'
      },
      {
        src: 'assets/kayroq/analytics.png',
        caption: 'Analytics — Custom date-window comparison against the prior period with best-seller charts and CSV export.'
      },
      {
        src: 'assets/kayroq/products.png',
        caption: 'Product Master — Catalog with WebP product photos, SKUs, pack sizes, and per-piece raw material recipes.'
      },
      {
        src: 'assets/kayroq/labels.png',
        caption: 'Shipping Labels Tool — Browser-side Flipkart and Amazon PDF label parser and phase-first order sorter.'
      },
      {
        src: 'assets/kayroq/cover.png',
        caption: 'Daily Dispatch Summary — Side-by-side Flipkart (440 orders) and Amazon (391 orders) SKU breakdown.'
      },
      {
        src: 'assets/kayroq/flipkart-breakdown.png',
        caption: 'Flipkart 440-Order Breakdown — Separates single-piece, repeat, mixed-parcel, and combo SKU sets.'
      },
      {
        src: 'assets/kayroq/amazon-breakdown.png',
        caption: 'Amazon 391-Order Breakdown — Groups identical multi-product parcel combinations for fast godown picking.'
      }
    ]
  },
  {
    id: 'jk-wire-solution',
    number: '02',
    title: 'JK Wire Solution — Auto-Parts Trading & Runner Cash ERP',
    client: 'JK Wire Solution / Harshil (Surat, Gujarat)',
    industry: 'Automotive Parts & Electrical Trading',
    type: 'Inventory, Party-Group Billing, Production & Runner Cash ERP',
    category: 'Enterprise & ERP',
    businessContext:
      'JK Wire Solution in Surat manufactures and trades automotive wiring harnesses, colour-striped wire bundles, protective PVC sleeves, and waterproof socket connectors for local auto-parts shops and online marketplaces. Every day, Harshil and his delivery team manage fluctuating supplier wire rates, contracted shop pricing, harness assembly batches, counter invoices, and runner cash collections.',
    summary:
      'Vue 3 + Firebase trading ERP unifying raw wire/sleeve/socket variants, latest-purchase-cost valuation, harness BOM production, shop-tier pricing, online dispatches, and delivery runner cash reconciliation.',
    issueSummary:
      'Managing fluctuating wire purchase rates, color-stripe variants, 500m/1000m brand bundles, auto-parts shop price groups, and cash collected by delivery runners in paper books caused pricing leakage and cash mismatches.',
    solutionSummary:
      'Built a real-time Vue 3 + Pinia + Tailwind + Firebase ERP enforcing latest-cost stock valuation, immutable purchase bills, BOM harness assembly, party-group rate binding, split-payment billing, and runner cash handover tracking.',
    issuePoints: [
      'Wire gauges (0.5–1mm), brands (Balaji 1000m vs Shreeji 500m), base+stripe colors, and roll weights made Excel tracking error-prone.',
      'Supplier prices rise frequently; stock valuation needed the latest purchase price without altering historical purchase bills.',
      'Each auto-parts shop belongs to a contracted price tier; manual billing often applied wrong rates.',
      'Delivery staff collected cash across multiple shops daily with no quick ledger to verify handovers to the owner.'
    ],
    solutionPoints: [
      'Latest Purchase Price Valuation Rule inside Firestore transactions while keeping old purchase invoices immutable.',
      'Party Group Price Lists: selecting an auto-parts shop automatically applies its contracted rates and margin overrides across the entire bill.',
      'Offline Counter Billing supporting Cash, UPI/Online, Credit, and Split payments plus printable receipts and shop debt tracking.',
      'Daily Runner Cash Reconciliation Ledger (Harshil, Deepakbhai, Kuva) with one-click "Confirm Handover to Owner" settlement and online dispatch tracking.'
    ],
    mainFeatures: [
      {
        title: '1. Owner Management Hub & Live Cash Snapshot',
        description:
          'Gives Harshil an instant view of latest-price stock valuation, today’s online dispatches, pending runner cash, today’s counter bills, delivery staff trackers, and recent shop invoices.',
        src: 'assets/jk-wire-solution/dashboard.png',
        caption: 'Dashboard — Latest-cost stock valuation, today’s online dispatches, counter bills, and delivery runner cash summary.'
      },
      {
        title: '2. Product Master (BOM) & Raw Wire Variants',
        description:
          'Tracks finished motorcycle/scooter wiring harnesses with multi-component BOM recipes, assembly cost, and margin alongside raw wires by gauge, brand bundle length (500m/1000m), base+stripe colour, sleeves, and sockets.',
        src: 'assets/jk-wire-solution/products.png',
        caption: 'Product Master — Finished wiring harnesses with BOM recipes, production cost, profit margin, and stock counts.'
      },
      {
        title: '3. Party-Group Price Tiers & Gross Margin Rules',
        description:
          'Organizes auto-parts shops into contracted price tiers (Default, Wholesale Tier A, Retail Counter) with live gross-margin calculation so selecting a shop on a bill applies exact rates automatically.',
        src: 'assets/jk-wire-solution/price-groups.png',
        caption: 'Price Group Master — Tiered selling rates, base cost comparison, and live gross-margin percentages.'
      },
      {
        title: '4. Offline Counter Billing & Split Payments',
        description:
          'Creates delivered shop invoices supporting Cash, UPI/Online, Partial, and Credit payments while tracking received amounts, pending shop debt, and assigned delivery runner.',
        src: 'assets/jk-wire-solution/billing.png',
        caption: 'Offline Billing & Counter Sales — Shop invoices with delivery status, cash/UPI split payments, and pending balance tracking.'
      },
      {
        title: '5. Delivery Staff & Account Custody Tracker',
        description:
          'Tracks cash held in each delivery runner’s pocket (Deepakbhai, Harshil, Kuva) stop-by-stop alongside UPI/Bank inflows, with one-click handover confirmation to the owner.',
        src: 'assets/jk-wire-solution/delivery-cash.png',
        caption: 'Delivery Cash List — Per-runner custody wallets showing cash owed, settled amounts, and UPI breakdown.'
      },
      {
        title: '6. Harness Assembly Production & Stock Ledger',
        description:
          'Logs finished harness production lots with raw material consumption and maintains a movement-based Stock & Inventory view valued at the latest purchase cost.',
        src: 'assets/jk-wire-solution/stock.png',
        caption: 'Stock & Inventory — Movement-backed raw material and finished goods valuation with low-stock filters.'
      }
    ],
    impact: [
      { value: '100% Isolated', label: 'Dedicated Firestore collections & WebP storage cleanup' },
      { value: 'Multi-Variant', label: 'Tracks gauge, brand, stripe color, rolls & bundle metres' },
      { value: 'Audit Trail', label: 'Immutable stockLedger IN/OUT movement history' }
    ],
    techStack: ['Vue 3', 'Pinia', 'Tailwind CSS', 'PrimeVue', 'Firebase Auth & Firestore', 'SheetJS (xlsx)'],
    links: [
      { label: 'Live Demo', url: 'https://shiny-sunshine-25aaca.netlify.app', primary: true }
    ],
    demoNote: 'Separate demo with invented parties, items and a year of purchases, production and bills. Use the "Owner" or "Staff" button on the sign-in page.',
    gallery: [
      {
        src: 'assets/jk-wire-solution/dashboard.png',
        caption: 'Owner Dashboard — Latest-price stock valuation, today’s online dispatches, counter bills, and runner cash overview.'
      },
      {
        src: 'assets/jk-wire-solution/products.png',
        caption: 'Product Master — Finished wiring harness catalog with multi-component BOM recipes, assembly cost, and profit margin.'
      },
      {
        src: 'assets/jk-wire-solution/raw-materials.png',
        caption: 'Raw Material Master — Wires by gauge, company bundle length, and base+stripe colour alongside PVC sleeves and sockets.'
      },
      {
        src: 'assets/jk-wire-solution/production.png',
        caption: 'Production & Harness Assembly — Logs assembled harness batches and raw material consumption.'
      },
      {
        src: 'assets/jk-wire-solution/stock.png',
        caption: 'Stock & Inventory — Latest-purchase-price valuation, in-stock/low-stock filters, and movement history.'
      },
      {
        src: 'assets/jk-wire-solution/price-groups.png',
        caption: 'Price Group Master — Contracted auto-parts shop pricing tiers with gross margin indicators.'
      },
      {
        src: 'assets/jk-wire-solution/billing.png',
        caption: 'Offline Billing & Counter Sales — Shop invoices with delivery status, cash/UPI split payments, and pending shop debt.'
      },
      {
        src: 'assets/jk-wire-solution/delivery-cash.png',
        caption: 'Delivery Staff Custody Tracker — Per-runner cash wallets with one-click handover confirmation to the owner.'
      },
      {
        src: 'assets/jk-wire-solution/dispatch.png',
        caption: 'Online Dispatches — Daily Amazon & Flipkart order tracker with Flipkart Label Crop and Excel export.'
      },
      {
        src: 'assets/jk-wire-solution/accounts.png',
        caption: 'Accounts — Company cash and bank custody, customer dues, vendor dues, and net business position.'
      },
      {
        src: 'assets/jk-wire-solution/analytics.png',
        caption: 'Analytics — Purchases vs. sales comparison, stock value by type, and top products by revenue.'
      },
      {
        src: 'assets/jk-wire-solution/harness-product.jpg',
        caption: 'Client Domain Product — Automotive wiring harness assembly built from raw wire bundles, sleeves, and socket connectors.'
      }
    ]
  },
  {
    id: 'upplus',
    number: '03',
    title: 'UpPlus Physiotherapy — Multi-Clinic Healthcare & Booking Platform',
    client: 'UpPlus Physiotherapy (Seaton, Modbury & Stepney, Adelaide SA)',
    industry: 'Healthcare & Physiotherapy Clinics',
    type: 'Patient Acquisition Website & Online Cliniko Booking Platform',
    category: 'Healthcare',
    businessContext:
      'UpPlus Physiotherapy is an Adelaide physiotherapy practice led by Director Anand Vaghasiya alongside physiotherapists Nensi Vaghasiya and Saloni Shah across Seaton, Modbury, and Stepney. The clinics treat back pain, sciatica, sports injuries, and work/car accident recovery with same-day appointments, multilingual care (English, Hindi, Gujarati), and no-gap Medicare GP Care Plan bulk billing.',
    summary:
      'Conversion-focused healthcare platform for an Adelaide physiotherapy group featuring interactive anatomy condition guides, multilingual clinician profiles, $0-gap Medicare/HICAPS clarity, and embedded 3-step Cliniko booking.',
    issueSummary:
      'Patients dealing with acute back pain, sciatica, or sports injuries often delay booking when they are unsure whether they need a GP referral, whether same-day slots exist, or if Medicare Care Plans and HICAPS cover their visit.',
    solutionSummary:
      'Designed and shipped upplus.com.au with immediate above-the-fold trust proof (5.0 from 107+ Google reviews, No Referral, $0 Gap), interactive "Where does it hurt?" condition guides, multilingual clinician cards, dedicated funding pages, and embedded Cliniko appointment booking.',
    issuePoints: [
      'First-time patients hesitated to book because referral rules, same-day slot availability, and out-of-pocket costs were unclear.',
      'Patients comparing back, neck, shoulder, knee, hip, or foot symptoms needed plain-language guidance before choosing an appointment.',
      'Multilingual Adelaide families and referring GPs needed clear visibility on languages spoken, clinic locations (Seaton, Modbury, Stepney), and Care Plan / NDIS / DVA / WorkCover pathways.'
    ],
    solutionPoints: [
      'Same-day conversion hero highlighting "Book online in about a minute", "No referral needed", "$0 gap with a GP care plan", and live 5.0 Google review proof.',
      'Interactive "Where does it hurt?" 8-condition clinical showcase with anatomical visuals linking directly to condition pages and treatment modalities (shockwave, dry needling, hydrotherapy).',
      'Embedded 3-step Cliniko booking engine (Service → Time → Your Details) alongside dedicated Bulk Billing, HICAPS, NDIS, DVA, GP Referral, and multi-clinic location pages.',
      'Physiotherapist-authored injury advice blog and multilingual team profiles (English, Hindi, Gujarati) building local patient trust.'
    ],
    mainFeatures: [
      {
        title: '1. Same-Day Booking Hero & Instant Trust Signals',
        description:
          'Answers the patient’s first three questions immediately above the fold—same-day availability, no GP referral required, $0 gap on GP Care Plans, and a 5.0 rating from 107+ Google reviews—with one-click Book Online and call actions.',
        src: 'assets/upplus/live-hero.png',
        caption: 'Live Hero (upplus.com.au) — Same-day appointments, 5.0 Google rating, no-referral & $0-gap reassurance.'
      },
      {
        title: '2. Embedded 3-Step Cliniko Online Appointment Booking',
        description:
          'Lets new and returning patients pick their service (Initial Consultation, Medicare GPCCMP Bulk Billed, WorkCover, NDIS, Hydrotherapy), select a time slot, and confirm in ~1 minute without leaving the site.',
        src: 'assets/upplus/live-booking.png',
        caption: 'Online Booking Flow — Real-time Cliniko service selector showing session durations, fees, and bulk-billed options.'
      },
      {
        title: '3. Interactive "Where Does It Hurt?" Condition Guides',
        description:
          'Visual 8-part anatomy grid (back pain & sciatica, neck & headaches, shoulder, knee, hip, foot & heel, elbow & arm, persistent pain) guiding patients straight to relevant condition details and treatments.',
        src: 'assets/upplus/live-conditions.png',
        caption: 'Conditions Showcase — Visual 3D-style anatomy cards helping patients navigate straight to their pain area.'
      },
      {
        title: '4. Multilingual Physiotherapist Profiles ("Meet Your Physios")',
        description:
          'Introduces Director Anand Vaghasiya, Nensi Vaghasiya, and Saloni Shah with clinical focus tags and languages spoken (English, Hindi, Gujarati) so patients know who they will see before arriving.',
        src: 'assets/upplus/live-physios.png',
        caption: 'Meet Your Physios — Clinician cards displaying clinical specialties and spoken languages.'
      },
      {
        title: '5. Dedicated Bulk Billing, HICAPS, NDIS & DVA Payment Clarity',
        description:
          'Dedicated landing pages explain how Medicare Chronic Condition Management Plans are bulk billed with zero out-of-pocket gap alongside on-the-spot HICAPS private health fund claiming.',
        src: 'assets/upplus/live-bulk-billing.png',
        caption: 'Bulk Billing Page — Explains $0-gap Medicare GP Care Plan sessions and HICAPS on-the-spot claiming.'
      },
      {
        title: '6. Multi-Clinic Locations, GP Referrals & Physio Advice Blog',
        description:
          'Covers clinics across Seaton, Modbury, and Stepney with hours and directions, a GP "Refer a patient" flow, and regular physio-written articles answering everyday injury questions.',
        src: 'assets/upplus/live-locations.png',
        caption: 'Locations Directory — Unified access for Seaton, Modbury, and Stepney clinics in Adelaide.'
      }
    ],
    impact: [
      { value: '3 Clinics', label: 'Seaton, Modbury & Stepney across Adelaide, SA' },
      { value: '5.0 ★ (107+)', label: 'Verified Google review trust across booking journeys' },
      { value: '3-Step Cliniko', label: 'Service, time & patient details booked in ~1 minute' },
      { value: '$0 Gap Clarity', label: 'Dedicated Medicare Care Plan, HICAPS, NDIS & DVA flows' }
    ],
    techStack: ['Responsive Web', 'Cliniko Booking Embed', 'Healthcare SEO', 'Local Schema & Reviews', 'Multi-Location UX'],
    links: [
      { label: 'Visit Live Website', url: 'https://upplus.com.au/', primary: true }
    ],
    gallery: [
      {
        src: 'assets/upplus/live-hero.png',
        caption: 'Live Hero (upplus.com.au) — Same-day physio positioning, 5.0 Google review proof, and No Referral / $0 Gap callouts.'
      },
      {
        src: 'assets/upplus/live-booking.png',
        caption: 'Cliniko Online Booking — 3-step appointment flow listing Physiotherapy, Bulk Billed GPCCMP, WorkCover, NDIS, and Hydrotherapy.'
      },
      {
        src: 'assets/upplus/live-conditions.png',
        caption: 'Where Does It Hurt? — 8-condition visual finder covering spine, neck, shoulder, knee, hip, foot, and arm injuries.'
      },
      {
        src: 'assets/upplus/live-physios.png',
        caption: 'Meet Your Physios — Multilingual clinician profiles (English, Hindi, Gujarati) with focus areas.'
      },
      {
        src: 'assets/upplus/live-bulk-billing.png',
        caption: 'Bulk Billing & HICAPS — Clear $0-gap Medicare Care Plan explanation and contactless HICAPS claiming.'
      },
      {
        src: 'assets/upplus/live-locations.png',
        caption: 'Our Locations — Multi-clinic page serving Seaton, Modbury, and Stepney across Adelaide.'
      },
      {
        src: 'assets/upplus/live-reviews-clinics.png',
        caption: 'Reviews & Seaton Clinic — 5.0 Google review banner paired with clinic address, hours, and Get Directions.'
      },
      {
        src: 'assets/upplus/live-services-page.png',
        caption: 'Physiotherapy Service Page — Explains first-visit duration, what is treated, and GP referral links.'
      },
      {
        src: 'assets/upplus/live-blog.png',
        caption: 'Physiotherapy Advice Blog — Practical injury-prevention articles written directly by the clinic’s physios.'
      },
      {
        src: 'assets/upplus/mockup.png',
        caption: 'Cross-Device Showcase — Responsive layout adapted across desktop, laptop, tablet, and mobile.'
      }
    ]
  },
  {
    id: 'valorframe',
    number: '04',
    title: 'Valorframe Property Visuals — London Property Media & Booking Platform',
    client: 'Valorframe / Picturebyck Ltd (London, UK — Founder: Chintan Karad)',
    industry: 'Architectural & Real Estate Media (London, UK)',
    type: 'Architectural Media, Service Catalogue & Online Shoot Booking Platform',
    category: 'Web Platforms',
    businessContext:
      'Valorframe Property Visuals (Picturebyck Ltd), founded by Chintan Karad in Harrow, London, serves estate agencies (including Savills), Airbnb hosts, homeowners, and property developers. Day to day, the team delivers natural-light interior photography, RICS-compliant floor plans, EPCs, aerial drone media, property reels, and digital virtual staging with 1-working-day delivery.',
    summary:
      'Architectural web platform for a London property media studio featuring 8 core visual services, transparent fixed-fee pricing from £109, virtual staging showcases, a client referral program, and direct Acuity shoot booking.',
    issueSummary:
      'London estate agents and property professionals needed a clear, high-trust digital storefront to inspect visual quality, compare all 8 media services and package prices upfront, and book shoots online without back-and-forth emails.',
    solutionSummary:
      'Built a Next.js App Router + TypeScript + Tailwind CSS v4 platform with a Navy & Metallic Gold architectural system, 8 dedicated service pages, transparent sq-ft pricing tiers, Acuity Scheduling integration, virtual staging comparisons, and an agency onboarding & £250 referral portal.',
    issuePoints: [
      'Estate agents and developers judge property media partners strictly on natural lighting, architectural lines, and visual consistency.',
      'Clients needed transparent pricing by property square footage (below 2,000 sq ft vs. 2,000–3,500 sq ft) and clear turnaround expectations.',
      'Empty rental and sales listings needed realistic virtual staging previews alongside floor plans and EPCs to convert buyer inquiries.'
    ],
    solutionPoints: [
      'Architectural Navy & Gold design in Next.js App Router + TypeScript + Tailwind CSS v4 with a clear 5-step Booking-to-Delivery roadmap.',
      'Eight dedicated service pages covering Photography, Aerial Photos/Video, Floor Plans, EPCs, Video Tours, Virtual Staging, Property Reels, and Valorframe Film.',
      'Transparent Pricing page (£109+ fixed packages with 1-working-day Dropbox delivery and sky replacement) wired directly to Acuity Scheduling.',
      'Clients & Referrals portal featuring key agency partnerships, an onboarding questionnaire, and a £250 referral program.'
    ],
    mainFeatures: [
      {
        title: '1. Architectural Hero & Direct Shoot Booking',
        description:
          'Presents full-bleed London architectural photography alongside immediate "Book a Shoot" (Acuity Scheduling) and "View Portfolio" actions.',
        src: 'assets/valorframe/live-hero.png',
        caption: 'Live Homepage Hero (valorframe.co.uk) — "Properties. Framed. Perfectly." with direct online shoot booking.'
      },
      {
        title: '2. Eight Specialized Property Media Services',
        description:
          'Breaks down Photography, Aerial Photos & Video, RICS Floor Plans, EPCs, Video Tours, Virtual Staging, Property Reels, and Valorframe Film with dedicated deep-dive pages.',
        src: 'assets/valorframe/live-our-services.png',
        caption: 'Services Grid — All 8 architectural media offerings organized cleanly with Learn More flows.'
      },
      {
        title: '3. Bespoke London Photography Showcase',
        description:
          'Dedicated service pages highlight natural brightness, room flow, and 1-working-day turnaround for estate agents, Airbnb hosts, and homeowners.',
        src: 'assets/valorframe/live-services.png',
        caption: 'Photography Service Page — Editorial presentation paired with naturally lit London interiors.'
      },
      {
        title: '4. Transparent Fixed-Fee Pricing by Property Size',
        description:
          'Eliminates quoting delays with upfront packages (£109 below 2,000 sq ft, £139 for 2,000–3,500 sq ft), deliverables count, sky replacement, and instant Book buttons.',
        src: 'assets/valorframe/live-pricing.png',
        caption: 'Pricing Page — Clear square-footage tiers with direct Acuity package booking.'
      },
      {
        title: '5. Agency Partnerships, Onboarding & £250 Referral Portal',
        description:
          'Showcases trusted London agency clients (including Savills), provides a quick agency onboarding questionnaire, and promotes a £250 cash referral program.',
        src: 'assets/valorframe/live-clients-referrals.png',
        caption: 'Clients & Referrals — Key agency partnerships, onboarding flow, and referral rewards.'
      },
      {
        title: '6. Virtual Staging Before/After & Contact Inquiry',
        description:
          'Shows empty rooms digitally transformed into furnished interiors alongside a direct inquiry form and Harrow, London studio contact details.',
        src: 'assets/valorframe/staging-after.jpg',
        caption: 'Virtual Staging (After) — Digitally furnished bedroom demonstrating realistic lighting and scale.'
      }
    ],
    impact: [
      { value: 'Next.js + TS', label: 'App Router static/SSR performance & clean URLs' },
      { value: '8 Services', label: 'Photo, Aerial, Floor Plan, EPC, Video, Staging, Reel, Film' },
      { value: '£109+ Upfront', label: 'Transparent sq-ft pricing wired to Acuity booking' },
      { value: '1-Day Delivery', label: 'Clear turnaround & Dropbox delivery workflow across London' }
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS v4', 'Acuity Scheduling', 'App Router'],
    links: [
      { label: 'Visit Live Website', url: 'https://www.valorframe.co.uk/', primary: true }
    ],
    gallery: [
      {
        src: 'assets/valorframe/live-hero.png',
        caption: 'Live Homepage Hero — Full-bleed London architectural interior with Book a Shoot & View Portfolio actions.'
      },
      {
        src: 'assets/valorframe/live-our-services.png',
        caption: 'Our Services — Eight property visual services from photography and floor plans to virtual staging and reels.'
      },
      {
        src: 'assets/valorframe/live-services.png',
        caption: 'Photography Service Detail — Editorial framing explaining natural-light presentation for estate agents and hosts.'
      },
      {
        src: 'assets/valorframe/live-pricing.png',
        caption: 'Transparent Pricing — Fixed-fee packages (£109+) by square footage with 24-hour free cancellation.'
      },
      {
        src: 'assets/valorframe/live-clients-referrals.png',
        caption: 'Clients & Referrals — Trusted London agency partnerships, onboarding questionnaire, and £250 referral program.'
      },
      {
        src: 'assets/valorframe/live-about.png',
        caption: 'About Valorframe — Architectural visualizers philosophy and studio direction.'
      },
      {
        src: 'assets/valorframe/live-contact.png',
        caption: 'Contact & Shoot Inquiry — Service-specific inquiry form and Harrow, London contact details.'
      },
      {
        src: 'assets/valorframe/hero-interior.png',
        caption: 'Architectural Photography Showcase — Balanced daylight exposure and wide-angle interior framing.'
      },
      {
        src: 'assets/valorframe/staging-after.jpg',
        caption: 'Virtual Staging (After) — Digitally furnished bedroom demonstrating realistic lighting, textiles, and scale.'
      },
      {
        src: 'assets/valorframe/staging-before.jpg',
        caption: 'Virtual Staging (Before) — Unfurnished room prior to digital staging transformation.'
      }
    ]
  },
  {
    id: 'fillbin',
    number: '05',
    title: 'FillBin — Multi-Vendor Marketplace (Customer App, Seller App, Web & Master Panel)',
    client: 'FillBin.com (Surat, Gujarat — Published on Google Play & Apple App Store)',
    industry: 'Multi-Vendor E-Commerce & Mobile Commerce',
    type: '4-Part Platform: Customer App (iOS/Android), Seller App (iOS/Android), Web Storefront & Master Admin Panel',
    category: 'E-Commerce & Mobile',
    businessContext:
      'FillBin is a multi-vendor online marketplace based in Surat, Gujarat connecting local retail shops and brand sellers with shoppers across India. The platform spans four connected apps: a Customer Shopping App (Android & iOS), a Vendor/Seller App (Android & iOS), a responsive Web Storefront, and a centralized Master Admin Panel managing vendors, commissions, categories, and payouts.',
    summary:
      'Complete four-part multi-vendor commerce ecosystem: iOS & Android Customer App, iOS & Android Seller App with live wallet settlements, responsive Web Marketplace, and Master Admin Panel.',
    issueSummary:
      'Regional sellers needed one mobile tool to list products, manage coupons, track order fulfillment, and monitor commissions/taxes/payouts—while shoppers needed fast multi-seller browsing and checkout across web, Android, and iOS.',
    solutionSummary:
      'Delivered all four connected platforms: Customer Mobile App (Android + iOS), Seller Mobile App (Android + iOS) with real-time Wallet & Analytics, responsive Web Storefront with 35+ categories and Seller Zone, and a Master Admin Panel overseeing vendor approvals, commissions, orders, refunds, and payouts.',
    issuePoints: [
      'Local merchants lacked a dedicated mobile app to add multi-language products, generate SKUs, create discount coupons, and track Pending → Packaging → Out for Delivery → Delivered orders.',
      'Sellers had no clear breakdown of withdrawable balance vs. pending withdrawals, marketplace commissions, delivery charges earned, collected COD cash, and taxes.',
      'Shoppers needed unified discovery across multiple sellers, variant selection (colour/size), multi-seller cart grouping, and push notifications across Android, iOS, and Web.',
      'Platform operators needed a Master Admin Panel to approve vendors, manage 35+ categories/brands, audit refunds, and settle seller withdrawal requests.'
    ],
    solutionPoints: [
      'Customer App (Android & iOS): product search, promotional banners, category/subcategory tree, brand filters, variant picker (colour, size, quantity), multi-vendor cart grouping, order tracking, inbox, and notifications.',
      'Seller / Vendor App (Android & iOS): Business Analytics (Pending, Packaging, Confirmed, Out for Delivery, Delivered, Return), Add Product with SKU generator, Coupon toggles, Bank Info, and Order/Refund queues.',
      'Seller Wallet & Payout Engine: tracks Withdrawable Balance, Withdrawn, Pending Withdrawn, Commission Given, Delivery Charge Earned, Collected Cash, Total Tax, and 1-tap Withdraw Requests.',
      'Web Storefront + Master Admin Panel: mega-category directory, All Sellers storefronts, SKU/HSN product pages, and central Master Admin controls for seller onboarding, commission rules, and settlement approvals.'
    ],
    mainFeatures: [
      {
        title: '1. Multi-Device Web Storefront & Seller Zone',
        description:
          'Responsive marketplace website featuring 35+ categories, featured deals, All Sellers directory, and dedicated Seller Zone onboarding across desktop, tablet, and mobile.',
        src: 'assets/fillbin/mockup.png',
        caption: 'Multi-Device Marketplace — Unified FillBin experience across desktop, laptop, tablet, and mobile.'
      },
      {
        title: '2. Customer App (Android & iOS) — Discovery & Category Tree',
        description:
          'Published on Google Play and Apple App Store with banner promos, brand carousels, two-level category/subcategory browsing, and recommended deals.',
        src: 'assets/fillbin/user-home.png',
        caption: 'Customer App Home — Search, promotional banners, Categories, Brands, and bottom tab navigation.'
      },
      {
        title: '3. Customer Variant Selection & Multi-Seller Cart',
        description:
          'Supports colour/size variant sheets, transparent pricing with shipping & tax breakdown, and multi-seller cart grouping so buyers can check out from multiple shops in one order.',
        src: 'assets/fillbin/user-product-detail.png',
        caption: 'Customer Product Detail — Variant picker (colour, size, quantity), seller store card, and Add to Cart / Buy Now.'
      },
      {
        title: '4. Seller App (Android & iOS) — Live Business Analytics & Orders',
        description:
          'Gives every vendor an instant breakdown of Ongoing Orders (Pending, Packaging, Confirmed, Out for Delivery) and Completed Orders (Delivered, Cancelled, Return) with status tabs.',
        src: 'assets/fillbin/seller-analytics.jpeg',
        caption: 'Seller Business Analytics — Live order counts across Pending, Packaging, Confirmed, Out for Delivery, and Returns.'
      },
      {
        title: '5. Seller Wallet, Commission, Tax & Withdrawals',
        description:
          'Transparent seller finance screen showing Withdrawable Balance, Withdrawn, Pending Withdrawn, Commission Given, Delivery Charge Earned, Collected Cash, Total Tax, and 1-tap Withdraw Requests.',
        src: 'assets/fillbin/seller-wallet.jpeg',
        caption: 'Seller Wallet — Complete financial ledger for commissions, collected cash, taxes, and payout requests.'
      },
      {
        title: '6. Seller Catalog, Coupons & Master Admin Operations',
        description:
          'Sellers add products with SKU auto-generation and manage discount coupons from mobile, synchronized with the Master Admin Panel for vendor approval, category/brand setup, and payout settlement.',
        src: 'assets/fillbin/seller-menu.jpeg',
        caption: 'Seller App Hub — Quick access to My Shop, Add Product, Products, Reviews, Coupons, Wallet, Bank Info, and Settings.'
      }
    ],
    impact: [
      { value: '4 Platforms', label: 'Customer App + Seller App + Web Storefront + Master Admin Panel' },
      { value: 'Android + iOS', label: 'Both Customer & Seller apps live on Google Play & App Store' },
      { value: 'Seller Finance', label: 'Live commission, COD cash, tax & withdrawal settlement ledger' },
      { value: '35+ Categories', label: 'Multi-vendor catalog, brand directory & SKU/HSN support' }
    ],
    techStack: ['Android & iOS Apps', 'Web Storefront', 'Master Admin Panel', 'Multi-Vendor API', 'Seller Wallet & Payouts', 'Push Notifications'],
    links: [
      { label: 'Customer App (Android)', url: 'https://play.google.com/store/apps/details?id=com.tdi.fillbinuser&hl=en_IN', primary: true },
      { label: 'Customer App (iOS)', url: 'https://apps.apple.com/in/app/fillbin-online-shopping-app/id6738115691', primary: false },
      { label: 'Seller App (Android)', url: 'https://play.google.com/store/apps/details?id=com.tdi.fillbinseller&hl=en_IN', primary: false },
      { label: 'Seller App (iOS)', url: 'https://apps.apple.com/in/app/fillbin-seller-app/id6738337069', primary: false }
    ],
    gallery: [
      {
        src: 'assets/fillbin/cover.png',
        caption: 'Web Homepage — Search, mega-categories, promotional banners, featured deals, and seller onboarding.'
      },
      {
        src: 'assets/fillbin/apps-banner.png',
        caption: 'Customer & Seller Apps Overview — Buyer storefront discovery paired with Seller Wallet & Commission dashboard.'
      },
      {
        src: 'assets/fillbin/mockup.png',
        caption: 'Multi-Device Marketplace — Unified FillBin storefront across desktop, laptop, tablet, and mobile.'
      },
      {
        src: 'assets/fillbin/web-sellers.png',
        caption: 'Web All Sellers Directory — Browse regional vendor storefronts with search and pagination.'
      },
      {
        src: 'assets/fillbin/web-products.png',
        caption: 'Web Product Catalog — 1,634+ listings with price range, brand, and category sidebar filters.'
      },
      {
        src: 'assets/fillbin/web-product-detail.png',
        caption: 'Web Product Detail — SKU/HSN info, Next-Day Delivery badge, seller store card, and similar items.'
      },
      {
        src: 'assets/fillbin/web-categories.png',
        caption: 'Web Categories Directory — 35+ top-level categories with nested subcategory navigation.'
      },
      {
        src: 'assets/fillbin/user-home.png',
        caption: 'Customer App Home (iOS/Android) — Search bar, promotional carousel, categories, and brands.'
      },
      {
        src: 'assets/fillbin/user-discovery.png',
        caption: 'Customer App Discovery — Recommended products, latest arrivals, and category rails.'
      },
      {
        src: 'assets/fillbin/user-categories.png',
        caption: 'Customer App Categories — Two-pane category and subcategory tree navigation.'
      },
      {
        src: 'assets/fillbin/user-product-grid.png',
        caption: 'Customer App Product Grid — Clean two-column catalog browsing with ratings and pricing.'
      },
      {
        src: 'assets/fillbin/user-product-detail.png',
        caption: 'Customer App Product Detail — Colour/size variants, seller store link, and Add to Cart / Buy Now.'
      },
      {
        src: 'assets/fillbin/user-cart.png',
        caption: 'Customer App Multi-Seller Cart — Items grouped cleanly by seller store with live total.'
      },
      {
        src: 'assets/fillbin/seller-analytics.jpeg',
        caption: 'Seller App Business Analytics — Ongoing and completed order counts by fulfillment stage.'
      },
      {
        src: 'assets/fillbin/seller-wallet.jpeg',
        caption: 'Seller App Wallet & Payouts — Withdrawable balance, commissions, delivery earnings, COD cash, and taxes.'
      },
      {
        src: 'assets/fillbin/seller-orders.jpeg',
        caption: 'Seller App Order Queue — Filterable Pending, Packaging, and Delivered orders with COD tracking.'
      },
      {
        src: 'assets/fillbin/seller-add-product.jpeg',
        caption: 'Seller App Add Product — Multi-language title/description, SKU generator, brand, and category picker.'
      },
      {
        src: 'assets/fillbin/seller-coupons.jpeg',
        caption: 'Seller App Coupons — Create and toggle store discount codes like #WELCOME-50.'
      },
      {
        src: 'assets/fillbin/seller-menu.jpeg',
        caption: 'Seller App Module Hub — Full suite covering Shop, Products, Reviews, Coupons, Wallet, Messages, and Bank Info.'
      }
    ]
  },
  {
    id: 'divija-jewels',
    number: '06',
    title: 'Divija Jewels — Custom Shopify Fine Jewellery Storefront',
    client: 'Divija Jewels (Surat, Gujarat)',
    industry: 'Fine Jewellery & Diamond D2C E-Commerce',
    type: 'Custom-Designed Shopify E-Commerce Storefront (In Development)',
    category: 'E-Commerce & Mobile',
    businessContext:
      'Divija Jewels is a fine jewellery brand based in Surat crafting made-to-order diamond, platinum, colored gemstone, and 925 sterling silver pieces. While the full storefront is actively under development, key customer-facing collections, trust architecture, and custom Shopify UI/UX experiences are already live at divijajewels.com.',
    summary:
      'Custom-designed Shopify e-commerce website for a Surat fine jewellery brand featuring bespoke luxury UI/UX, multi-currency storefront, 113+ filterable pieces, Shop-the-Film interactive sections, and BIS Hallmark / IGI certification trust cues.',
    issueSummary:
      'Fine jewellery buyers shopping online need luxury editorial presentation, clear gold-purity and gemstone certification guarantees, effortless category filtering, and bespoke customization cues that standard off-the-shelf Shopify themes fail to deliver.',
    solutionSummary:
      'Designed and built a custom Shopify storefront UI/UX tailored for high-trust jewellery commerce—combining editorial storytelling, interactive Shop-the-Film product cards, multi-facet collection filters, metal swatch previews, and WhatsApp concierge support.',
    issuePoints: [
      'Standard Shopify templates feel generic and fail to communicate high-ticket fine jewellery craftsmanship, BIS Hallmarking, and IGI/SGL/DGLA stone certification.',
      'Shoppers browsing 100+ rings, earrings, necklaces, bangles, and bridal sets needed instant filtering by jewellery type, price band, availability, and metal finish.',
      'The brand needed interactive editorial merchandising ("Shop the Film" and "Design Your Own") while rolling out live modules iteratively during ongoing development.'
    ],
    solutionPoints: [
      'Custom Header, Mega-Nav & Multi-Currency UX: Dedicated category navigation (Rings, Earrings, Necklaces, Bangles & Bracelets, Engagement & Wedding, Collections, Gifts, Design Your Own) with search, wishlist, and currency switcher.',
      'High-Trust Hero & Guarantee Strip: Solitaire-clock and campaign hero banners paired with a 4-pillar trust strip (BIS Hallmark, 15-Day Returns, IGI/SGL/DGLA Certificate on Request, Lifetime Exchange & Buyback).',
      'Editorial Craftsmanship & Shop-the-Film Merchandising: Custom Surat atelier storytelling sections plus interactive video-linked product cards (Tennis Necklace, Drop Earrings, Tennis Bracelet) with live metal/stone pricing.',
      'Filterable 113+ Piece Catalog & Concierge Support: Sidebar filters (Jewellery Types, Price, Price Band, Availability), A–Z / price sorting, multi-metal swatch selectors, wishlist hearts, and floating WhatsApp assistance.'
    ],
    mainFeatures: [
      {
        title: '1. Custom Multi-Column Jewellery Mega-Menu & Discovery Filters',
        description:
          'Hovering any top-level category (such as Rings) opens a custom multi-column discovery menu organizing Featured styles (Engagement, Solitaire, Anniversary, Promise, Bands, Cocktail, Infinity), Natural Gemstone Rings (Diamond, Emerald, Ruby, Sapphire, Tanzanite, Opal, Amethyst, Pearl), Lab-Grown Rings, Rings by Stone Shape (Round, Oval, Pear, Heart, Emerald-Cut), Price Range (₹10,000 to Above ₹2,00,000), Metal Purity (9KT, 14KT, 18KT Gold, 925 Silver), and visual promo cards.',
        src: 'assets/divija-jewels/mega-menu.jpg',
        caption: 'Custom Rings Mega-Menu — Multi-column navigation by Featured Style, Natural vs. Lab-Grown Stone, Stone Shape, Price Range, and Metal Purity.'
      },
      {
        title: '2. Luxury Hero, Multi-Currency Header & Guarantee Strip',
        description:
          'Pairs a bespoke header (+91-96876-53555 helpline, centered Divija crest, search, account, wishlist badge, cart, and multi-currency switcher) with a solitaire-clock campaign hero and a 4-pillar trust strip: BIS Hallmark, 15-Day Returns, IGI/SGL/DGLA Certificate on Request, and Lifetime Exchange & Buyback.',
        src: 'assets/divija-jewels/cover.png',
        caption: 'Storefront Hero & Trust Strip — Custom Shopify header, solitaire campaign banner, and 4-pillar jewellery guarantee bar.'
      },
      {
        title: '3. Trending on Divija — Core Material & New Arrival Pillars',
        description:
          'Highlights four curated storefront pillars from the Surat atelier—Diamond Jewellery, Platinum Jewellery, 925 Sterling Silver Jewellery, and New Arrivals—with silk editorial styling and direct collection routing.',
        src: 'assets/divija-jewels/section-trending.png',
        caption: 'Trending on Divija — 4-column category showcase highlighting Diamond, Platinum, 925 Sterling Silver, and New Arrivals.'
      },
      {
        title: '4. The Art of Craftsmanship — Editorial Atelier Narrative',
        description:
          'Dedicated brand storytelling section ("Born from imagination, perfected by passion") pairing campaign lookbook imagery with three craftsmanship pillars: 01 Precision (Every Detail), 02 Artistry (Skilled Artisans), and 03 Heritage (Today’s Tradition).',
        src: 'assets/divija-jewels/section-craftsmanship.png',
        caption: 'The Art of Craftsmanship — Editorial Surat atelier section showcasing Precision, Artistry, and Heritage.'
      },
      {
        title: '5. Interactive "Shop the Film" (The Tennis Set) Merchandising',
        description:
          'Pairs a live autoplay atelier film on the left with synchronized clickable piece cards on the right (Tennis Necklace, Drop Earrings, Tennis Bracelet) showing stone cut, 9KT–18KT made-to-order gold pricing, and instant View Piece navigation.',
        src: 'assets/divija-jewels/section-shop-film.png',
        caption: 'Shop the Film — Interactive video showcase linked directly to Tennis Necklace, Drop Earrings, and Tennis Bracelet cards.'
      },
      {
        title: '6. Our Bestselling Jewellery — Tabbed Category Grid',
        description:
          'Displays made-to-order Surat atelier bestsellers with interactive category tabs (All, Rings, Earrings, Necklaces, Bracelets), Sale tags, wishlist hearts, and direct multi-currency pricing across Amethyst Studs, Classic Hoops, Bolo Bracelets, Bridal Sets, and Solitaires.',
        src: 'assets/divija-jewels/section-favorites.png',
        caption: 'Our Bestselling Jewellery — Category-tabbed bestseller grid (All, Rings, Earrings, Necklaces, Bracelets) with Sale & wishlist actions.'
      },
      {
        title: '7. Interactive 12-Month Birthstone & Gemstone Explorer',
        description:
          'Lets shoppers click any birth month from January (Garnet) through December (Blue Topaz) to dynamically switch the featured gemstone spotlight—updating editorial photography, stone story, and collection CTA (e.g., January Birthstone — Garnet).',
        src: 'assets/divija-jewels/section-lower.png',
        caption: 'Make Birthdays More Colourful — Clickable 12-month birthstone selector dynamically updating the featured gemstone showcase.'
      },
      {
        title: '8. Deep 8-Facet Collection Filters & Metal Purity Swatches',
        description:
          'Collection pages (All 113+ Pieces and Rings 30+ Pieces) provide an 8-accordion filter sidebar—Jewellery Types, Price, Price Band, Availability, Metal, Metal Purity, Gemstone, and Jewellery Style—alongside Most Relevant / A–Z sorting, Sale badges, wishlist hearts, and clickable gold-tone swatches.',
        src: 'assets/divija-jewels/product-detail.png',
        caption: 'Rings Collection & 8-Facet Sidebar Filters — Filter by Jewellery Type, Price, Price Band, Availability, Metal, Metal Purity, Gemstone, and Style.'
      },
      {
        title: '9. Custom Jewellery Product Detail Page (Configurator, Transparent Price Breakup & 8 Cs)',
        description:
          'Bespoke Shopify PDP (shown for Divija Nocturne Cocktail Ring) featuring a live 22K/24K gold rate bar, 4-angle gallery, Diamond Quality selector (K I3 to G VS2), Metal Purity & Colour swatches (18KT vs. 14KT Yellow/Rose/White Gold), Ring Size grid (8–26), Engraving & SGL/IGI Certificate add-ons, Detailed Specifications, Transparent Price Breakup (Gold value + Gemstone + Making charges + 3% GST), interactive "Our 8 Cs Promise" accordion, and "You May Also Like" cross-sells.',
        src: 'assets/divija-jewels/product-nocturne-ring.png',
        caption: 'Jewellery Product Detail Page — Live gold rate ticker, Diamond/Metal/Size configurator, Transparent Price Breakup, and 8 Cs Promise.'
      }
    ],
    impact: [
      { value: '113+ Pieces', label: 'Live filterable catalog across 7 core jewellery categories' },
      { value: '8 Filter Facets', label: 'Type, Price, Band, Availability, Metal, Purity, Gemstone & Style' },
      { value: 'Custom PDP', label: 'Diamond/Purity/Size configurator + Transparent Price Breakup' },
      { value: 'Live in Progress', label: 'Core storefront live at divijajewels.com with ongoing rollout' }
    ],
    techStack: ['Shopify', 'Custom Liquid & Theme UI/UX', 'Multi-Column Mega-Menu', 'Custom PDP Configurator', '8-Facet Collection Filters', 'Transparent Price Breakup'],
    statusBadge: 'In Development · Live Storefront Preview',
    links: [
      { label: 'Visit Live Store', url: 'https://divijajewels.com/', primary: true }
    ],
    demoNote: 'Live Shopify storefront currently in active development — core homepage, mega-menu, collections, and custom product detail pages are live.',
    gallery: [
      {
        src: 'assets/divija-jewels/cover.png',
        caption: 'Storefront Hero & Trust Strip — Custom Shopify navigation, multi-currency switcher, solitaire banner, and BIS Hallmark / IGI guarantee bar.'
      },
      {
        src: 'assets/divija-jewels/mega-menu.jpg',
        caption: 'Custom Rings Mega-Menu — Multi-column navigation across Featured, Natural Gemstone, Lab-Grown, Stone Shape, Price Range, and Metal Purity.'
      },
      {
        src: 'assets/divija-jewels/product-nocturne-ring.png',
        caption: 'Custom Jewellery Product Detail Page (Nocturne Cocktail Ring) — Live 22K/24K gold rate ticker, Diamond Quality & 14KT/18KT Gold configurator, Ring Size 8–26, SGL/IGI add-on, Transparent Price Breakup, and 8 Cs Promise.'
      },
      {
        src: 'assets/divija-jewels/section-trending.png',
        caption: 'Trending on Divija — Diamond, Platinum, 925 Sterling Silver, and New Arrivals collection cards.'
      },
      {
        src: 'assets/divija-jewels/section-craftsmanship.png',
        caption: 'The Art of Craftsmanship — Editorial Surat atelier section highlighting Precision, Artistry, and Heritage.'
      },
      {
        src: 'assets/divija-jewels/section-shop-film.png',
        caption: 'Shop the Film (The Tennis Set) — Autoplay atelier film linked to Tennis Necklace, Drop Earrings, and Tennis Bracelet cards.'
      },
      {
        src: 'assets/divija-jewels/section-favorites.png',
        caption: 'Our Bestselling Jewellery — Tabbed product grid (All, Rings, Earrings, Necklaces, Bracelets) with Sale tags and wishlist hearts.'
      },
      {
        src: 'assets/divija-jewels/section-lower.png',
        caption: 'Make Birthdays More Colourful — Interactive 12-month birthstone selector with dynamic January Garnet spotlight.'
      },
      {
        src: 'assets/divija-jewels/product-detail.png',
        caption: 'Rings Collection & 8-Facet Filter Sidebar — Filter by Type, Price, Price Band, Availability, Metal, Metal Purity, Gemstone, and Jewellery Style.'
      },
      {
        src: 'assets/divija-jewels/collections.png',
        caption: 'All Jewellery Catalog (113 Pieces) — Promotional banner, A–Z sorting, Sale tags, wishlist hearts, and metal finish swatches.'
      }
    ]
  },
  {
    id: 'jewel-order-system',
    number: '07',
    title: 'Jewel Order System — Order Management Panel & Public Buyer Catalogue',
    client: 'Arnica Jewels (Surat, Global B2B Wholesale)',
    industry: 'B2B Jewellery Manufacturing & Wholesale Export (Surat)',
    type: 'Private Operations ERP + Public Customer Catalogue',
    category: 'Enterprise & ERP',
    businessContext:
      'A B2B jewellery manufacturer and exporter coordinates custom diamond and gold orders every day across two completely different groups: internal staff and factory karigars who manage confidential buyer codes, weights, diamond specs, and 7-stage production — and external buyers who simply want to browse approved jewellery designs. Because the real client database holds private customer orders and business metrics, this live public demo recreates the full internal Management Panel (#/dashboard) using sample data alongside the live zero-login Public Buyer Catalogue (#/catalogue/public) with intentionally limited, safe product fields.',
    summary:
      'Dual-mode jewellery platform uniting a full private order & manufacturing ERP with a zero-login customer catalogue showing only safe design specs.',
    issueSummary:
      'Sales reps spent 2–4 hours per buyer inquiry searching scattered folders for photos, sending messy WhatsApp zips, and manually retyping specs into Excel — causing 5–10% factory remake errors and exposing no live production status or clean buyer-only storefront.',
    solutionSummary:
      'Built a Vue 3, Firebase, and Cloudinary platform split into two purpose-built experiences: a role-protected internal Management Panel (7-stage order tracking, piece splitting, Excel sync, and PDF generator) and a separate zero-login Public Catalogue displaying strictly limited, buyer-safe data.',
    issuePoints: [
      'Manual file hunting across laptops and Google Drive wasted 2–4 hours on every international buyer catalog request.',
      'Sending loose WhatsApp images and heavy .zip folders looked unprofessional and mixed up design codes.',
      'Re-entering gold KT, ring size, and diamond specs into Excel sheets led to 5–10% costly factory production mistakes.',
      'Internal factory sheets could not be shared directly with buyers because customer codes, pending lot counts, and order notes are confidential.',
      'No piece-level tracking existed when half of an order moved to Finished Stock while the remaining pieces stayed In CAD or In Production.'
    ],
    solutionPoints: [
      'Centralized Product Library assigns sequential serials (#1, #2...), design codes (DR1001), gold/diamond weights, and cloud photos searchable in seconds.',
      '1-Click Branded PDF Catalogue Generator lets reps pick exact buyer-requested designs, arrange layout order, and download a clean PDF immediately.',
      'Structured Order Form & Excel Import/Export lock in Gold KT, Tone, Net Weight, Center & Side Diamond specs so factory sheets stay 100% accurate.',
      'Separate Zero-Login Public Catalogue (#/catalogue/public) exposes strictly limited buyer data (Design Code, Category, Photos, GWT, DWT) while keeping all private orders, customer codes, and factory workflows completely hidden.',
      '7-Stage Workflow & Pieces-by-Stage Splitter (Pending → Solitaire Ready → In CAD Design → Side Diamond Ready → In Production → Ready Jewellery in Stock → Delivered) tracks partial deliveries down to individual pieces.'
    ],
    mainFeatures: [
      {
        title: '1. Live Operations Dashboard & Stage Counters (#/dashboard)',
        description:
          'Gives owners and coordinators an instant morning snapshot across 168+ orders and 2,600+ pieces broken into live stage cards (Pending, Solitaire Ready, In CAD Design, Side Diamond Ready, In Production, Ready Stock, Delivered, Cancelled). Teams can tick multiple orders and export one combined Factory Production PDF straight from the table.',
        src: 'assets/jewel-order-system/live-dashboard.png',
        caption: 'Internal Dashboard — Live stage counters, piece totals, and multi-order batch PDF export.'
      },
      {
        title: '2. Orders Archive with Multi-Filter Search & Excel Sync (#/orders)',
        description:
          'Replaces cluttered spreadsheets with a unified, searchable archive filterable by Order No, Customer Code (C-Code), Design No, Date Range, Status Stage, Mixed Gold KT tags (14 KT, 18 KT, 14/22 KT), and Category — complete with one-click Import Excel and Export All Excel.',
        src: 'assets/jewel-order-system/live-orders.png',
        caption: 'Orders Archive — Filter by date, production stage, KT purity, or category and sync with Excel.'
      },
      {
        title: '3. Digital Order Sheet & Piece-by-Piece Stage Splitting (#/order/:id)',
        description:
          'Each order opens as a clean digital manufacturing job card displaying customer code, stamping/logo requirements, special remarks, and separate tables for Jewellery, Gold, and Center/Side Diamonds. With "Move pcs", partial quantities within an order can advance independently across stages.',
        src: 'assets/jewel-order-system/live-order-detail.png',
        caption: 'Order Details — Full gold & diamond specification tables with piece-level stage splitting.'
      },
      {
        title: '4. Central Product Library (#/products)',
        description:
          'Stores every jewellery master design in one organized gallery with serial numbers, design codes, category badges, Gross Weight (GWT), Diamond Weight (DWT), and multi-angle photos — eliminating folder hunting across staff computers.',
        src: 'assets/jewel-order-system/live-products.png',
        caption: 'Product Library — Master design registry linking serial numbers, codes, weights, and photo angles.'
      },
      {
        title: '5. On-Demand Branded PDF Catalogue Generator (#/catalogue)',
        description:
          'When a client asks for 15 specific rings or earrings, staff filter the Product Library, check the matching pieces, reorder pages in the right-hand panel, and generate a ready-to-send branded PDF catalogue in under a minute.',
        src: 'assets/jewel-order-system/live-catalogue-generator.png',
        caption: 'Catalogue Generator — Select specific designs, organize page order, and export a buyer PDF.'
      },
      {
        title: '6. Zero-Login Customer Public Catalogue (#/catalogue/public)',
        description:
          'Built specifically so external clients can browse collections from a single public link without logging in — and designed to expose very limited, safe data only: Design Code, Category, high-res photos, GWT, and DWT, keeping pricing, customer codes, and factory status completely private.',
        src: 'assets/jewel-order-system/live-public-grid.png',
        caption: 'Public Buyer Catalogue — Zero-login client view filtered by jewellery type with intentionally limited specs.'
      }
    ],
    impact: [
      { value: '< 60 sec', label: 'Buyer catalog prep (down from 2–4 hrs)' },
      { value: '0%', label: 'Factory specification errors (from 5–10%)' },
      { value: '7 Stages', label: 'Live piece-level manufacturing visibility' },
      { value: 'Private + Public', label: 'Strict data isolation between ERP & buyer view' }
    ],
    techStack: ['Vue 3', 'Vite', 'Element Plus', 'Pinia', 'Firebase Firestore', 'Cloudinary', 'ExcelJS', 'jsPDF'],
    links: [
      { label: 'Open Live Panel Demo', url: 'https://sunny-squirrel-f2fa00.netlify.app/#/dashboard', primary: true },
      { label: 'Open Public Buyer Catalogue', url: 'https://sunny-squirrel-f2fa00.netlify.app/#/catalogue/public', primary: false }
    ],
    demoNote:
      'Public sample-data sandbox recreating the private client system safely. On the login screen, click "Use demo login" then "Login" (no sign-up needed). Open the second link for the zero-login Customer Public Catalogue showing intentionally limited buyer data. Sample data resets daily.',
    gallery: [
      {
        src: 'assets/jewel-order-system/live-dashboard.png',
        caption: 'Management Dashboard (#/dashboard) — Live counters across all 7 production stages plus bulk order PDF export.'
      },
      {
        src: 'assets/jewel-order-system/live-orders.png',
        caption: 'Orders Archive (#/orders) — Multi-filter search, Gold KT badges, inline status updates, and Excel import/export.'
      },
      {
        src: 'assets/jewel-order-system/live-order-detail.png',
        caption: 'Order Details Sheet (#/order/:id) — Customer code, stamping/logo rules, diamond spec matrix, and piece-level stage splitting.'
      },
      {
        src: 'assets/jewel-order-system/live-order-new.png',
        caption: 'Create New Order (#/order/new) — Structured entry for delivery days, stamping/logo switches, and multiple item rows.'
      },
      {
        src: 'assets/jewel-order-system/live-products.png',
        caption: 'Product Library (#/products) — Centralized jewellery SKUs with serial numbers, design codes, GWT/DWT, and photos.'
      },
      {
        src: 'assets/jewel-order-system/live-catalogue-generator.png',
        caption: 'PDF Catalogue Generator (#/catalogue) — Visual picker to curate custom buyer selections and arrange PDF pages.'
      },
      {
        src: 'assets/jewel-order-system/live-public-hero.png',
        caption: 'Public Buyer Catalogue Hero (#/catalogue/public) — Zero-login welcome banner displaying live collection totals.'
      },
      {
        src: 'assets/jewel-order-system/live-public-grid.png',
        caption: 'Public Buyer Storefront Grid — Buyers search or filter across Bangle, Earring, Necklace, Pendant, and Ring cards.'
      },
      {
        src: 'assets/jewel-order-system/live-public-detail.png',
        caption: 'Public Piece Quick-View — Shows only safe fields (Top/Side photos, GWT 3.89 g, DWT 0.63 ct) while hiding all private business data.'
      },
      {
        src: 'assets/jewel-order-system/live-settings.png',
        caption: 'System Settings (#/settings) — Configurable dropdown master lists for Jewellery Types, Gold KT, Gold Tones, and Silver Tones.'
      },
      {
        src: 'assets/jewel-order-system/live-login.png',
        caption: 'Public Sandbox Gate (#/login) — Protects the real client database while letting visitors enter the sample-data demo via one click.'
      }
    ]
  },
  {
    id: 'diamond-inventory',
    number: '08',
    title: 'Diamond Inventory — Loose Diamond Stock Sheets, Factory Issues & Traceability Ledger',
    client: 'Arnica Jewels (Surat, Lab-Grown Diamonds)',
    industry: 'B2B Lab-Grown Diamonds & Jewellery Manufacturing (Surat)',
    type: 'Inventory / Ledger-Driven Stock ERP',
    category: 'Enterprise & ERP',
    businessContext:
      'Diamond manufacturers and jewellery workshops handle thousands of loose melee diamonds alongside certified GIA/IGI/HRD single stones moving continuously between diamond suppliers, setting factories, and wholesale buyers. Instead of letting staff manually type changing stock balances—where one typo loses carats—every supplier purchase, workshop issue, sale, or breakage is saved as a dated stock sheet, and live inventory is always calculated straight from the ledger.',
    summary:
      'Ledger-driven diamond stock ERP where every Stock In, Factory Issue, Sale, and Breakage sheet computes live stone lots, factory balances, and certificate traceability automatically.',
    issueSummary:
      'Parcels of loose melee and certified stones moved between suppliers, setting karigars, and buyers across paper slips and manual Excel tabs—so managers never knew exact pcs/carats in safe stock or which lots were still sitting with factory orders.',
    solutionSummary:
      'Built a Vue 3 + Firebase Firestore system modeled directly on the client’s Excel sheet workflow: zero-manual-edit stock calculation grouped by diamond lot & certificate number, an At-Manufacturing tracker per order, MM-to-CT size charts, printable diamond vouchers, and a soft-delete Recycle Bin.',
    issuePoints: [
      'Typed Excel balances frequently went stale or negative because purchases, workshop issues, and loose sales lived in disconnected sheets.',
      'Melee diamonds (0.80 MM – 3.00 MM) and certified GIA/IGI single stones needed completely different tracking granularity without separate software.',
      'Once diamonds were issued to manufacturing for orders, supervisors struggled to see which parcels were still pending at casting or setting workshops.',
      'Manual carat calculations from sieve/MM sizes during fast desk entry caused costly weight discrepancies.',
      'Deleting an erroneous Excel row permanently wiped stock history, making end-of-month audits impossible.'
    ],
    solutionPoints: [
      'True Ledger Accounting: stock is never typed directly—every Stock In, Issue for orders, Sale, and Broken/Lost sheet recalculates live pcs and carats (to 3 decimal places) automatically, blocking save if an issue exceeds In Stock.',
      'Automatic Lot Grouping & Traceability Ledger: groups parcels by Type (CVD, HPHT, LGD MIX, Moissanite, Gemstones, CZ), Shape, MM, Color, Clarity, Cut, and Certificate No., with a one-click Ledger modal showing every movement and running balance.',
      'At Manufacturing Queue per Order: every Issue row carries C. Code, Order No., Issue Date, and Receive Date—listing all unreturned diamonds by workshop until marked received.',
      'Built-In MM Size-to-Carat Chart & Excel Sync: choosing a Shape + MM Size auto-fills Carat/Stone and Total CT from configurable Settings tables, alongside full `.xlsx` sheet import and multi-sheet Excel export.',
      'Printable Slip Vouchers & Soft-Delete Bin: every saved sheet generates a formatted Diamond Issue/Sales Voucher for physical sign-off, while deleted sheets stay recoverable in the Recycle Bin with one-click Restore.'
    ],
    mainFeatures: [
      {
        title: '1. Live Vault Dashboard & Same-Day Movement KPIs (#/dashboard)',
        description:
          'Opens with four live balance cards computed across all saved sheets: total In Stock (6,824+ ct / 144,910+ pcs), diamonds currently At Manufacturing across open orders, Today In, and Today Out—plus a quick "+ New Entry" shortcut and Recent Entries feed.',
        src: 'assets/diamond-inventory/live-dashboard.png',
        caption: 'Operations Dashboard — Live vault carats, factory WIP orders, today’s inward/outward totals, and recent sheets.'
      },
      {
        title: '2. Automatic Lot-Grouped Stock Table (#/stock)',
        description:
          'Combines every movement into live stone lots across CVD, HPHT, LGD MIX, Moissanite, Gemstones, CZ, and certified GIA/IGI/HRD stones. Teams search by shape, MM size, color, order no., or certificate no., filter empty lots, and inspect total In, Out, and current Balance.',
        src: 'assets/diamond-inventory/live-stock.png',
        caption: 'Live Stock Summary — 26 active stone types rolled up automatically from saved movement sheets.'
      },
      {
        title: '3. Lot-Level In/Out Traceability Ledger Modal',
        description:
          'Clicking "Ledger" on any stone opens its full audit trail: Total Stock In, Total Stock Out, Current Balance, and At Manufacturing qty, followed by a chronological transaction table showing running pcs/carat balance per entry—exportable to Excel or Print Ledger Slip.',
        src: 'assets/diamond-inventory/live-stock-ledger.png',
        caption: 'Traceability Ledger — Full chronological in/out audit trail and running balance for any stone lot.'
      },
      {
        title: '4. At Manufacturing Order Queue (#/stock?tab=factory)',
        description:
          'Dedicated factory tracking tab isolating every diamond parcel currently issued to casting or setting workshops, organized by Order No. (`#ORD-...`), Customer Code (`DEMO-A..F`), Issue Date, Stone spec, Pieces, Total CT, and source Entry sheet until the Receive Date is filled.',
        src: 'assets/diamond-inventory/live-at-manufacturing.png',
        caption: 'At Manufacturing Tab — Live breakdown of diamonds held at workshops per Order No. and Customer Code.'
      },
      {
        title: '5. Excel-Style Entry Grid, Stock Picker & .xlsx Import (#/entry/new)',
        description:
          'Mirrors the diamond team’s familiar spreadsheet layout across four sheet modes (Stock In, Issue for orders, Sale, Broken/Lost) with MM Size-to-CT auto-fill, row cloning, insufficient-stock guardrails on outward sheets, and one-click Excel import with a downloadable blank template.',
        src: 'assets/diamond-inventory/live-entry-new.png',
        caption: 'New Entry Sheet — Keyboard-friendly spreadsheet grid supporting Stock In, Factory Issues, Sales, Breakage, and Excel import.'
      },
      {
        title: '6. Sortable Entry Sheet, Print Voucher & Soft-Delete Bin (#/entry/:id)',
        description:
          'Inspecting any saved entry sheet reveals column-level sorting and filtering, Excel export, Print Voucher / Slip preview with authorized signature blocks, Edit access, and safe removal to the soft-delete Bin where sheets can be restored without losing ledger history.',
        src: 'assets/diamond-inventory/live-entry-detail.png',
        caption: 'Entry Sheet View — Column-filterable diamond rows with Print Voucher, Excel Export, Edit, and Move to Bin.'
      }
    ],
    impact: [
      { value: '26+ Lots', label: 'Melee & certified GIA/IGI/HRD lots computed live' },
      { value: '117+ Sheets', label: 'Full year of sample inward, factory issue, sale & breakage' },
      { value: '0 Negative', label: 'Stock balances verified mathematically from the ledger' },
      { value: '4 Modes', label: 'Stock In, Issue for Orders, Loose Sale & Broken / Lost' }
    ],
    techStack: ['Vue 3', 'Vite', 'Element Plus', 'Pinia', 'Firebase Firestore', 'ExcelJS', 'Print Vouchers'],
    links: [
      { label: 'Open Live Demo Panel', url: 'https://frabjous-maamoul-7f44e0.netlify.app/#/dashboard', primary: true }
    ],
    demoNote:
      'Public sample-data sandbox mirroring the client’s diamond ledger safely. On the sign-in card, click "Use demo login" then "Login" (no sign-up required). Loaded with 117+ active stock sheets across 26 stone lots, today’s In/Out activity, 11 open workshop orders, and 2 Bin entries for restore testing; sample data resets daily.',
    gallery: [
      {
        src: 'assets/diamond-inventory/live-dashboard.png',
        caption: 'Dashboard (#/dashboard) — Live Vault Stock (6,824+ ct), At Manufacturing WIP, Today In / Today Out KPIs, and Recent Entries.'
      },
      {
        src: 'assets/diamond-inventory/live-entries.png',
        caption: 'Entries Archive (#/entries) — All saved Stock In, Issue for orders, Sale, and Broken/Lost sheets searchable by party, order no., or date range.'
      },
      {
        src: 'assets/diamond-inventory/live-entry-new.png',
        caption: 'Create Stock Sheet (#/entry/new) — Spreadsheet entry grid with four transaction modes, auto MM-to-CT lookup, and Excel import.'
      },
      {
        src: 'assets/diamond-inventory/live-entry-detail.png',
        caption: 'Entry Detail Sheet (#/entry/:id) — Per-column filters, line totals, Excel download, and instant voucher print trigger.'
      },
      {
        src: 'assets/diamond-inventory/live-entry-voucher.png',
        caption: 'Print Preview & Diamond Voucher Slip — Sign-off voucher showing Entry No, Party, stone breakdown, and signature blocks.'
      },
      {
        src: 'assets/diamond-inventory/live-stock.png',
        caption: 'Live Stock Summary (#/stock) — Automatic In, Out, and Balance rollup across 26 CVD, HPHT, LGD Mix, Moissanite, Gemstone, CZ, and certified lots.'
      },
      {
        src: 'assets/diamond-inventory/live-at-manufacturing.png',
        caption: 'At Manufacturing Queue (#/stock?tab=factory) — Unreturned workshop issues grouped by Order No. and Customer Code.'
      },
      {
        src: 'assets/diamond-inventory/live-stock-ledger.png',
        caption: 'In/Out Traceability Ledger — Lot-specific running pcs & carat audit trail with filterable movement types and Print Ledger Slip.'
      },
      {
        src: 'assets/diamond-inventory/live-bin.png',
        caption: 'Soft-Delete Recycle Bin (#/bin) — Deleted sheets excluded from stock calculations with Restore as it is, Restore & edit, or Delete forever.'
      },
      {
        src: 'assets/diamond-inventory/live-settings.png',
        caption: 'Dropdown Master Lists (#/settings) — Configurable tags for 6 Diamond Types, 26 Shapes, 22 Colors, 15 Clarities, 7 Cuts, and 5 Certificate Labs.'
      },
      {
        src: 'assets/diamond-inventory/live-settings-chart.png',
        caption: 'MM Size-to-Carat Chart (#/settings) — Shape-wise millimeter conversion rows (66 Round sizes built in) powering auto weight calculations.'
      },
      {
        src: 'assets/diamond-inventory/live-login.png',
        caption: 'Public Sandbox Login (#/login) — One-click "Use demo login" access protecting real client records while showcasing the full ERP.'
      }
    ]
  },
  {
    id: 'zenspine',
    number: '09',
    title: 'ZenSpine — Multi-Clinic Spine EMR, Consultation & Billing Portal',
    client: 'ZenSpine Clinic (Dr. Rakesh — Dadar, Malad, Nashik)',
    industry: 'Orthopedic & Spine Healthcare Clinics (Multi-Branch OPD)',
    type: 'Healthcare SaaS / Clinic EMR, Scheduling & Billing',
    category: 'Healthcare',
    businessContext:
      'ZenSpine is a specialized orthopedic and spine practice run by Dr. Rakesh across three clinic locations in Dadar, Malad, and Nashik. Every OPD day, the doctor and clinic staff register new patients, track referral channels (such as Google Search, YouTube, or self-walk-ins), schedule branch-specific time slots without overlaps, record detailed spine examinations and MRI findings, attach X-rays, print prescription reports on clinic letterhead, and settle consultation plus procedure charges via Cash, UPI, or Card.',
    summary:
      'End-to-end clinical workspace uniting multi-branch appointment booking, template-assisted spine consultations & Rx printing, an X-Ray vault, and itemized OPD billing.',
    issueSummary:
      'Running three separate clinic branches on paper files and disconnected spreadsheets slowed down OPD hours, forced repetitive typing of standard spine exam and MRI notes, and separated patient X-rays and billing history from the doctor’s consultation desk.',
    solutionSummary:
      'Built a unified Doctor & Clinic Portal combining a multi-location KPI dashboard, conflict-aware slot booking, a 9-section template-driven Consultation & Rx builder with X-Ray Vault and letterhead PDF export, and integrated Cash/UPI/Card billing with Excel reporting.',
    issuePoints: [
      'Managing daily appointments across Dadar, Malad, and Nashik made tracking pending vs. completed visits and avoiding overlapping time slots error-prone.',
      'Re-typing repetitive spine findings (antalgic posture, L4–L5 tenderness, Straight Leg Raise SLR angles, lumbar MRI disc herniation notes) slowed down busy OPD sessions.',
      'Patient X-rays, past consultation visits, referral sources, and payment totals sat in separate folders outside the consultation screen.',
      'Clinic staff lacked a fast way to add extra procedural charges (Ultrasound, X-Ray, Dressing) alongside consultation fees and reconcile Cash, UPI, and Card collections.'
    ],
    solutionPoints: [
      'Multi-Branch Dashboard & Appointments Hub showing Today’s Appointments, Completed/Pending counters, clinic location tags, referral channels, and instant "Start Consultation" launch.',
      'Conflict-Aware Appointment Booking with live "Already Booked Today" slot chips, New Patient vs. Follow Up type selection, and a live Booking Ledger summary.',
      '9-Section Clinical Consultation & Rx Builder with reusable "Templates" on every card (Chief Complaints, Examination, MRI Imaging, Diagnosis, Opinion & Plan, Medicine Rx), Media & X-Ray Vault (camera + report upload), and 1-click Letterhead PDF / Print Report.',
      'Integrated Consultation Billing & Finance Dashboard supporting itemized add-on charges (Ultrasound, X-Ray, Dressing), Cash/UPI/Card settlement, date-filtered collection analytics, and Excel export.'
    ],
    mainFeatures: [
      {
        title: '1. Doctor Dashboard & Multi-Location OPD Queue',
        description:
          'Greets Dr. Rakesh with live daily metrics (Today’s Appointments, Completed, Pending, Total Patients) and Today’s Schedule across Dadar, Malad, and Nashik—showing referral sources, New Patient vs. Follow Up tags, and one-click Start Consultation.',
        src: 'assets/zenspine/dashboard.png',
        caption: 'Doctor Dashboard — Real-time OPD KPI cards and multi-branch schedule with instant consultation launch.'
      },
      {
        title: '2. 9-Section Clinical Consultation, Rx & X-Ray Vault',
        description:
          'Structures every spine consultation into template-assisted cards: Chief Complaints, History, Current Situation, Physical Examination (SLR angles, L4–L5 spasm), MRI Imaging findings, Diagnosis, Opinion & Plan, Medicine (Rx) dosage/duration rows, and a Media & X-Ray Vault with Letterhead PDF and Print Report.',
        src: 'assets/zenspine/consultation.png',
        caption: 'Consultation Workspace — Template-driven spine exam, MRI findings, Rx builder, X-Ray Vault, and Letterhead PDF print.'
      },
      {
        title: '3. Patient Detail Hub & Longitudinal History',
        description:
          'Centralizes each patient’s age, phone, clinic branch, referral tag, and medical notes alongside four focused tabs (Overview, Visits & History, Reports, Billing), an Internal Consistency Level score, and Total Spend.',
        src: 'assets/zenspine/patient-detail.png',
        caption: 'Patient Detail Hub — Unified patient profile with Consistency Score, Total Spend, and tabbed clinical/billing history.'
      },
      {
        title: '4. Overlap-Free Appointment Booking & Live Ledger',
        description:
          'Lets front-desk staff pick an existing patient or register a new one, select a date and clinic branch, see "Already Booked Today" time pills in red to avoid double-booking, and verify everything in the dark Booking Ledger panel.',
        src: 'assets/zenspine/book-appointment.png',
        caption: 'Book Appointment — Date/slot picker displaying booked-slot conflict pills and live Booking Ledger preview.'
      },
      {
        title: '5. Itemized Consultation Billing (Cash, UPI & Card)',
        description:
          'Built directly into the OPD workflow so staff select the patient, enter the base Consultation Fee, add itemized clinic charges (such as Ultrasound, X-Ray, or Dressing), pick Cash/UPI/Card, toggle Paid status, and save in seconds.',
        src: 'assets/zenspine/new-bill.png',
        caption: 'New Bill Entry — Consultation fee plus itemized Ultrasound, X-Ray, and Dressing charges with Cash/UPI/Card selector.'
      },
      {
        title: '6. Clinic Finance Analytics & Excel Export',
        description:
          'Tracks Total Earnings (Paid), Total Pending, and collection records filterable by All Time, Today, Yesterday, Last 7 Days, or This Month across all three clinic locations—with one-click Export Excel for accounting.',
        src: 'assets/zenspine/finance.png',
        caption: 'Finance Dashboard — Multi-branch collection records filterable by date window and payment method with Excel export.'
      }
    ],
    impact: [
      { value: '3 Clinics', label: 'Unified OPD across Dadar, Malad & Nashik' },
      { value: '9-Section EMR', label: 'Template-assisted spine exam, MRI & Rx workflow' },
      { value: '1-Click PDF', label: 'Branded letterhead reports & X-Ray vault attached' },
      { value: 'Cash · UPI · Card', label: 'Itemized OPD billing & Excel finance export' }
    ],
    techStack: ['React / Web Portal', 'EMR Workflow', 'Clinical Templates', 'X-Ray Media Vault', 'PDF Print Engine', 'OPD Billing & Excel Export'],
    statusBadge: 'Private Healthcare SaaS (3 Branches)',
    links: [],
    gallery: [
      {
        src: 'assets/zenspine/dashboard.png',
        caption: 'Doctor Dashboard — Daily KPI cards and multi-branch Today’s Schedule with one-click Start Consultation.'
      },
      {
        src: 'assets/zenspine/patient-directory.png',
        caption: 'Patient Directory — Searchable patient registry across Dadar, Malad, and Nashik with Edit, Delete, Info, and Excel Export.'
      },
      {
        src: 'assets/zenspine/add-patient.png',
        caption: 'Add New Patient — Clean intake form capturing Personal Info, Contact Details, Clinic Location, Referral Source, and Medical Notes.'
      },
      {
        src: 'assets/zenspine/patient-detail.png',
        caption: 'Patient Detail Hub — Overview, Visits & History, Reports, and Billing tabs with Consistency Level and Total Spend.'
      },
      {
        src: 'assets/zenspine/appointments.png',
        caption: 'Appointments Schedule — Filterable daily booking list with Booked/Completed badges, New vs. Follow-Up tags, and Export.'
      },
      {
        src: 'assets/zenspine/book-appointment.png',
        caption: 'Book Appointment — Interactive calendar and time-slot selector with Already Booked conflict pills and Booking Ledger.'
      },
      {
        src: 'assets/zenspine/consultation.png',
        caption: 'Full Clinical Consultation & Rx Builder — Reusable clinical templates, SLR/MRI notes, Medicine (Rx), X-Ray Vault, and Letterhead PDF.'
      },
      {
        src: 'assets/zenspine/finance.png',
        caption: 'Finance Dashboard — Paid vs. Pending earnings overview, date-window pills, payment method tags, and Export Excel.'
      },
      {
        src: 'assets/zenspine/new-bill.png',
        caption: 'New Bill Entry — Consultation fee combined with itemized Ultrasound, X-Ray, and Dressing rows and Cash/UPI/Card payment.'
      },
      {
        src: 'assets/zenspine/fees-billing.png',
        caption: 'Consultation Billing & Financial Records — Today’s earnings, settlements count, and per-appointment Create/Edit Bill actions.'
      }
    ]
  },
  {
    id: 'kanaiya-dairy',
    number: '10',
    title: 'Kanaiya Dairy & Bakery — In-Store Scan, Loose-Unit Order & Bag-Free Checkout App',
    client: 'Kanaiya Dairy Farm & Sweets (Mota Varaccha, Surat)',
    industry: 'Retail Dairy, Bakery & Indian Sweets',
    type: 'In-Store Self-Shopping & Counter-Pack Mobile App',
    category: 'E-Commerce & Mobile',
    businessContext:
      'Kanaiya Dairy Farm & Sweets (કનૈયા ડેરીફાર્મ & સ્વીટ્સ) in Mota Varaccha, Surat operates a high-footfall retail bakery, dairy, and sweets store selling both packaged barcoded goods and fresh loose items sold by weight or rupee value. Walk-in customers open the Kanaiya Dairy app inside the store to scan packaged products, select loose item weights, send their cart to the counter without carrying a shopping basket, and simply pay when staff hand over their packed order.',
    summary:
      'In-store self-shopping and bag-free checkout app where bakery and dairy customers scan packaged barcodes, pick loose-product weights or rupee units, place their cart, and pay at the counter where staff have already collected and billed every item.',
    issueSummary:
      'During busy store hours, walk-in bakery and dairy shoppers had to juggle shopping baskets, wait at multiple loose-sweets and dairy counters, and queue again while cashiers manually weighed, typed, and totaled packaged and loose items.',
    solutionSummary:
      'Built a guided in-store mobile app where customers scan packaged barcodes, choose loose-product weight or price units, submit a numbered cart straight to store staff, and walk up to the billing desk to pay a ready GST & FSSAI invoice and track all past bills.',
    issuePoints: [
      'Walk-in shoppers buying both packaged items (milk, cheese, chocolates, snacks) and loose sweets/bakery items had to carry physical baskets and wait twice—once for weighing and again at billing.',
      'Manual rate math for loose items ordered by custom weight (1–4 kg) or rupee budget (₹100, ₹200, ₹500) slowed down peak evening queues.',
      'Customers had no simple way to combine packaged and loose counter items into one clear receipt or track their previous store bills.'
    ],
    solutionPoints: [
      'Bag-Free In-Store Barcode Scanning: Customers tap "TAP TO SCAN" on the home screen to scan packaged dairy and bakery barcodes directly off the shelf into their digital cart.',
      'Loose Product Unit & Price Selector: Customers browse loose items (Kaju Katli, Paneer, Sweets, Bakery Bread) and pick preset weights (1–4 kg) or rupee amounts (₹100–₹675) with zero manual calculation.',
      'Numbered Carts & Staff Pre-Packing Handoff: Customers create or select a numbered cart (Cart #01–#40 with Name and Mobile No.) and tap Place Order—alerting store staff to collect and pack the exact items before the customer reaches the counter.',
      'Combined GST & FSSAI Billing + Bills History: Staff issue a single Print Bill combining packaged SKUs and loose sweets/dairy under GSTIN & FSSAI details, while customers can review every past bill anytime in the Bills tab.'
    ],
    mainFeatures: [
      {
        title: 'In-Store Barcode Scan & Bag-Free Shopping Home',
        description:
          'Customers open the app inside the store and use the prominent TAP TO SCAN barcode frame to scan packaged milk, cheese, bread, or snacks directly into their cart—or browse categories (Milk, Cheese, Paneer, Coco) and Populars without carrying a physical shopping basket.',
        src: 'assets/kanaiya-dairy/screen-2.png',
        caption: 'Kanaiya Dairy home screen with TAP TO SCAN barcode reader, categories, and popular products'
      },
      {
        title: 'Loose Product Listing with Weight & Price Unit Selector',
        description:
          'For loose sweets, paneer, and bakery items sold without barcodes, customers pick a product (such as Kaju Katli) and toggle between Weight (1 kg, 2 kg, 3 kg, 4 kg or custom kg) and Price (₹100, ₹200, ₹500, ₹675 or custom ₹) before tapping Submit.',
        src: 'assets/kanaiya-dairy/screen-6.png',
        caption: 'Loose product weight and price selector modal for Kaju Katli with kg and rupee presets'
      },
      {
        title: 'Numbered Customer Carts & One-Tap Order Placement',
        description:
          'Shoppers can open a fresh numbered cart (Cart #40 with Name and Mobile No.) or review active cart items with live quantity steppers, subtotal, and taxes, then tap Place Order so store staff immediately start collecting the order.',
        src: 'assets/kanaiya-dairy/screen-3.png',
        caption: 'Active order screen for Cart number 04 with item steppers, tax breakdown, Print Bill, and Place Order'
      },
      {
        title: 'Parallel Counter Carts for Rush-Hour Staff Packing',
        description:
          'Store employees and shoppers can switch between active numbered carts (Cart 01–04 showing customer names and item counts) so staff collect and pack each customer’s items accurately before they arrive at the billing desk.',
        src: 'assets/kanaiya-dairy/screen-4.png',
        caption: 'Available Carts screen listing Cart 01 to 04 with customer names and live item badges'
      },
      {
        title: 'Combined Packaged & Loose GST / FSSAI Tax Invoice',
        description:
          'At the counter, the customer simply pays while the app generates an itemized Print Bill carrying store GSTIN and FSSAI registration, cleanly combining packaged goods (e.g., ₹640) and loose sweets/dairy (e.g., ₹970) into a single ₹1,610 total.',
        src: 'assets/kanaiya-dairy/screen-11.png',
        caption: 'Combined Print Bill receipt showing packaged and loose sweets GSTIN/FSSAI tax invoices totaling ₹1610'
      },
      {
        title: 'Customer Bills Ledger & Easy Purchase Tracking',
        description:
          'Every completed checkout is logged in the Bills tab with bill numbers and rupee totals, giving customers and shop staff instant order and payment tracking without paper slips getting lost.',
        src: 'assets/kanaiya-dairy/screen-9.png',
        caption: 'Bills history screen showing completed customer bill numbers and rupee amounts'
      }
    ],
    impact: [
      { value: 'Zero Basket Needed', label: 'Customers scan, select loose units & send carts hands-free' },
      { value: 'Packaged + Loose', label: 'Barcode scan + weight (kg) & price (₹) presets in one cart' },
      { value: 'Counter Ready', label: 'Staff pack numbered carts (01–40) before customer reaches billing' },
      { value: 'GST & FSSAI Bills', label: 'Combined packaged & loose tax invoices + digital bill history' }
    ],
    techStack: ['Mobile App UI (16 Screens)', 'Barcode Scanner Flow', 'Weight & Price Unit Selector', 'Numbered Multi-Cart Queue', 'GST & FSSAI Tax Invoice', 'Bills Ledger'],
    statusBadge: 'In-Store Retail App Case Study (16 Screens)',
    links: [],
    gallery: [
      {
        src: 'assets/kanaiya-dairy/cover.png',
        caption: 'Kanaiya Dairy App Overview — In-store Barcode & Catalog Home (left), Numbered Cart #04 Checkout (center), and GST/FSSAI Print Bill (right).'
      },
      {
        src: 'assets/kanaiya-dairy/screen-1.png',
        caption: 'Brand Splash Screen — KDF Kanaiya Dairy Farm & Sweets (કનૈયા ડેરીફાર્મ & સ્વીટ્સ) welcoming walk-in bakery and dairy shoppers.'
      },
      {
        src: 'assets/kanaiya-dairy/screen-7.png',
        caption: 'Customer Onboarding — Introduces bag-free in-store shopping across dairy products, sweets, and farm-fresh bakery items.'
      },
      {
        src: 'assets/kanaiya-dairy/screen-2.png',
        caption: 'Home & Barcode Scanner — Tap-to-Scan barcode reader for packaged goods alongside Milk, Cheese, Paneer, Coco categories and Populars.'
      },
      {
        src: 'assets/kanaiya-dairy/screen-6.png',
        caption: 'Loose Item Weight & Price Modal — Select loose sweets or dairy (e.g., Kaju Katli) by weight presets (1–4 kg) or rupee budget (₹100–₹675).'
      },
      {
        src: 'assets/kanaiya-dairy/screen-8.png',
        caption: 'Create Numbered Cart — Assigns a cart number (e.g., Cart #40) with customer Name and Mobile No. to link the shopper to the packing counter.'
      },
      {
        src: 'assets/kanaiya-dairy/screen-4.png',
        caption: 'Available Carts Queue — Tracks parallel customer carts (Cart 01–04) with item counts so store staff know exactly whose items to pack next.'
      },
      {
        src: 'assets/kanaiya-dairy/screen-3.png',
        caption: 'Active Cart & Place Order — Adjust quantities, review Sub Total and Taxes, and tap Place Order to send the cart to counter staff.'
      },
      {
        src: 'assets/kanaiya-dairy/screen-10.png',
        caption: 'Order Successfully Placed — Instant confirmation letting the customer walk to the billing desk while staff finalize packing.'
      },
      {
        src: 'assets/kanaiya-dairy/screen-5.png',
        caption: 'Single Counter Print Bill — Store-branded GSTIN & FSSAI tax invoice itemizing Milk, Cheese, Sweets, Breads, and Paneer with tax totals.'
      },
      {
        src: 'assets/kanaiya-dairy/screen-11.png',
        caption: 'Combined Packaged & Loose Bill — Merges packaged SKU items (₹640) and loose sweets/dairy (₹970) into one ₹1,610 counter payment.'
      },
      {
        src: 'assets/kanaiya-dairy/screen-9.png',
        caption: 'Bills History & Tracking — Lists completed bills with Bill No. and amount so customers and staff can verify any past order.'
      }
    ]
  },
  {
    id: 'pocket-md',
    number: '11',
    title: 'Pocket MD Clinic — Medical Education Courses & Study Material App',
    client: 'Dr. Prarit Varshney, MD (Delhi) — Published on Google Play & Apple App Store',
    industry: 'Medical Education & Clinical EdTech',
    type: 'Medical Education Courses & Study Material App (iOS & Android)',
    category: 'E-Commerce & Mobile',
    businessContext:
      'Led by Dr. Prarit Varshney (MD) in Delhi, Pocket MD Clinic is a dedicated medical education and study material platform built for MBBS, MD, and MS learners. Students and residents use the app across classroom courses, hospital ward postings, and viva exam prep to access structured subject modules, daily Previous Year Questions (PYQs), clinical checklists, bookmarks, and color-tagged revision notes.',
    summary:
      'Medical education courses and structured study material app built for Dr. Prarit Varshney (MD, Delhi), live on Google Play and the Apple App Store with subject-to-topic courses, PYQ of the Day, expandable clinical cards, bookmarks, and color-labeled notes.',
    issueSummary:
      'Medical students and postgraduates juggling ward postings, viva exams, and NEET/university courses struggled to carry bulky textbooks or quickly locate concise history-taking checklists, clinical importance summaries, and their own categorized revision notes.',
    solutionSummary:
      'Built and shipped Pocket MD Clinic on both Google Play and the Apple App Store for Dr. Prarit Varshney (MD), organizing medical courses into Subject → Chapter → Topic hierarchies paired with daily PYQ highlights, expandable clinical cards, one-tap bookmarks, and labeled personal notes.',
    issuePoints: [
      'Medical education spans massive syllabi (Clinic Medicine, Medicine Theory, Pediatrics, General Surgery, Obstetrics, PSM, Toxicology, Anatomy), making rapid bedside or pre-viva revision hard with traditional textbooks.',
      'Learners needed an app tailored for medical courses where they can drill down from subject to chapter to sub-topic without losing context or flipping through hundreds of pages.',
      'Students had no single mobile workspace combining curated high-yield study material, daily PYQs, bookmarked theories, and personal color-tagged revision notes.'
    ],
    solutionPoints: [
      'Learning Hub & Daily PYQ Engine: Personalized home dashboard with global search across diseases, procedures & notes, featured "PYQ of the Day" cards, Continue Reading resume tracker, and Pocket Pulse clinical briefs.',
      '4-Level Course Hierarchy & Drawer: Clean Subject → Chapter → Topic → Sub-topic navigation (e.g., Clinic Medicine → History Taking → Demographic Details) plus a quick-jump syllabus drawer.',
      'Expandable Clinical Cards & Paged Reader: Structured bullet points, "Expand All" anatomical/clinical importance accordions, and Previous/Next paging (1/9) for distraction-free study.',
      'Bookmarks & Color-Labeled Study Notes: One-tap Bookmark Theories list and personal Notes editor with High Yield, Revision, Doubts, and General color tags, backed by Google, Apple, and OTP authentication.'
    ],
    mainFeatures: [
      {
        title: 'Home Learning Hub & PYQ of the Day',
        description:
          'Welcomes learners with global search across diseases, procedures, and notes, a featured PYQ of the Day card (e.g., Neurology: Status Epilepticus), Continue Reading progress cards, and Pocket Pulse high-yield clinical briefs.',
        src: 'assets/pocket-md/screen-1.png',
        caption: 'Home Learning Hub — Smart search bar, PYQ of the Day featured card, Continue Reading tracker, and Pocket Pulse.'
      },
      {
        title: 'Structured Medical Courses & Subjects Directory',
        description:
          'Organizes the curriculum into clear course modules with live topic counts—including Clinic Medicine (8 Topics), Medicine Theory (11 Topics), Pediatrics (4 Topics), General Surgery (7 Topics), Obstetrics (2 Topics), PSM (1 Topic), and Toxicology (2 Topics).',
        src: 'assets/pocket-md/screen-2.png',
        caption: 'Subjects Directory — Medical course disciplines with topic counts and instant subject search.'
      },
      {
        title: 'Chapter-by-Chapter Course & Viva Curriculum',
        description:
          'Inside each subject, horizontal subject-switcher pills and structured chapter lists guide students through History Taking, General Physical Examination, CNS/Respiratory/Abdomen/CVS Examinations, Table Viva: Medicine, and Drugs: Viva.',
        src: 'assets/pocket-md/screen-7.png',
        caption: 'Subject Chapters View — Quick subject pills and clinical/viva chapter breakdown for Clinic Medicine.'
      },
      {
        title: 'Expandable Clinical & Anatomy Study Cards',
        description:
          'Topic pages pair concise definitions with "Expand All" collapsible study cards (covering Key Anatomical Features and Clinical Importance) and Previous/Next topic paging (1 / 9) for fast exam revision.',
        src: 'assets/pocket-md/screen-10.png',
        caption: 'Anatomy Study Reader — Expandable clinical importance cards with Previous/Next topic navigation.'
      },
      {
        title: 'One-Tap Bookmark Theories for Exam Revision',
        description:
          'Students can bookmark any high-yield theory directly from the topic header and revisit all saved topics inside the Bookmark Theories tab with breadcrumb context.',
        src: 'assets/pocket-md/screen-9.png',
        caption: 'Bookmark Theories — Dedicated saved-topics library showing subject and chapter breadcrumbs.'
      },
      {
        title: 'Color-Tagged Personal Study Notes',
        description:
          'Built-in Notes workspace lets medical students capture ward pearls (e.g., Heart Sounds) and filter them by color-coded labels—All, High Yield, Revision, Doubts, and General.',
        src: 'assets/pocket-md/screen-5.png',
        caption: 'Personal Study Notes — Categorized notes with High Yield, Revision, and Doubts filter chips.'
      }
    ],
    impact: [
      { value: 'iOS + Android', label: 'Published live on Apple App Store & Google Play Store' },
      { value: '7+ Courses', label: 'Structured MBBS, MD & MS clinical and theory subjects' },
      { value: '30 UI Screens', label: 'Complete onboarding, OTP auth, course reader, bookmarks & notes' },
      { value: 'Delhi Clinical Lead', label: 'Designed around Dr. Prarit Varshney’s (MD) medical curriculum' }
    ],
    techStack: ['iOS & Android Mobile App', 'Google & Apple Sign-In', 'OTP Verification', 'Smart Course Search', 'Expandable Study Reader', 'Bookmarks & Color Notes'],
    links: [
      { label: 'Google Play Store', url: 'https://play.google.com/store/apps/details?id=com.pocketmd.app&hl=en_IN', primary: true },
      { label: 'Apple App Store', url: 'https://apps.apple.com/in/app/pocket-md-clinic/id6749205962', primary: false }
    ],
    gallery: [
      {
        src: 'assets/pocket-md/cover.png',
        caption: 'Pocket MD Clinic Showcase — Subjects Browser (left), Learning Home Dashboard (center), and Structured Clinical Notes Reader (right).'
      },
      {
        src: 'assets/pocket-md/screen-6.png',
        caption: 'Onboarding — Introduces centralized medical study resources, quick notes, and topic bookmarking for students.'
      },
      {
        src: 'assets/pocket-md/screen-1.png',
        caption: 'Home Learning Hub — Smart search bar, PYQ of the Day featured card, Continue Reading tracker, and Pocket Pulse.'
      },
      {
        src: 'assets/pocket-md/screen-2.png',
        caption: 'Subjects Directory — Organized medical disciplines with topic counts across Clinic Medicine, Medicine Theory, Pediatrics, Surgery, Obstetrics, PSM, and Toxicology.'
      },
      {
        src: 'assets/pocket-md/screen-7.png',
        caption: 'Subject Chapters List — Horizontal subject chips with structured clinical examination and Table Viva / Drugs Viva chapters.'
      },
      {
        src: 'assets/pocket-md/screen-8.png',
        caption: 'Course Navigation Drawer — Slide-out syllabus tree letting learners jump across chapters and sub-topics mid-study.'
      },
      {
        src: 'assets/pocket-md/screen-3.png',
        caption: 'Clinical Topic Reader — Clean bullet formatting with breadcrumb trail (Clinic Medicine > History Taking > Demographic Details) and Previous/Next paging.'
      },
      {
        src: 'assets/pocket-md/screen-10.png',
        caption: 'Expandable Clinical Importance Card — Collapsible Key Anatomical Features and Clinical Importance sections for deep exam prep.'
      },
      {
        src: 'assets/pocket-md/screen-9.png',
        caption: 'Bookmark Theories — One-tap saved theories list for rapid pre-exam and pre-viva recall.'
      },
      {
        src: 'assets/pocket-md/screen-11.png',
        caption: 'Add Note Editor — Create custom study notes with color-coded priority labels (General, High Yield, Revision, Doubts).'
      },
      {
        src: 'assets/pocket-md/screen-5.png',
        caption: 'Personal Study Notes — Categorized notes list with High Yield, Revision, and Doubts filter chips.'
      }
    ]
  },
  {
    id: 'evorra-estates',
    number: '12',
    title: 'Evorra Estates — Luxury Real Estate & Development Discovery Platform',
    client: 'Evorra Estates',
    industry: 'Luxury Real Estate & Property Development',
    type: 'Multi-Page Real Estate Storefront & Interactive Map Platform',
    category: 'Web Platforms',
    businessContext:
      'Evorra Estates develops and markets residential towers, Mediterranean villas, estate farmhouses, and luxury commercial spaces across major US cities. Prospective homebuyers and property investors use the platform to filter ongoing and upcoming developments, inspect floor/unit availability on an interactive map, compare 12+ luxury listings, and schedule private site consultations.',
    summary:
      'Multi-page luxury real estate platform showcasing residential towers, villas, and farmhouses with 4-criteria hero search, split-screen Google Maps project explorer, 12+ filterable property listings, and consultation booking.',
    issueSummary:
      'High-ticket property buyers and investors needed a transparent digital platform to filter across residential apartments, villas, farmhouses, and commercial spaces by city, budget, and configuration while verifying developer track record before booking site visits.',
    solutionSummary:
      'Built a full 6-page luxury real estate web app featuring a 4-filter hero search bar, an interactive Google Map + ongoing/upcoming development explorer, a 12-property grid/list catalog with wishlist & comparison actions, and trust-driven consultation funnels.',
    issuePoints: [
      'Luxury buyers and investors expect architectural clarity, verified project timelines, floor/unit counts, and instant location context before inquiring.',
      'Prospective clients needed to filter seamlessly across Residential Apartments, Luxury Villas, Farmhouses, and Commercial Spaces by city, price range, and configuration.',
      'Static brochure websites lacked interactive map exploration, ongoing vs. upcoming status filtering, and structured consultation capture.'
    ],
    solutionPoints: [
      'Hero Showcase & 4-Filter Search: Carousel hero ("Estate Homes & Farmhouses") paired with instant Project Type, City, Price Range, and Configuration filtering.',
      'Split-Screen Map & Developments Explorer: Filterable Ongoing and Upcoming projects (Azure Sky Towers, Palm Vista Villas, Green Valley Residences) synced with Google Maps, floor/unit/completion KPIs, amenities, and photo galleries.',
      '12+ Property Catalog with Grid/List & Wishlist: Searchable property cards with For Sale/For Rent and Featured badges, bed/bath/sqft specs, wishlist heart & compare toggles, and detail views.',
      'Developer Trust & Conversion Architecture: Highlights 27+ years experience, 520+ projects delivered, 12,500+ happy families, 60+ partner agencies ($2.5B+ sold), 6-pillar advantage grid, client testimonials, and live chat/consultation CTAs.'
    ],
    mainFeatures: [
      {
        title: 'Editorial Hero Carousel & 4-Criteria Property Search',
        description:
          'Opens with a full-bleed architectural carousel ("Estate Homes & Farmhouses") with Explore Properties and Schedule a Visit CTAs, anchored by a floating search bar filtering by Project Type, City, Price Range, and Configuration.',
        src: 'assets/evorra-estates/cover.png',
        caption: 'Homepage Hero & Multi-Filter Search — Luxury farmhouse showcase with instant Project Type, City, Price, and Configuration filters.'
      },
      {
        title: 'Split-Screen Interactive Map & Developments Explorer',
        description:
          'Lets buyers switch between All Projects, Ongoing, and Upcoming developments (6 curated projects) alongside a live Google Map, displaying Floors (45), Units (120), Completion (Q4 2025), Starting Price ($1.2M), amenity chips, and mini-galleries.',
        src: 'assets/evorra-estates/projects.png',
        caption: 'Developments & Projects Directory — Split-screen Google Map with Ongoing/Upcoming project cards, unit counts, and amenities.'
      },
      {
        title: '12+ Luxury Properties Catalog with Grid/List & Wishlist',
        description:
          'Provides keyword search, advanced filter drawer, Grid/List view switching, For Sale / For Rent and Featured status tags, wishlist and compare icons, and room/sqft specs across Manhattan, Miami, Beverly Hills, LA, Chicago, and Santa Monica.',
        src: 'assets/evorra-estates/properties.png',
        caption: 'Properties Catalog — Searchable 12-property grid with For Sale/For Rent badges, specs, wishlist actions, and Details links.'
      },
      {
        title: 'Developer Track Record, Partner Strip & Consultation Funnel',
        description:
          'Builds buyer confidence with verified milestones (27+ Years Experience, 520+ Projects Delivered, 12,500+ Happy Families), 60+ partner agencies ($2.5B+ sold), a 6-pillar Evorra Estates Advantage section, testimonials, and newsletter/chat capture.',
        src: 'assets/evorra-estates/home-full.png',
        caption: 'Full-Page Experience — End-to-end storytelling from hero search and partner trust strip to testimonials and consultation CTA.'
      }
    ],
    impact: [
      { value: '4-Filter Search', label: 'Project Type, City, Price Range & Configuration filtering' },
      { value: '6 Full Pages', label: 'Home, About, Projects, Properties, Blog & Contact' },
      { value: 'Map + 12 Listings', label: 'Interactive Google Map explorer + 12+ luxury property cards' },
      { value: 'Live on Vercel', label: 'Deployed production preview ready to test' }
    ],
    techStack: ['Next.js / React', 'Responsive UI', 'Interactive Google Maps', 'Multi-Criteria Filtering', 'Vercel Hosting'],
    links: [
      { label: 'Visit Vercel Preview', url: 'https://evorra-estates.vercel.app', primary: true }
    ],
    demoNote: 'Live public preview deployed on Vercel showcasing sample luxury developments and property listings.',
    gallery: [
      {
        src: 'assets/evorra-estates/cover.png',
        caption: 'Homepage Hero & Multi-Filter Search — Luxury farmhouse showcase with instant Project Type, City, Price, and Configuration filters.'
      },
      {
        src: 'assets/evorra-estates/projects.png',
        caption: 'Developments & Projects Directory — Curated ongoing and upcoming residential developments with live Google Map, unit availability, and pricing.'
      },
      {
        src: 'assets/evorra-estates/properties.png',
        caption: 'Properties Catalog — Searchable 12-property grid enabling buyers to compare luxury listings, save favorites, and open property details.'
      },
      {
        src: 'assets/evorra-estates/home-full.png',
        caption: 'Full-Page Experience — End-to-end storytelling from hero search and partner trust strip to testimonials and consultation CTA.'
      }
    ]
  },
  {
    id: 'dental-smileport',
    number: '13',
    title: 'Dental SmilePort — International Dental Tourism & Clinic Platform',
    client: 'Dental SmilePort — Dr. Millan Singhal & Engr. Vaibhav Goel (Gurugram, Near Delhi Airport)',
    industry: 'Healthcare & International Dental Tourism',
    type: 'Healthcare & Medical Tourism Web Application',
    category: 'Healthcare',
    businessContext:
      'Dental SmilePort is an international dental tourism clinic in Gurugram near Delhi Airport, co-founded by Dr. Millan Singhal and Engr. Vaibhav Goel. The clinic serves overseas patients traveling to India for implants, smile makeovers, veneers, and restorative dentistry while coordinating airport access, accommodation, and personalized care.',
    summary:
      'Trust-first dental tourism website built for international patients seeking dental implants, smile makeovers, veneers, and travel-coordinated care near Delhi Airport.',
    issueSummary:
      'International patients considering dental travel to India needed clear proof of sterilization standards, founder credentials, realistic before/after treatment results, proximity to Delhi Airport, and immediate WhatsApp access before booking.',
    solutionSummary:
      'Designed a calm, high-trust healthcare web experience featuring international travel positioning, a 6-card visual treatment catalog with before/after results, airport/accommodation logistics, founder profiles, and persistent WhatsApp + consultation CTAs.',
    issuePoints: [
      'Overseas patients hesitate to book cross-border dental procedures without transparent explanations of treatment steps and visual before/after proof.',
      'Traveling patients needed upfront clarity on clinic location (Gurugram near Delhi Airport), sterilization standards, and stay/travel assistance.',
      'Visitors comparing clinics internationally needed direct, zero-friction consultation and 1-tap WhatsApp communication.'
    ],
    solutionPoints: [
      'International Travel Hero: Passport and boarding pass imagery paired with multi-country hospitality cues, Schedule Consultation and Explore Treatments CTAs, and floating WhatsApp chat.',
      'About & Travel Support Block: Clearly communicates Gurugram proximity to Delhi Airport, strict sterilization protocols, 1,000+ international patients served, and end-to-end accommodation coordination.',
      '6-Card Visual Treatments Catalog: Side-by-side cards with clinical photography and Before/After comparisons for Dental Implants, Smile Makeover, Dental Veneers, Teeth Whitening, Crowns & Bridges, and Root Canal Treatment.',
      'Founders & Clinical Credibility: Dedicated Meet Our Founders showcase introducing Dr. Millan Singhal (500+ international patients treated) and Engr. Vaibhav Goel (guest-first retreat planning).'
    ],
    mainFeatures: [
      {
        title: 'International Patient Hero & Instant Consultation CTAs',
        description:
          'Greets overseas visitors with a calm clinical palette, passport & boarding pass visual cues, dual Schedule Consultation / Explore Treatments buttons, and an always-visible floating WhatsApp widget.',
        src: 'assets/dental-smileport/hero.png',
        caption: 'Hero Section — Welcoming international-patient positioning with boarding pass visual, primary consultation CTA, and floating WhatsApp chat.'
      },
      {
        title: 'Delhi Airport Proximity, Sterilization & Travel Support',
        description:
          'Addresses top international-patient concerns upfront: strategic Gurugram location near Delhi Airport, modern equipment with strict sterilization standards, 1,000+ international patients served, and full travel & accommodation support.',
        src: 'assets/dental-smileport/about.png',
        caption: 'About & Travel Support — Highlights Gurugram location near Delhi Airport, sterilization standards, and accommodation assistance.'
      },
      {
        title: '6-Treatment Visual Catalog & Before/After Comparisons',
        description:
          'Breaks down core procedures with clear clinical visuals and before/after smile comparisons across Dental Implants, Smile Makeover, Dental Veneers, Teeth Whitening, Crowns and Bridges, and Root Canal Treatment.',
        src: 'assets/dental-smileport/treatments.png',
        caption: 'Treatments Showcase — Clear clinical cards and before/after comparisons for 6 core restorative and cosmetic procedures.'
      },
      {
        title: 'Founders & Clinical Leadership Showcase',
        description:
          'Builds personal pre-travel trust by introducing Dr. Millan Singhal (Founder & General Dentist, treated 500+ international patients) and Engr. Vaibhav Goel (Founder, patient retreat coordination).',
        src: 'assets/dental-smileport/team.png',
        caption: 'Meet Our Founders — Introduces Dr. Millan Singhal and Engr. Vaibhav Goel to build pre-travel patient confidence.'
      }
    ],
    impact: [
      { value: '6 Core Treatments', label: 'Detailed procedure cards with Before/After clinical visuals' },
      { value: '1,000+ Patients', label: 'Social proof for international care & sterilization standards' },
      { value: '1-Tap WhatsApp', label: 'Persistent international patient inquiry channel across all sections' },
      { value: 'Airport-Ready UX', label: 'Upfront Gurugram / Delhi Airport & accommodation guidance' }
    ],
    techStack: ['Responsive Web Design', 'Healthcare & Medical Tourism UX', 'WhatsApp Integration', 'Before/After Treatment Showcase', 'Lead Capture'],
    statusBadge: 'Healthcare Web Case Study',
    links: [],
    gallery: [
      {
        src: 'assets/dental-smileport/hero.png',
        caption: 'Hero Section — Welcoming international-patient positioning with boarding pass visual, primary consultation CTA, and floating WhatsApp chat.'
      },
      {
        src: 'assets/dental-smileport/about.png',
        caption: 'About & Travel Support — Highlights Gurugram location near Delhi Airport, sterilization standards, and end-to-end accommodation assistance.'
      },
      {
        src: 'assets/dental-smileport/treatments.png',
        caption: 'Treatments Showcase — Clear clinical cards for Dental Implants, Smile Makeovers, Veneers, Teeth Whitening, Crowns, and Root Canals.'
      },
      {
        src: 'assets/dental-smileport/team.png',
        caption: 'Meet Our Founders — Introduces Dr. Millan Singhal and Engr. Vaibhav Goel to build pre-travel patient confidence.'
      }
    ]
  },
  {
    id: 'jewel-configurator',
    number: '14',
    title: '3D Jewellery Configurator & Job-Card Engine',
    client: 'Arnica Jewels (Mahesh, Surat)',
    type: '3D WebGL Configurator / CAD Job-Card System',
    category: '3D & Configurators',
    businessContext:
      'Arnica Jewels works with B2B jewelry dealers who regularly request custom ring and pendant combinations across different stones, setting heads, bands, and metals. Before placing an order, dealers and designers need to verify proportions and generate production job cards.',
    summary:
      'Interactive Three.js parametric ring & pendant configurator allowing dealers to customize designs in real time and export production job cards.',
    issueSummary:
      'B2B dealers could not visualize custom stone-head-shank-metal combinations before ordering, forcing expensive CAD modeling rounds for exploratory inquiries.',
    solutionSummary:
      'Engineered a local-first Vue 3 + Three.js parametric 3D engine supporting 5 shapes, 12 carats, 7+ head styles, 16 band recipes, automatic band-fit validation, and 4-view Optigo job cards.',
    issuePoints: [
      'Dealers frequently requested custom combinations (e.g., Oval Moissanite in Hidden Halo 18K Rose Gold + Cathedral Pavé Silver 925 band) without knowing how proportions would look.',
      'Generating manual CAD previews for unconfirmed dealer inquiries wasted designer bandwidth.',
      'Mismatch between large center stone heads and narrow bands caused physical manufacturing fit issues.'
    ],
    solutionPoints: [
      'Parametric 3D engine (Three.js + TresJS) assembling 16 generated band styles, 7+ head styles (Prong, Halo, Hidden Halo, Bezel, Tulip), 10 separate head/band metals, and IN/US/UK/ISO ring sizing.',
      'Conservative band-fit validation rule with 1-click auto-fix and real-time ray-traced stone refraction.',
      '4-view 1600px PNG studio capture (perspective, front, side, top) + Optigo-style variant codes.',
      'Automated Job Card export in PNG, PDF, Catalogue PDF, and Optigo-ordered Excel with full diamond sieve/pointer breakdown.'
    ],
    impact: [
      { value: '16 Bands × 7 Heads', label: 'Parametric ring combinations generated live' },
      { value: '10 Metals', label: 'Independent head & shank metal selection' },
      { value: '4-View 1600px', label: 'Instant studio PNG & PDF job card export' },
      { value: '100% Local-First', label: 'IndexedDB persistence for offline dealer demos' }
    ],
    techStack: ['Vue 3', 'Three.js', 'TresJS', 'Element Plus', 'Pinia', 'IndexedDB', 'WebGL'],
    statusBadge: 'Private B2B Client Engine (Phase 2 Complete)',
    links: [
      { label: 'Live Demo', url: 'https://chic-arithmetic-0a65f6.netlify.app', primary: true }
    ],
    demoNote: 'Runs fully in your browser with sample designs, dealers and requests. Nothing is sent to a server.',
    gallery: [
      {
        src: 'assets/jewel-configurator/cover.png',
        caption: 'Parametric 3D Solitaire Render & 18 Head Setting Styles — Real-time stone refraction, metal shaders, and prong/bezel/halo geometries.'
      },
      {
        src: 'assets/jewel-configurator/solitaire-render.png',
        caption: 'Studio Lighting Render — High-dispersion center stone with pavé side stones and softbox jewelry studio lighting.'
      },
      {
        src: 'assets/jewel-configurator/head-styles.png',
        caption: 'Multi-Head Geometry Matrix — 18 setting styles (3-prong, 8-prong, petal, trellis, cathedral, bezel, double-halo) auto-fitted to stone outline.'
      },
      {
        src: 'assets/jewel-configurator/cathedral-shanks.png',
        caption: 'Shank Assembly Verification — Cathedral, classic, and pavé band transitions validated for zero-gap manufacturing fit.'
      }
    ]
  }
];
