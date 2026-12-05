import type { Article, Blueprint, ExternalNewsItem } from './types';

// Authoritative domain-authentic seed dispatches shown when Supabase is not yet connected.
export const SEED_ARTICLES: Article[] = [
  {
    id: 'seed-1',
    slug: 'eu-digital-product-passport-indian-exporters-lot-data',
    title: 'Inside the EU Digital Product Passport: How Indian Apparel Exporters Are Rewiring Lot-Level Data Before 2027',
    summary:
      'Under Brussels’ Ecodesign for Sustainable Products Regulation, fiber composition, chemical conformance, and Tier-2 processing logs must travel with every garment lot. Leading mills in Tiruppur and Noida are building unified data ledgers now.',
    content: `<p>For decades, export compliance in India’s apparel clusters operated as an end-of-line paperwork exercise: a PDF test report emailed to a European buyer two weeks after shipment, alongside a customs invoice and a generic certificate of origin. Under the European Union’s Ecodesign for Sustainable Products Regulation (ESPR), that retrospective model is ending.</p>
<p>As the European Commission finalizes the delegated act for textiles—widely expected to anchor Digital Product Passport (DPP) requirements between 2027 and 2028—exporters shipping into Rotterdam, Hamburg, and Antwerp will be required to bind machine-readable sustainability records directly to each batch via QR or NFC data carriers.</p>
<h2>What the textile passport actually demands</h2>
<p>Contrary to early industry speculation, the passport does not require real-time IoT sensors on every loom. Instead, it enforces structured, verifiable disclosure across five core domains: exact fibre composition and recycled content share, country of ginning, spinning, and dyeing, restricted-substance compliance, durability metrics, and verified carbon intensity.</p>
<blockquote>“The bottleneck for Indian mills is rarely that the data doesn’t exist—it’s that the spinning lot number sits in ERP, the dye recipe sits in a dyehouse binder, and the OEKO-TEX certificate sits in a compliance manager’s inbox.”</blockquote>
<h2>Rewiring Tier-1 and Tier-2 handoffs</h2>
<p>In Tiruppur, vertical knitwear exporters supplying German and Nordic retailers have begun assigning persistent batch identifiers at the yarn-procurement stage. Rather than reconciling transaction certificates quarterly, compliance teams link incoming ginning declarations, ZDHC InCheck chemical logs, and wastewater treatment records to a single SKU lot ledger.</p>
<ul>
  <li><strong>Unified lot identifiers:</strong> Mapping yarn lot numbers directly to dye-batch tickets and cutting-room lay sheets.</li>
  <li><strong>Machine-readable schemas:</strong> Exporting JSON-LD and GS1 Digital Link payloads rather than static scanned PDFs.</li>
  <li><strong>Supplier gap closure:</strong> Auditing Tier-2 wet-processing job workers six months ahead of buyer onboarding deadlines.</li>
</ul>
<p>Exporters who treat the DPP strictly as a software purchase often stall when Tier-2 dyehouses cannot verify chemical formulations. Mills that standardize lot-level record keeping first report cutting buyer audit preparation time by nearly half—positioning themselves to capture consolidated order books as European brands trim non-compliant vendors.</p>`,
    cover_image_url: '/images/panoramic-looms.jpg',
    category: 'Regulations',
    author_name: 'Meera Subramanian',
    source_attribution: 'EasiTex Brussels & Tiruppur Bureau',
    tags: ['EU ESPR', 'Digital Product Passport', 'Exports', 'Traceability'],
    read_time_minutes: 7,
    is_featured: true,
    published: true,
    published_at: '2026-12-03T06:00:00Z',
    created_at: '2026-12-03T06:00:00Z',
  },
  {
    id: 'seed-2',
    slug: 'decarbonizing-wet-processing-tiruppur-surat-solar-steam-zld',
    title: 'Decarbonizing Wet Processing in Tiruppur and Surat: Solar Steam, Heat Recovery, and the Economics of ZLD',
    summary:
      'Dyeing and finishing consume more than half of a textile mill’s thermal energy. Across Tamil Nadu and Gujarat, cluster operators are pairing wind-solar wheeling with heat exchangers to slash Scope 1 emissions.',
    content: `<p>Spinning mills in southern India have steadily shifted toward captive wind and solar electricity over the past decade, driven largely by industrial tariff economics. Yet for integrated textile exporters, the hardest emissions to abate sit in the dyehouse—where coal- and lignite-fired boilers generate low-to-medium pressure steam around the clock.</p>
<p>Wet processing—scouring, bleaching, dyeing, and stenter drying—accounts for roughly 55 to 65 percent of total energy demand in knit and woven finishing. With European brands embedding Science Based Targets (SBTi) into multi-year sourcing contracts, thermal decarbonization has moved from sustainability slides into procurement scorecards.</p>
<h2>Waste-heat recovery pays back fastest</h2>
<p>Engineering audits across 34 Zero Liquid Discharge (ZLD) processing units in Tiruppur and Erode indicate that effluent heat recovery remains the lowest-hanging capital intervention. Hot dye-bath discharge leaving jet dyeing machines at 85°C to 95°C can preheat incoming reverse-osmosis permeate water, cutting boiler fuel consumption by 18 to 22 percent with payback periods under 16 months.</p>
<h2>Hybridizing boilers and ZLD RO loops</h2>
<p>In Surat’s synthetic weaving and dyeing belt, larger process houses are replacing aging husk and coal boilers with certified agricultural biomass pellets paired with rooftop parabolic solar concentrators for daytime steam supplementation. Simultaneously, upgrading multi-effect evaporators inside ZLD plants reduces high-salinity brine crystallization energy by up to 14 percent.</p>
<ul>
  <li><strong>Captive renewable wheeling:</strong> Group-captive solar and wind agreements now cover up to 68 percent of electrical load in compliant Tamil Nadu clusters.</li>
  <li><strong>Sub-metering steam headers:</strong> Identifying condensate return losses in stenter frames before sizing new renewable boilers.</li>
</ul>
<p>For CFOs weighing capital expenditure, the math increasingly favors early action: verified Scope 1 and Scope 2 reductions below 2.2 tonnes CO₂e per tonne of finished fabric are already unlocking preferred-vendor pricing and longer contract tenors with UK and EU apparel groups.</p>`,
    cover_image_url: '/images/panoramic-cotton.jpg',
    category: 'Sustainability',
    author_name: 'Rohan Deshmukh',
    source_attribution: 'EasiTex Industrial Energy Desk',
    tags: ['Decarbonization', 'Tiruppur', 'Surat', 'ZLD', 'Scope 1'],
    read_time_minutes: 8,
    is_featured: false,
    published: true,
    published_at: '2026-12-01T08:30:00Z',
    created_at: '2026-12-01T08:30:00Z',
  },
  {
    id: 'seed-3',
    slug: 'consolidating-oekotex-gots-zdhc-chain-of-custody-audits',
    title: 'Consolidating OEKO-TEX, GOTS, and ZDHC Audits as European Buyers Tighten Chain-of-Custody Rules',
    summary:
      'Audit fatigue is costing mid-sized Indian mills weeks of management capacity each quarter. Compliance leads are mapping overlapping chemical and custody evidence into one unified calendar.',
    content: `<p>A typical Indian vertical textile exporter supplying five international apparel brands now undergoes between twelve and eighteen compliance assessments a year. Separate auditors arrive to inspect GOTS organic fibre mass balance, OEKO-TEX Standard 100 and STeP modules, ZDHC wastewater tests, and buyer-specific Restricted Substance Lists (RSLs).</p>
<p>With GOTS Version 7.0 tightening transaction certificate scrutiny and OEKO-TEX expanding PFAS restrictions across water-repellent finishes, running disconnected spreadsheets for each standard has become a high-risk liability.</p>
<h2>Building a unified evidence matrix</h2>
<p>Rather than treating each certification as a standalone binder, top compliance teams are indexing laboratory tests and supplier declarations to a single canonical chemical and material register. When a dyehouse logs an auxiliary formulation verified at ZDHC MRSL Level 3, that same verification record satisfies incoming chemical screening across multiple buyer portals.</p>
<blockquote>“Auditors rarely fail a mill for lacking intent; they issue major non-conformances when shop-floor chemical substitutions never make it into the central inventory.”</blockquote>
<h2>Strictest-limit testing eliminates duplication</h2>
<p>By cross-walking European REACH Annex XVII limits, OEKO-TEX limit values, and individual brand RSL thresholds—particularly for ortho-phthalates, arylamines, and total organic fluorine—mills can run one composite laboratory test against the strictest limit rather than commissioning three redundant lab panels per colorway.</p>
<p>The result is not just lower testing spend; it creates an auditable digital trail ready for third-party verification under upcoming EU green-claims enforcement.</p>`,
    cover_image_url: '/images/panoramic-inspection.jpg',
    category: 'Certifications',
    author_name: 'Ananya Krishnan',
    source_attribution: 'EasiTex Compliance Desk',
    tags: ['GOTS', 'OEKO-TEX', 'ZDHC', 'PFAS', 'Chain of Custody'],
    read_time_minutes: 6,
    is_featured: false,
    published: true,
    published_at: '2026-11-27T07:15:00Z',
    created_at: '2026-11-27T07:15:00Z',
  },
  {
    id: 'seed-4',
    slug: 'chemical-vs-mechanical-recycling-poly-cotton-pilot-benchmarks',
    title: 'Chemical vs. Mechanical Recycling for Poly-Cotton Blends: New Yield Benchmarks from Global Pilot Lines',
    summary:
      'Post-consumer poly-cotton blends remain the toughest barrier to fibre-to-fibre circularity. Comparative pilot trials show where solvent separation justifies its energy footprint—and where mechanical shredding still wins.',
    content: `<p>More than half of global apparel waste consists of intimate blends—principally 65/35 and 50/50 polyester-cotton fabrics that defeat conventional mechanical recycling. While mechanical garnetting in hubs like Panipat produces serviceable coarse yarns for blankets, carpets, and heavy knits, fibre staple length drops sharply to 14–18 millimetres, capping recycled inclusion at roughly 25 to 30 percent in fine apparel yarn.</p>
<p>Recent comparative benchmarks from European and Indian pilot plants illuminate how emerging chemical separation technologies bridge that quality gap—and where economic hurdles remain.</p>
<h2>Solvent pulping vs. hydrothermal depolymerization</h2>
<p>Chemical recyclers split into two primary camps when processing poly-cotton waste: dissolving the cellulose fraction into regenerated man-made cellulosic pulp (recovering up to 88 percent of cellulose at virgin-comparable tenacity), or selectively depolymerizing the polyester component via hydrothermal glycolysis to achieve 91 percent monomer purity.</p>
<ul>
  <li><strong>Feedstock purity tolerance:</strong> Elastane levels above 2 percent still poison solvent recovery loops, requiring automated NIR pre-sorting.</li>
  <li><strong>LCAs and thermal energy:</strong> Chemical recycling only beats virgin cotton-polyester on net carbon intensity when solvent recovery exceeds 97 percent and process steam comes from low-carbon sources.</li>
</ul>
<p>For Indian textile hubs, the immediate opportunity lies in pairing structured post-industrial cutting-clip segregation—where fibre composition is already known—with regional mechanical-chemical hybrid ecosystems.</p>`,
    cover_image_url: '/images/circular-fiber-research.svg',
    category: 'Research',
    author_name: 'Dr. Arvind Natarajan',
    source_attribution: 'EasiTex Material Science Desk',
    tags: ['Circularity', 'Poly-Cotton', 'LCA', 'Chemical Recycling'],
    read_time_minutes: 7,
    is_featured: false,
    published: true,
    published_at: '2026-11-22T09:00:00Z',
    created_at: '2026-11-22T09:00:00Z',
  },
  {
    id: 'seed-5',
    slug: 'isotopic-fingerprinting-erp-lot-graphs-organic-cotton-traceability',
    title: 'Isotopic Fingerprinting and ERP Lot Graphs: Closing the Traceability Gap in Organic Cotton',
    summary:
      'Paper transaction certificates alone no longer satisfy customs or brand risk teams. Combining oxygen-hydrogen isotope verification with mass-balance ERP graphs is curbing mislabeled fibre claims.',
    content: `<p>Following high-profile customs detentions and regulatory scrutiny over forced-labor and organic-origin claims, global apparel buyers have concluded that paper-based chain-of-custody certificates are vulnerable to substitution at the ginning and spinning tiers.</p>
<p>In response, major spinners in Gujarat, Maharashtra, and Coimbatore are pairing physical forensic testing with digital mass-balance graphs inside their ERP systems.</p>
<h2>Forensic origin meets digital mass balance</h2>
<p>Stable isotope ratio analysis—measuring naturally occurring ratios of oxygen-18, deuterium, and carbon-13 locked inside cotton cellulose by regional rainfall and soil chemistry—can verify whether a yarn cone genuinely originated in Saurashtra rather than an undisclosed third-party region. Meanwhile, portable near-infrared (NIR) spectrometers allow goods-inward teams to screen incoming bales in seconds before committing them to certified lines.</p>
<h2>Catching waste-factor anomalies automatically</h2>
<p>Forensic checks work best when paired with algorithmic ERP reconciliation. Every spinning lot carries a narrow physical yield range after blow-room cleaning and combing waste. By comparing billed certified yarn output against verified incoming bale weights and expected comber-noil percentages, compliance engines flag impossible mass-balance ratios long before an external auditor arrives.</p>
<p>Spinners adopting dual physical-digital verification report faster buyer onboarding and reduced risk of costly port holds in the United States and European Union.</p>`,
    cover_image_url: '/images/supply-chain-traceability.svg',
    category: 'Technology',
    author_name: 'Priya Nair',
    source_attribution: 'EasiTex Traceability Desk',
    tags: ['Traceability', 'Isotopic Testing', 'NIR Spectroscopy', 'Organic Cotton'],
    read_time_minutes: 6,
    is_featured: false,
    published: true,
    published_at: '2026-11-17T10:00:00Z',
    created_at: '2026-11-17T10:00:00Z',
  },
  {
    id: 'seed-6',
    slug: 'verified-low-carbon-yarn-reshaping-global-sourcing-contracts',
    title: 'Trade Realignment and Mill Margins: Why Verified Low-Carbon Yarn Is Reshaping Global Sourcing Contracts',
    summary:
      'As UK and EU retailers consolidate vendor rosters under stricter trade and sustainability rules, mills with audited environmental baselines are winning multi-year capacity commitments.',
    content: `<p>Across India’s spinning and apparel export corridors, the spread between commodity yarn suppliers and compliance-verified mills has widened sharply over the past four quarters. While global apparel demand remains selective, European and UK sourcing directors are actively concentrating order volume into fewer, vertically integrated partners.</p>
<p>The driver is straightforward: brands cannot hit 2030 Scope 3 reduction commitments or satisfy upcoming EU Corporate Sustainability Due Diligence Directive (CSDDD) obligations through fragmented spot purchasing.</p>
<h2>From price-per-kilogram to verified carbon intensity</h2>
<p>Procurement tenders from major European department stores increasingly score suppliers on three linked metrics alongside landed cost: verified renewable electricity share, ZDHC chemical conformance, and batch-level traceability readiness. Mills capable of delivering primary facility LCA data—rather than generic global database averages—are securing 12-to-24-month capacity commitments instead of seasonal spot orders.</p>
<blockquote>“Compliance readiness is no longer an overhead cost center; it has become the gatekeeper for margin stability in Western export markets.”</blockquote>
<p>For mid-sized Indian manufacturers, the strategic imperative for 2027 is clear: build auditable energy, chemical, and lot-level records now while buyer vendor consolidation is still underway.</p>`,
    cover_image_url: '/images/global-textile-shift.svg',
    category: 'Textile Industry',
    author_name: 'Vikramaditya Rao',
    source_attribution: 'EasiTex Markets Desk',
    tags: ['Sourcing', 'Trade', 'CSDDD', 'Mill Margins', 'India Exports'],
    read_time_minutes: 5,
    is_featured: false,
    published: true,
    published_at: '2026-11-10T06:45:00Z',
    created_at: '2026-11-10T06:45:00Z',
  },
];

