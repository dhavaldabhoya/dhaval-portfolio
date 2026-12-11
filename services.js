/* Service catalogue (from the "Software Development & Digital Design Services" brochure)
   plus, for each project, which services were delivered. Extra data only: projects.js is unchanged. */
window.PORTFOLIO_SERVICES = {
  groups: [
    {
      id: 'software',
      number: '01',
      title: 'Software & App Development',
      blurb: 'Mobile, web, enterprise and desktop solutions.',
      items: ['Android, iOS and cross-platform mobile apps', 'Custom websites and web applications', 'CMS platforms: WordPress, Shopify, WooCommerce', 'Desktop software for Windows and macOS']
    },
    {
      id: 'business',
      number: '02',
      title: 'Business & Commerce Systems',
      blurb: 'ERP, CRM, e-commerce, SaaS and accounting software.',
      items: ['ERP: inventory, orders, production, HR', 'CRM and sales pipelines', 'E-commerce stores and multi-vendor marketplaces', 'SaaS platforms, billing and accounting']
    },
    {
      id: 'uiux',
      number: '03',
      title: 'UI/UX Design',
      blurb: 'Research, wireframes, interfaces and prototypes.',
      items: ['Website and mobile app UI/UX', 'ERP, CRM, SaaS and admin dashboards', 'Wireframes, user flows and information architecture', 'Responsive layouts and interactive prototypes']
    },
    {
      id: 'brand',
      number: '04',
      title: 'Branding & Graphic Design',
      blurb: 'Logo, brand identity and marketing collateral.',
      items: ['Logo design, variations and lockups', 'Colour palette, typography and brand guidelines', 'Brand applications and stationery', 'Social, print and advertising creatives']
    }
  ],
  catalogue: [
    { number: '01', title: 'Mobile App Development', note: 'Examples: e-commerce, social, booking, delivery, business and utility apps.', services: [
      { n: '01', title: 'Native Android', text: 'Android apps built for performance and platform fit.', tech: 'Kotlin, Java, Jetpack Compose' },
      { n: '02', title: 'Native iOS', text: 'iPhone and iPad apps built with Apple tooling.', tech: 'Swift, SwiftUI' },
      { n: '03', title: 'Cross-Platform', text: 'One codebase for Android and iOS.', tech: 'Flutter, React Native, .NET MAUI' }
    ] },
    { number: '02', title: 'Web & E-commerce', services: [
      { n: '04', title: 'Custom Website & Web App', text: 'Business websites and custom web applications.' },
      { n: '05', title: 'CMS & Website Platform', text: 'Editable sites your team can manage.', tech: 'WordPress, Shopify, WooCommerce, Webflow, Wix' },
      { n: '06', title: 'E-commerce Website', text: 'Online stores with catalogue, cart and checkout.' }
    ] },
    { number: '03', title: 'Business Software', services: [
      { n: '07', title: 'ERP', text: 'Inventory, orders, production and operations in one system.' },
      { n: '08', title: 'CRM', text: 'Customer records, sales pipelines and follow-ups.' },
      { n: '09', title: 'SaaS', text: 'Subscription software products and multi-user platforms.' }
    ] },
    { number: '04', title: 'Financial & Desktop Software', services: [
      { n: '10', title: 'Accounting & Financial', text: 'Billing, ledgers, invoices and reports.' },
      { n: '11', title: 'Desktop', text: 'Installable desktop applications.' },
      { n: '12', title: 'macOS', text: 'Native applications for Mac.' },
      { n: '13', title: 'Windows', text: 'Applications for Windows.' }
    ] },
    { number: '05', title: 'UI/UX, Branding & Creative Design', services: [
      { n: '14', title: 'UI/UX Design', text: 'Research, wireframes, interfaces and prototypes.', tech: 'Figma, Adobe XD' },
      { n: '15', title: 'Logo Design', text: 'Custom logos, variations and lockups, with final exports.' },
      { n: '16', title: 'Brand Identity Design', text: 'Colour palette, typography, brand guidelines, visual identity assets and stationery.' },
      { n: '17', title: 'Graphic Design', text: 'Social media and banners, posters, flyers, brochures, catalogues, business cards and ad creatives.' }
    ] }
  ],
  process: [
    { title: 'Understand', text: 'Clarify the business goal, users, requirements and scope.' },
    { title: 'Plan & Design', text: 'Define the solution, user flows, architecture and interface direction.' },
    { title: 'Develop', text: 'Build the agreed features with suitable technologies.' },
    { title: 'Test & Refine', text: 'Review functionality, responsiveness, usability and integrations.' },
    { title: 'Deliver', text: 'Prepare the release and provide the agreed handover support.' }
  ]
};

