/* ==========================================================================
   Agarwal & Dhandhania — site content
   --------------------------------------------------------------------------
   EVERY repeated block on the site is rendered from this one file: the slider,
   the service tiles and their detail lists, the "Why" arc labels, the counters,
   the branch list, the budget publications and the
   gallery.

   To change site content you edit THIS file only — not the HTML. Counts such as
   "117 cities" and "20 states" are calculated, never typed.
   ========================================================================== */

window.ADCA = {

  /* ---- firm details -------------------------------------------------- */
  firm: {
    name: 'Agarwal & Dhandhania',
    tagline: 'Chartered Accountants',
    founded: 1960,
    // Head office address verified against the supplied profile and live
    // network/contact pages.
    address: '204-205, SNS Interio, 4th Floor, Bhatar Althan Road, ' +
             'Nr Gujarat Gas Pump, Surat-395002 (Gujarat).',
    phone: '0261-2269131',
    phoneHref: 'tel:02612269131',
    email: 'connect@adcaindia.com',
    hours: ''
  },

  /* ---- social accounts ------------------------------------------------
     The firm's real accounts. These are rendered into every .social-chips
     block, in the header and the footer of every page, so they are set here
     once rather than in twenty-six places across thirteen files.
     -------------------------------------------------------------------- */
  social: [
    { name: 'Facebook',  href: 'https://www.facebook.com/adcaindia/',
      path: 'M15 3h-3a4 4 0 0 0-4 4v3H6v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z' },
    { name: 'X',         href: 'https://x.com/adca_india',
      path: 'M3 3h4.6l4.3 6 5-6H21l-6.9 8.2L21.4 21h-4.6l-4.6-6.4L6.7 21H3.9l7.3-8.7z' },
    { name: 'LinkedIn',  href: 'https://in.linkedin.com/company/adcaindia',
      path: 'M5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3.3 9h3.4v12H3.3zM9.2 9h3.3v1.7c.6-1.1 1.9-2 3.6-2 2.6 0 4.1 1.7 4.1 4.8V21h-3.4v-6.9c0-1.6-.6-2.5-1.9-2.5-1.2 0-2 .8-2 2.5V21H9.2z' },
    { name: 'Instagram', href: 'https://www.instagram.com/agarwalndhandhania/',
      path: 'M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.3-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.3 2.2-.4 1.3-.1 1.7-.1 4.9-.1zm0 3.2a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 0 0 0-13.2zm0 10.9a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6zm6.9-11.2a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z' },
    { name: 'YouTube',   href: 'https://www.youtube.com/channel/UC-wV-nR3GnHGD6bFoumniRA',
      path: 'M22 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.7-1.8C18.3 5 12 5 12 5s-6.3 0-7.9.5A2.5 2.5 0 0 0 2.4 7.3C2 8.8 2 12 2 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.7 1.8C5.7 19 12 19 12 19s6.3 0 7.9-.5a2.5 2.5 0 0 0 1.7-1.8C22 15.2 22 12 22 12zM10 15.2V8.8L15.5 12z' },
    { name: 'Email',     href: 'mailto:connect@adcaindia.com',
      path: 'M3 5h18v14H3zm1.8 1.6L12 12l7.2-5.4z' }
  ],

  /* ---- hero slider --------------------------------------------------- */
  slides: [
    { img: 'assets/img/2.png',
      h: 'Rooted in Trust.<br><span>Driven by Excellence</span>',
      p: 'Delivering excellence in Audit, Assurance, Consultancy, Business Advisory and many more through decades of professional commitment.',
      cta: 'Who We Are', href: 'about.html#who' }
  ],

  /* ---- counters (home) ----------------------------------------------- */
  stats: [
    { n: 66,   suffix: '', label: 'Years of Experience' },
    { n: 500,  suffix: '+', label: 'Staff' },
    { n: 112,  suffix: '+', label: 'Camp Offices' }
  ],

  /* ---- people ---------------------------------------------------------
     Order is seniority, not alphabetical. photo is null where the firm has
     not supplied one yet; the card falls back to the person's initials so a
     missing picture never leaves a blank tile. */
  people: [
    { name: 'Sanjay Agarwal',     pre: 'CA',          role: 'Managing Partner',        photo: 'sanjay-agarwal',     tier: 'head',   linkedin: null },
    { name: 'Alok Dhandhania',    pre: 'CA',          role: 'Managing Partner',        photo: 'alok-dhandhania',    tier: 'head',   linkedin: null },
    { name: 'Harvi Dalal',        pre: 'ADV',         role: 'Chief Executive Officer', photo: 'harvi-dalal',        tier: 'leader', linkedin: null },
    { name: 'Tushar Vegad',       pre: 'CA',          role: 'Partner',                 photo: 'tushar-vegad',       tier: 'leader', linkedin: null },
    { name: 'Sanchika Agarwal',   pre: 'CA',          role: 'Partner',                 photo: 'sanchika-agarwal',   tier: 'leader', linkedin: null },
    { name: 'Parameshwaran Iyer', pre: 'CA',          role: 'Partner',                 photo: 'parameshwaran-iyer', tier: 'leader', linkedin: null },
    { name: 'Chirag Majmudar',    pre: 'CPA (Aust.)', role: 'Associate',               photo: 'chirag-majmudar',    tier: 'leader', linkedin: null },
    { name: 'Nidhi Darak',        pre: 'CA',          role: 'Assistant Associate',     photo: 'nidhi-darak',        tier: 'leader', linkedin: null }
  ],

  /* ---- journey --------------------------------------------------------
     Offices and people at each step, as recorded by the firm. The section
     is built from this list, so a new milestone is one line here. The last
     row is the firm as it stands and should agree with the counters above. */
  journey: [
    { year: 1960, offices: 1, staff: 3,   note: 'The firm begins in Western India, in audit and income-tax advisory work.' },
    { year: 1985, offices: 2, staff: 15 },
    { year: 2002, offices: 4, staff: 50 },
    { year: 2009, offices: 5, staff: 110 },
    { year: 2016, offices: 5, staff: 150 },
    { year: 2022, offices: 7, staff: 320 },
    { year: 2026, offices: 8, staff: 520, note: 'A PAN India practice across audit, tax, advisory and risk.' }
  ],

  /* ---- about (home + about page) ------------------------------------- */
  about: {
    heading: ['ABOUT', 'AGARWAL & DHANDHANIA'],
    paras: [
      'Established in 1960, Agarwal & Dhandhania (ADCA) is a multi-disciplinary Chartered Accountancy firm built on a foundation of professional excellence, integrity and enduring client relationships.',
      'What began as a practice focused on audit and taxation has evolved into a comprehensive professional services organisation, offering expertise across Assurance, Internal Audit, Risk Advisory, Management Consultancy, Corporate Advisory, Taxation, Valuation and Regulatory Compliance.',
      'With over six decades of professional experience, we have continually evolved alongside the changing business environment, regulatory landscape and emerging needs of our clients.'
    ]
  },

  /* ---- services ------------------------------------------------------ */
  /* icon = the firm's own PNG; iconWhite = the hover state sprite       */
  services: [
  {
    id: "audit",
    name: "Audit &amp; Assurance",
    icon: "service4.png",
    iconWhite: "service4-white.png",
    intro: "Independent assurance that strengthens governance, improves financial reporting reliability and supports regulatory compliance.",
    items: [
      "Statutory Audit",
      "Tax Audit",
      "Internal Audit",
      "Concurrent Audit",
      "Bank Branch Statutory Audit",
      "Central Statutory Audit",
      "Special and Investigative Audits",
      "Limited Review and Interim Financial Review",
      "Audit of Trusts, Societies and NGOs",
      "LLP Audit",
      "PSU and Government Audits",
      "Revenue and Expense Audits",
      "Fixed Asset Audit and Verification",
      "Inventory and Physical Verification",
      "Financial Statement Review",
      "Certification and Assurance Assignments",
      "Audit of Subsidiaries and Group Companies",
      "Audit under applicable regulatory and special legislations"
    ]
  },
  {
    id: "banking",
    name: "Banking &amp; Financial Services Audit",
    icon: "service5.png",
    iconWhite: "service5-white.png",
    intro: "Specialised audit and compliance support for banks, NBFCs and financial institutions, with a focus on credit monitoring, operational controls and regulatory requirements.",
    items: [
      "Stock and Receivables Audit",
      "Collection Compliance Audit",
      "Revenue Audit",
      "Credit Audit",
      "Loan Account Audit",
      "Concurrent Banking Audit",
      "Loan Portfolio Review",
      "End-Use Verification of Funds",
      "Recovery and Collection Process Review",
      "Credit Monitoring",
      "NPA and Asset Classification Review",
      "KYC and AML Compliance Review",
      "Agency and Outsourcing Compliance Audit",
      "Specialised Monitoring Assignments"
    ]
  },
  {
    id: "risk",
    name: "Risk Advisory &amp; Governance",
    icon: "service7.png",
    iconWhite: "service7-white.png",
    intro: "Practical risk and governance advice to help organisations strengthen controls, respond to change and build resilient operations.",
    items: [
      "Enterprise Risk Management (ERM)",
      "Internal Financial Controls (IFC)",
      "Internal Control System (ICS) Review",
      "Risk Assessment and Gap Analysis",
      "Fraud Risk Assessment",
      "Fraud Investigation",
      "Forensic Accounting",
      "Process and Control Evaluation",
      "Segregation of Duties (SoD) Assessment",
      "Delegation of Authority (DoA) Review",
      "Corporate Governance Advisory",
      "SOP Development and Review",
      "Regulatory Compliance Review"
    ]
  },
  {
    id: "business",
    name: "Business &amp; Management Consulting",
    icon: "service2.png",
    iconWhite: "service2-white.png",
    intro: "Clear analysis and practical support for better decisions, stronger performance and sustainable growth.",
    items: [
      "Business Advisory",
      "Management Consulting",
      "Process Re-engineering",
      "Financial Planning and Analysis (FP&A)",
      "Budgeting and Forecasting",
      "Working Capital Management",
      "Cost Optimisation",
      "Profitability Analysis",
      "Feasibility Studies",
      "Project Reports and Financial Modelling",
      "MIS Design and Review",
      "Performance Management",
      "Business Restructuring",
      "Virtual CFO Support"
    ]
  },
  {
    id: "accounting",
    name: "Accounting &amp; Financial Reporting",
    icon: "service3.png",
    iconWhite: "service3-white.png",
    intro: "Reliable accounting and reporting support that gives leadership a clearer view of financial performance and obligations.",
    items: [
      "Bookkeeping and Accounting Outsourcing",
      "Financial Statement Finalisation",
      "Preparation of Financial Statements",
      "Ind AS Advisory",
      "Financial Reporting Support",
      "Group Consolidation",
      "Financial Analysis",
      "Management Information Systems (MIS)",
      "Ledger Scrutiny and Reconciliation",
      "Accounting System Implementation",
      "Accounting System Review"
    ]
  },
  {
    id: "corporate",
    name: "Corporate &amp; Regulatory Services",
    icon: "service1.png",
    iconWhite: "service1-white.png",
    intro: "Company, LLP and regulatory support to help businesses meet obligations and maintain sound governance.",
    items: [
      "Company and LLP Incorporation",
      "ROC Compliance and Annual Filings",
      "Corporate Law Advisory",
      "Secretarial Compliance",
      "Statutory Registers and Records",
      "FEMA Compliance",
      "FDI Compliance",
      "Labour, PF, ESIC and MSME Compliance",
      "Due Diligence and Governance Support"
    ]
  },
  {
    id: "transaction",
    name: "Transaction Advisory &amp; Valuation",
    icon: "service6.png",
    iconWhite: "service6-white.png",
    intro: "Independent financial insight for transactions, valuations, restructuring and funding decisions.",
    items: [
      "Business and Share Valuation",
      "Financial Due Diligence",
      "Tax Due Diligence",
      "Mergers and Acquisitions Advisory",
      "Transaction Structuring",
      "Financial Restructuring",
      "Investment and Fundraising Support",
      "Acquisition and Divestment Support",
      "Project Finance Advisory",
      "Feasibility Studies and Transaction Certifications"
    ]
  },
  {
    id: "startup",
    name: "Startup &amp; Entrepreneurial Advisory",
    icon: "service8.png",
    iconWhite: "service8-white.png",
    intro: "From first structure to investor readiness, practical finance and compliance guidance for founders and growing businesses.",
    items: [
      "Startup Advisory",
      "Business and Entity Structuring",
      "Entity Selection and Formation",
      "Financial Planning and Business Plans",
      "Financial Projections",
      "Fundraising and Investor Readiness",
      "Startup Compliance",
      "ESOP Advisory and Financial Modelling"
    ]
  },
  {
    id: "staffing",
    name: "Manpower &amp; Staffing Solutions",
    icon: "service9.png",
    iconWhite: "service9-white.png",
    intro: "Flexible deployment of finance, audit, banking and operational personnel to support ongoing and project-based work.",
    items: [
      "Professional Staffing Solutions",
      "Contractual Manpower Deployment",
      "Finance and Accounts Personnel",
      "Audit and Compliance Professionals",
      "Banking Operations Personnel",
      "Field Collection and Recovery Teams",
      "Back-office and Operational Support",
      "Payroll and Employee Administration",
      "Recruitment and Talent Support",
      "Project Staffing and Workforce Coordination"
    ]
  }
],

  servicesIntro: 'Our professional commitments help organisations identify disruptions and choose corrective and precautionary actions. These practice areas bring together assurance, banking and financial services audit, risk and governance, consulting, accounting, corporate and regulatory support, transaction advisory, startup advisory and manpower solutions.',

  /* ---- why (arc labels, in visual order left→right) ------------------- */
  why: [
    { pos: 'l2', text: 'Well-qualified &amp;<br>Experienced Professionals', desc: 'Experienced professionals bring practical, considered advice.' },
    { pos: 'l1', text: 'Our Usp-country<br>Wide Network', desc: 'Connected offices support clients across India.' },
    { pos: 'top', text: 'Cost Competitive<br>Services', desc: 'Focused advice and efficient delivery keep value clear.' },
    { pos: 'r1', text: 'Reliable And<br>Timely Services', desc: 'Responsive teams keep important work moving on time.' },
    { pos: 'r2', text: 'Understanding Clients<br>Requirements', desc: 'Advice shaped around each client’s business and priorities.' },
    { pos: 'r3', text: 'Customer Friendly<br>Approach', desc: 'Approachable people and clear communication at every step.' }
  ],

  /* ---- team ---------------------------------------------------------- */
  team: {
    intro: 'Our people are our underpinning strength: a PAN India practice supported by professionals and support staff across accountancy, finance, law, technology and risk.',
    intro2: 'A dedicated learning and knowledge culture helps our people stay current and deliver clear, considered advice. We value professional integrity, collaboration and practical service to clients.',
    designations: [
      'Chartered Accountants (CA)', 'Cost &amp; Management Accountants (CMA)',
      'Company Secretaries (CS)', 'Certified Financial Analysts (CFA)',
      'Certified Information System Auditors (CISA)', 'Certified Internal Auditors (CIA)',
      'Certified Fraud Examiners (CFE)', 'Law Graduates (LLB)', 'Engineers',
      'Master in Business Administration (MBA)', 'Social Scientist'
    ]
  },

  /* ---- branches ------------------------------------------------------ */
  /* Addresses per the Contact Us / Our Network pages; phones per Our      */
  /* Network. NOTE: the live Our Branches page lists a DIFFERENT Mumbai    */
  /* address (Gorai/Borivali) — the Malad one below appears on two pages.  */
  branches: [
    { city: 'Delhi',     addr: '1333, Baidwara, Maliwada, Chandni Chowk, Delhi-110 006.', phone: '09825045937' },
    { city: 'Mumbai',    addr: '32, Sujata Niketan, Rani Sati Marg, Near Malad Railway Station, Malad East, Mumbai 400097', phone: '09879745937' },
    { city: 'Ahmedabad', addr: 'A-63, Rajshree Towers, Nr Prerna Tirth Derasar, Jodhpur Gam Road, Sattellite, Ahmedabad-380015.', phone: '09016471674' },
    { city: 'Jaipur',    addr: 'F 113 Kartarpur I.E, Road No 4, Jaipur-302006.', phone: '09664619711' },
    { city: 'Hyderabad', addr: 'B-4-548/1 2ND Left after, Gokul Theatre, Erragadda, Hyderabad-500016.', phone: '0141-4023510' },
    { city: 'Vapi',      addr: '208, Riddhi Siddhi Complex, Near Vapi Telephone Exchange, Vapi Char Rasta, Vapi-396191', phone: '09377661130' },
    { city: 'Chennai',   addr: 'K.N. Krishnamurthy, Door No:9, Plot No.153 A, 20th Avenue, Banunagar, Pudur, Ambattur, Chennai-600 053', phone: '' },
    { city: 'Kolkata',   addr: 'Shantiniketan Bldg, 9th Floor Room No.913, 8 Carnac Street, Kolkata 700017', phone: '' }
  ],


  /* ---- publications -------------------------------------------------- */
  publicationIntro: 'Our publications share timely updates on economic and legal developments affecting ' +
    'trade and industry. They include Union Budget analysis, banking updates, Knowledge Hub ' +
    'articles and other material on current economic affairs, prepared in a concise and practical format.',
  budgets: [
    { label: 'Budget 2025-2026',           slug: 'budget-2025-2026' , file: 'assets/pdf/budget-2025-2026.pdf' },
    { label: 'Budget 2024-2025',           slug: 'budget-2024-25' , file: 'assets/pdf/budget-2024-25.pdf' },
    { label: 'Budget 2024-2025 (Interim)', slug: 'budget-2024-25-interim' , file: 'assets/pdf/budget-2024-25-interim.pdf' },
    { label: 'Budget 2023-2024',           slug: 'budget-2023-24' , file: 'assets/pdf/budget-2023-24.pdf' },
    { label: 'Budget 2022-2023',           slug: 'budget-2022-2023' , file: 'assets/pdf/budget-2022-2023.pdf' },
    { label: 'Budget 2021-2022',           slug: 'budget-2021-22' , file: 'assets/pdf/budget-2021-22.pdf' },
    { label: 'Budget 2020-2021',           slug: 'budget-2020-2021' , file: 'assets/pdf/budget-2020-2021.pdf' },
    { label: 'Budget 2019-2020',           slug: 'budget-2019-20' , file: 'assets/pdf/budget-2019-20.pdf' },
    { label: 'Budget 2019-2020 (Interim)', slug: 'budget-2019-2020-interim' , file: 'assets/pdf/budget-2019-2020-interim.pdf' },
    { label: 'Budget 2018-2019',           slug: 'budget-2018-2019' , file: 'assets/pdf/budget-2018-2019.pdf' },
    { label: 'Budget 2017-2018',           slug: 'budget-2017-2018' , file: 'assets/pdf/budget-2017-2018.pdf' },
    { label: 'Budget 2016-2017',           slug: 'budget-2016-2017' , file: 'assets/pdf/budget-2016-2017.pdf' },
    { label: 'Budget 2015-2016',           slug: 'budget-2015-2016' , file: 'assets/pdf/budget-2015-2016.pdf' },
    { label: 'Budget 2014-2015(2)',        slug: 'budget-2014-20152' , file: 'assets/pdf/budget-2014-20152.pdf' },
    { label: 'Budget 2014-2015',           slug: 'budget-2014-2015' , file: 'assets/pdf/budget-2014-2015.pdf' },
    { label: 'Budget 2013-2014',           slug: 'budget-2013-2014' , file: 'assets/pdf/budget-2013-2014.pdf' },
    { label: 'Budget 2012-2013',           slug: 'budget-2012-2012' , file: 'assets/pdf/budget-2012-2012.pdf' },
    { label: 'Budget 2011-2012',           slug: 'budget-2011-2012' , file: 'budget-2011-2012.html' },
    { label: 'Budget 2010-2011',           slug: 'budget-2010-2011-2' , file: 'budget-2010-2011.html' },
    { label: 'Budget 2009-2010',           slug: 'budget-2009-2010', file: 'budget-2009-2010.html' },
  ],

  /* ---- values -------------------------------------------------------- */
  values: {
    quotes: [
      { q: 'A professional is someone who can do his best work when he doesn’t feel like it.', a: 'Alistair Cooke' },
      { q: 'Quality is not an act, it is a habit.', a: 'Aristotle' },
      { q: 'Leadership is not about the next election, it’s about the next generation.', a: 'Simon Sinek' },
      { q: 'Hold yourself responsible for a higher standard than anybody expects of you. Never excuse yourself.', a: 'Henry Ward Beecher' }
    ],
    paras: [
      'The firm operates as a constructive mechanism in the attainment of the objectives of its clients. We believe that this is the appropriate attitude to provide an integrated service to our Clients.',
      'We believe that our future depends on maintaining determination, experience and enthusiasm of our Chartered Accountants, and the integrity, effectiveness, sound judgement and discretion with which we conduct our client’s affairs. The firm aims to continually develop its skills to meet new demands in areas where it can add significant value to our client’s businesses at both a strategic and transactional level.'
    ],
    visionStatement: 'To help our clients create such high levels of economic value that ' +
      'together we set new standards of excellence in our respective industries.'
  },

  /* ---- careers ------------------------------------------------------- */
  careers: {
    intro: 'Our people are our underpinning strength. We look for candidates who combine ' +
      'technical ability with the professional integrity our practice is built on.',
    tracks: [
      { title: 'Article Section',
        body: 'Articleship under a firm practising since 1960 — exposure across statutory ' +
              'audit, tax audit, GST compliance and advisory work, with partner-level review.' },
      { title: 'Staff',
        body: 'Paid assistants and qualified professionals across audit, taxation, ' +
              'accounting support and forensic assignments at our Surat head office and branches.' },
      { title: 'Current Openings',
        body: 'Openings are filled on a rolling basis. Email your CV and we will contact ' +
              'you when a suitable position opens in your area of practice.' }
    ]
  },

  /* ---- gallery (24 real photographs from the firm's own gallery) ------ */
  gallery: (function () {
    var out = [], i;
    for (i = 1; i <= 24; i++) {
      out.push('assets/img/gallery-' + (i < 10 ? '0' + i : i) + '.jpg');
    }
    return out;
  })(),

  /* ---- navigation ---------------------------------------------------- */
  nav: [
    { key: 'home',     label: 'Home',            href: 'index.html' },
    { key: 'about',    label: 'About Us',        href: 'about.html', sub: [
        { label: 'Who We Are', href: 'about.html#who' },
        { label: 'Our Team',   href: 'team.html' },
        { label: 'Our Values', href: 'values.html' } ] },
    { key: 'services', label: 'Practice Areas', href: 'services.html' },
    { key: 'network',  label: 'Our Network',     href: 'network.html' },
    { key: 'pub',      label: 'Publication',     href: 'publication.html', sub: [
        { label: 'Newsletter', href: 'publication.html#newsletter' },
        { label: 'Budget', href: 'budget.html#budgets' } ] },
    { key: 'careers',  label: 'Careers',         href: 'careers.html' },
    { key: 'gallery',  label: 'Gallery & Events', href: 'gallery.html' },
    { key: 'contact',  label: 'Contact Us',      href: 'contact.html' }
  ]
};