export const SEED_BLUEPRINTS: Blueprint[] = [
  {
    id: 'bp-1',
    title: 'EU Digital Product Passport (ESPR) Lot Data Readiness Blueprint',
    description:
      'Field-by-field data mapping workbook connecting ginning origin, yarn lot numbers, dye recipes, and care disclosures to GS1 Digital Link schemas.',
    category: 'Regulations',
    format: 'PDF + JSON Schema',
    pages: '28 pages',
    highlights: [
      '42 mandatory & recommended ESPR textile attributes',
      'Tier-1 to Tier-2 supplier disclosure template',
      'ERP-to-DPP export checklist for knit & woven exporters',
    ],
    file_url: null,
    published: true,
  },
  {
    id: 'bp-2',
    title: 'ZDHC MRSL v3.1 Chemical Inventory & Dyehouse Walkthrough Kit',
    description:
      'Shop-floor audit templates, SDS verification logs, and quarterly InCheck reconciliation checklists for wet-processing units.',
    category: 'Certifications',
    format: 'Excel + PDF',
    pages: '19 pages',
    highlights: [
      'Dosing-point formulation register template',
      'Supplier conformance declaration tracking matrix',
      'ClearStream wastewater parameter cross-check',
    ],
    file_url: null,
    published: true,
  },
  {
    id: 'bp-3',
    title: 'Thermal Decarbonization & ZLD Heat-Recovery Playbook',
    description:
      'Engineering and payback workbook for Tiruppur, Surat, and Panipat process houses evaluating boiler fuel switching and effluent heat exchangers.',
    category: 'Sustainability',
    format: 'Excel Workbook',
    pages: '24 pages',
    highlights: [
      'Boiler steam normalization & condensate loss calculator',
      'Jet-dyeing effluent heat recovery ROI model',
      'Group-captive solar & wind wheeling benchmark sheet',
    ],
    file_url: null,
    published: true,
  },
  {
    id: 'bp-4',
    title: 'Unified GOTS 7.0, OEKO-TEX & Buyer RSL Testing Matrix',
    description:
      'Consolidate overlapping restricted-substance testing and transaction certificate workflows into a single annual compliance calendar.',
    category: 'Certifications',
    format: 'PDF + Matrix',
    pages: '22 pages',
    highlights: [
      'Strictest-limit threshold crosswalk across REACH & brand RSLs',
      'PFAS & total organic fluorine screening protocol',
      'Mass-balance audit prep guide for GOTS & GRS',
    ],
    file_url: null,
    published: true,
  },
  {
    id: 'bp-5',
    title: 'Cradle-to-Gate Cotton & Poly-Cotton Fabric LCA Starter Guide',
    description:
      'System boundary templates, functional unit definitions, and primary energy/water allocation worksheets aligned with PEFCR apparel rules.',
    category: 'Research',
    format: 'PDF Guide',
    pages: '31 pages',
    highlights: [
      'Primary vs. secondary emission factor hierarchy',
      'Co-product allocation for cottonseed & spinning waste',
      'Buyer-ready carbon intensity disclosure summary sheet',
    ],
    file_url: null,
    published: true,
  },
  {
    id: 'bp-6',
    title: 'Fibre Origin Verification & Mass-Balance ERP Integration Guide',
    description:
      'Operational SOP for combining goods-inward NIR screening, isotopic lab spot-checks, and automated bale-to-cone yield reconciliation.',
    category: 'Technology',
    format: 'Technical Brief',
    pages: '16 pages',
    highlights: [
      'Goods-inward bale sampling cadence for organic & recycled lots',
      'Expected comber-noil & blow-room waste tolerance bands',
      'Customs detention response dossier checklist',
    ],
    file_url: null,
    published: true,
  },
];