(function () {
  const UIUX = (text) => ({ group: 'uiux', name: 'UI/UX Design', text });
  const BRAND_DELIVERED = (text) => ({ group: 'brand', name: 'Logo & Brand Identity', text });

  window.PORTFOLIO_PROJECT_SERVICES = {
    'kayroq': {
      delivered: [
        { group: 'business', name: 'ERP Software Development', text: 'Orders, stock ledger, advance packing, daily sales, alerts and next-week forecasting in one panel.' },
        { group: 'software', name: 'Custom Web Application', text: 'Mobile-friendly PHP / MySQL panel with browser-side shipping label sorting.' },
        UIUX('Dashboard, order pipeline, stock and analytics screens designed for owner and godown staff.'),
        BRAND_DELIVERED('Wordmark with leaf mark, colour palette, typography and concept board.')
      ],
      brand: {
        name: 'KAYROQ',
        intro: 'A clean, light wordmark with two leaves sprouting from the letter O, matching the brand\'s fresh skincare and haircare range.',
        concept: ['A clean, light, widely spaced wordmark: simple, honest and easy to read.', 'Two leaves sprouting from the letter O: growth, freshness and new beginnings.'],
        palette: [['Fresh Green', '#8DC63F', 'Right leaf, accent'], ['Forest Leaf', '#4E9A2B', 'Left leaf'], ['Jet Black', '#000000', 'Wordmark'], ['Graphite', '#374151', 'Headings, body'], ['Stone', '#6B7280', 'Captions'], ['Mist', '#F3F4F6', 'Background']],
        font: 'Montserrat (Regular for the logo name, Bold for headings)'
      }
    },
    'jk-wire-solution': {
      delivered: [
        { group: 'business', name: 'ERP Software Development', text: 'Inventory ledger, party-group pricing, production recipes and runner cash tracking.' },
        { group: 'business', name: 'Accounting & Billing', text: 'Keyboard-friendly billing with group prices, delivery cash and accounts reports.' },
        { group: 'software', name: 'Custom Web Application', text: 'Vue 3 and Firebase application with owner-only access rules.' },
        UIUX('Editable grids and keyboard-first billing screens for fast counter work.'),
        BRAND_DELIVERED('Wire-and-connector icon, wordmark, colour palette, typography and concept board.')
      ],
      brand: {
        name: 'JK Wire Solution',
        intro: 'An icon built from open arcs and a ring (a wire cross-section and the letter J) joined by two diagonal strokes (the letter K and a connector).',
        concept: ['The open arcs and ring: a wire cross-section and the curve of the letter "J".', 'Two diagonal strokes meeting at a point: the letter "K" and a connector joining.'],
        palette: [['Royal Blue', '#2563EB', 'Primary, JK'], ['Midnight Navy', '#0F172A', 'Name, upper arc'], ['Circuit Cyan', '#06B6D4', 'K stroke, separators'], ['Slate', '#475569', 'Tagline'], ['Light Blue', '#60A5FA', 'On dark'], ['Paper White', '#F8FAFC', 'Background']],
        font: 'Montserrat (ExtraBold for the name, SemiBold for the tagline)'
      }
    },
    'upplus': {
      delivered: [
        { group: 'software', name: 'Custom Website Development', text: 'Multi-clinic website with condition guides, clinician profiles and funding pages.' },
        { group: 'business', name: 'Booking Integration', text: 'Embedded 3-step online booking connected to the clinic\'s booking system.' },
        UIUX('Conversion-focused layouts, interactive "where does it hurt" guides and mobile-first booking flow.'),
        BRAND_DELIVERED('Spine-and-figure symbol, wordmark, tagline, colour palette and typography.')
      ],
      brand: {
        name: 'UpPlus Physiotherapy',
        intro: 'A stylised spine combined with a figure in motion, reaching upward. Calm teal and fresh green keep the clinic approachable.',
        concept: ['A stylised spine: the backbone of movement, posture and strength.', 'A figure in motion, reaching upward: recovery, energy and a better life.'],
        palette: [['Spine Teal', '#25AFAF', 'Symbol, primary'], ['Deep Teal', '#23A39F', 'Tagline, accents'], ['Leaf Green', '#9AC94F', 'Figure, highlights'], ['Forest Green', '#74A037', 'Figure shade'], ['Charcoal', '#5B5B5B', 'Name, body text'], ['Mist', '#F1F8F7', 'Backgrounds']],
        font: 'Montserrat (Regular for the name, Medium for the tagline, Bold for headings)'
      }
    },
    'valorframe': {
      delivered: [
        { group: 'software', name: 'Custom Web Application', text: 'Next.js and TypeScript website with a service catalogue and pricing pages.' },
        { group: 'business', name: 'Online Booking Platform', text: 'Shoot booking connected to an online scheduling system.' },
        UIUX('Photography-led layouts, service pages and a simple booking journey.'),
        BRAND_DELIVERED('V-shaped icon, wordmark, colour palette, typography and concept board.')
      ],
      brand: {
        name: 'Valorframe',
        intro: 'Two tall wedges form the letter V and read as the converging lines of a building, which suits a property photography business.',
        concept: ['The initial letter "V" of Valorframe.', 'The building / property, as the business is property photography.'],
        palette: [['Valor Navy', '#1B3A6B', 'Primary'], ['Frame Gold', '#C09A3A', 'Accent'], ['Graphite', '#606060', 'Secondary'], ['Black', '#000000', 'Mono'], ['White', '#FFFFFF', 'Reverse']],
        font: 'Montserrat Bold (wordmark), Montserrat Regular (tagline and body)'
      }
    },
    'fillbin': {
      delivered: [
        { group: 'software', name: 'Mobile App Development', text: 'Customer app and seller app for Android and iOS, published on Google Play and the App Store.' },
        { group: 'business', name: 'E-commerce & Marketplace', text: 'Multi-vendor catalogue, carts, seller wallet, payouts and a master admin panel.' },
        { group: 'software', name: 'Web Storefront', text: 'Responsive web storefront connected to the same marketplace.' },
        UIUX('Four connected interfaces: customer app, seller app, web storefront and admin panel.'),
        BRAND_DELIVERED('Shopping-bag B mark, two-tone wordmark, colour palette, typography and app icon.')
      ],
      brand: {
        name: 'FillBin',
        intro: 'A shopping bag drawn as the letter B, so the store and the brand are one mark. The wordmark splits into blue FILL and orange IN.',
        concept: ['A shopping bag drawn as the letter B: the store and the brand in one mark.', 'A bold two-tone wordmark: FILL in blue, IN in orange.'],
        palette: [['Royal Blue', '#1050A8', 'Primary, FILL'], ['Sky Blue', '#6DA3E7', 'Bag highlight'], ['Orange', '#F58300', 'IN, call to action'], ['Peach', '#FAB769', 'Bag highlight'], ['Midnight', '#0A1F44', 'Headings, dark UI'], ['Cloud', '#F4F7FC', 'Backgrounds']],
        font: 'Poppins (ExtraBold for the logo name, SemiBold for headings, Medium for text)'
      }
    },
    'divija-jewels': {
      delivered: [
        { group: 'business', name: 'E-commerce Website Development', text: 'Custom storefront with collection filters, price breakup and trust cues.' },
        { group: 'software', name: 'CMS & Website Platform', text: 'Shopify theme built with custom Liquid sections.' },
        UIUX('Mega-menu, product pages, "Shop the Film" sections and a luxury visual language.'),
        BRAND_DELIVERED('Crown-of-lines icon with gradient, wordmark lockup, colour palette, typography and a six-step concept board.')
      ],
      brand: {
        name: 'Divija Jewels',
        intro: 'A crown drawn with thin straight lines that cross at one point, finished with a gradient from deep blue to cyan.',
        concept: ['The crown is built in steps: frame, wings, peak, crossing diagonals, wing links.', 'A gradient from deep blue at the top to bright cyan at the base adds light.'],
        palette: [['Divija Blue', '#004394', 'Primary'], ['Sky Cyan', '#009EE0', 'Gradient end'], ['Ink', '#1B1918', 'Registered mark'], ['Mist', '#EAF3FB', 'Light tint'], ['White', '#FFFFFF', 'Reverse']],
        font: 'Montserrat (ExtraBold for headings, Regular for body)'
      }
    },
    'jewel-order-system': {
      delivered: [
        { group: 'business', name: 'ERP Software Development', text: 'Order management, production stages and job cards for a jewellery manufacturer.' },
        { group: 'software', name: 'Custom Web Application', text: 'Private operations panel plus a public buyer catalogue with PDF catalogue generation.' },
        UIUX('Dense order tables, job-card sheets and a clean public catalogue.')
      ]
    },
    'diamond-inventory': {
      delivered: [
        { group: 'business', name: 'ERP Software Development', text: 'Ledger-driven stock sheets, factory issues and traceability for loose diamonds.' },
        { group: 'software', name: 'Custom Web Application', text: 'Vue 3 and Firestore panel with printable vouchers and Excel export.' },
        UIUX('Stock sheet, entry and voucher screens designed for daily data entry.')
      ]
    },
    'zenspine': {
      delivered: [
        { group: 'business', name: 'SaaS Platform Development', text: 'Multi-clinic patient records, consultation notes and scheduling.' },
        { group: 'business', name: 'Accounting & Billing', text: 'OPD billing, fee tracking, finance views and Excel export.' },
        UIUX('Patient directory, appointment calendar and consultation screens.')
      ]
    },
    'kanaiya-dairy': {
      delivered: [
        { group: 'software', name: 'Mobile App Development', text: 'In-store scan, loose-unit ordering and numbered multi-cart queue.' },
        { group: 'business', name: 'Billing & Tax Invoices', text: 'GST and FSSAI tax invoice with a bills ledger.' },
        UIUX('Sixteen mobile screens for barcode scan, weight and price selection and checkout.'),
        BRAND_DELIVERED('Churning-pot emblem, Gujarati wordmark, colour palette, typography and logo variations.')
      ],
      brand: {
        name: 'Kanaiya Dairy Farm & Sweets',
        intro: 'A traditional churning pot on a golden oval ringed with pearls, paired with a bold Gujarati wordmark in red and blue.',
        concept: ['A traditional churning pot on a golden oval, ringed with pearls.', 'A bold Gujarati wordmark: Kanaiya in red, Dairy Farm and Sweets in blue.'],
        palette: [['Kanaiya Red', '#ED1E25', 'Wordmark'], ['Dairy Blue', '#0276BF', 'Wordmark'], ['Heritage Gold', '#D09030', 'Emblem'], ['Cocoa Brown', '#380000', 'Emblem'], ['Cream', '#FDF4F2', 'Badge']],
        font: 'Montserrat Bold (headings and body), Noto Sans Gujarati ExtraBold (wordmark text)'
      }
    },
    'pocket-md': {
      delivered: [
        { group: 'software', name: 'Mobile App Development', text: 'iOS and Android app with course search, study reader, bookmarks and colour notes.' },
        { group: 'software', name: 'Sign-in & Verification', text: 'Google and Apple sign-in with OTP verification.' },
        UIUX('Course library, expandable study reader and notes screens.')
      ]
    },
    'evorra-estates': {
      delivered: [
        { group: 'software', name: 'Custom Website Development', text: 'Next.js multi-page real estate storefront with interactive map.' },
        UIUX('Property listing, project pages and multi-criteria filter layouts.')
      ]
    },
    'dental-smileport': {
      delivered: [
        { group: 'software', name: 'Custom Website Development', text: 'Medical tourism website with treatment pages, before/after showcase and lead capture.' },
        UIUX('Trust-first healthcare layouts with WhatsApp contact and treatment navigation.')
      ]
    },
    'jewel-configurator': {
      delivered: [
        { group: 'software', name: 'Custom Web Application', text: '3D WebGL jewellery configurator that works offline in the browser.' },
        { group: 'business', name: 'Job-Card Engine', text: 'Configured designs turn into manufacturing job cards.' },
        UIUX('Interactive 3D viewport with shank, head and stone style controls.')
      ]
    }
  };
})();