export const SEED_EXTERNAL_NEWS: ExternalNewsItem[] = [
  {
    id: 'ext-1',
    title: 'European Commission advances textile Digital Product Passport data carrier specifications ahead of ESPR rollout',
    source_name: 'The Indian Textile Journal',
    source_url: 'https://indiantextilejournal.com/',
    category: 'Regulations',
    published_at: '2026-12-05T07:30:00Z',
    is_approved: true,
  },
  {
    id: 'ext-2',
    title: 'Tiruppur knitwear clusters expand group-captive solar and wind wheeling to lower Scope 2 yarn emissions',
    source_name: 'Apparel Views',
    source_url: 'https://apparelviews.com/',
    category: 'Sustainability',
    published_at: '2026-12-04T14:15:00Z',
    is_approved: true,
  },
  {
    id: 'ext-3',
    title: 'ZDHC expands InCheck chemical conformance verification across wet-processing units in South Asia',
    source_name: 'Textile South Asia',
    source_url: 'https://textilesouthasia.com/',
    category: 'Certifications',
    published_at: '2026-12-04T09:00:00Z',
    is_approved: true,
  },
  {
    id: 'ext-4',
    title: 'Indian spinning and weaving exporters accelerate GOTS 7.0 and GRS transaction certificate automation',
    source_name: 'The Indian Textile Journal',
    source_url: 'https://indiantextilejournal.com/',
    category: 'Certifications',
    published_at: '2026-12-03T11:20:00Z',
    is_approved: true,
  },
  {
    id: 'ext-5',
    title: 'Surat man-made fibre processors pilot biomass steam and effluent heat-recovery retrofits for EU buyers',
    source_name: 'Apparel Views',
    source_url: 'https://apparelviews.com/',
    category: 'Sustainability',
    published_at: '2026-12-02T16:45:00Z',
    is_approved: true,
  },
  {
    id: 'ext-6',
    title: 'Global apparel sourcing houses consolidate multi-year capacity into DPP-ready Indian textile mills',
    source_name: 'Textile South Asia',
    source_url: 'https://textilesouthasia.com/',
    category: 'Textile Industry',
    published_at: '2026-12-01T10:00:00Z',
    is_approved: true,
  },
];
