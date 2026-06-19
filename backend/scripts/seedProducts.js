/**
 * Seeds real product data for Air Circuit Breaker and Smart UPS groups.
 * Run:  node scripts/seedProducts.js
 *
 * Safe to run multiple times — skips products that already exist by name.
 */

require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const mongoose = require("mongoose");
const Category     = require("../src/models/Category");
const ProductGroup = require("../src/models/ProductGroup");
const Product      = require("../src/models/Product");

const SEED_DATA = [
  {
    categorySlug: "power-products",
    groupSlug:    "air-circuit-breaker",
    products: [
      {
        name: "MasterPacT MTZ with Micrologic Active",
        image: "/images/power_products/air_circuit_breaker/masterpact_mtz_with_micrologic_active.jpg",
        imageAlt: "MasterPacT MTZ with Micrologic Active",
        features: [
          "Future ready circuit breakers delivering vital, real time information",
          "lcs = lcu = lcw =66kA for 1sec at 433V AC",
          "Breaktime less than 25ms",
          "Native ERMS (Energy Reduction Maintenance Schedule) for safety of Personnel against Arc Flash",
          "Communications: Bluetooth, Zigbee, NFC, USB, Ethernet for Asset Management and Operations",
        ],
        applications: ["Commercial Buildings", "Data Centers", "Infrastructure Projects", "Hotels"],
        badges: [
          { label: "Capacity:", value: "Rated upto 6300A" },
          { label: "Safe:", value: "Color changing Display for Breaker Health Indications" },
          { label: "Intuitive:", value: "App-Interactive App for Breaker Monitoring, Health Indications, Metering and Control" },
          { label: "Certification:", value: "IEC 60947, RoHS ISO 9001" },
          { label: "Digital" },
        ],
        order: 1,
      },
      {
        name: "EasyPact NW",
        image: "/images/power_products/air_circuit_breaker/easypact_nw.jpg",
        imageAlt: "EasyPact NW",
        features: [
          "Breaking capacity: 50kA & 66kA",
          "Suitable for 690V applications",
          "Embedded EasyCom for communication",
          "Trip history & Event recording",
        ],
        applications: ["Commercial Buildings", "Industry", "Residential", "Hotels"],
        badges: [
          { label: "Easy Installation", value: "Dual frame sizes" },
          { label: "Intuitive", value: "Clear status display with instant breaker health visibility" },
          { label: "Certification:", value: "IEC 60947, RoHS, ISO 9001" },
          { label: "Connectivity:", value: "BCM enables enhancing intelligence and connectivity" },
          { label: "Digital" },
        ],
        order: 2,
      },
      {
        name: "MVST3",
        image: "/images/power_products/air_circuit_breaker/mvst3.jpg",
        imageAlt: "MVST3",
        features: [
          "Achieve high breaking capacity with high voltage",
          "Single frame size from 800A to 4000A for 1140VAC applications",
        ],
        applications: ["Wind", "Solar", "BESS"],
        badges: [
          { label: "Selectivity", value: "lcs=100%, lcu=lcw 1s=66kA" },
          { label: "Durable", value: "Up to 25,000 mechanical & 1,500 electrical cycles" },
          { label: "Certified:", value: "RoHS & REACh compliant, IEC 60947-2" },
        ],
        order: 3,
      },
      {
        name: "MVS DA1",
        image: "/images/power_products/air_circuit_breaker/mvs_da1.jpg",
        imageAlt: "MVS DA1",
        features: [
          "Covers ratings from 1600A to 4000A for 1500 VDC applications at 100kA.",
          "Innovative DC arc technology, ensure the reliability.",
        ],
        applications: ["Wind", "Solar", "BESS"],
        badges: [
          { label: "Compact", value: "Single frame size design" },
          { label: "Certification:", value: "IEC 60947-3 UL 489-PV2 (up to 3200A)" },
        ],
        order: 4,
      },
      {
        name: "ASCO S7000 UL/IEC MVATS",
        image: "/images/power_products/air_circuit_breaker/asco_s7000_ul_iec_mvats.jpg",
        imageAlt: "ASCO S7000 UL/IEC MVATS",
        features: [
          "Automatic MV Transfer Switch ensures seamless power source transfer for uninterrupted operations.",
          "Smart controls enable easy integration with modern power management systems",
        ],
        applications: ["Data Centre", "Healthcare", "Infrastructure", "Commercial Buildings"],
        badges: [
          { label: "Versatile:", value: "5-17.5 kV, up to 3000A with customizable relay settings" },
          { label: "Durable:", value: "Design with multiple transition modes & metering" },
          { label: "Connectivity:", value: "Ethernet" },
          { label: "Certification:", value: "IEC/UL compliant, AFLR 31.5 kA for global standards" },
        ],
        order: 5,
      },
      {
        name: "ASCO S7000 LVATS",
        image: "/images/power_products/air_circuit_breaker/asco_s7000_lvats.jpg",
        imageAlt: "ASCO S7000 LVATS",
        features: [
          "Fast load transfer via solenoid mechanism up to 4000A",
          "Advanced monitoring, logging, and flexibility; true double throw, overlapping neutral design",
          "In Phase Monitoring; Programmable Group 5 controller with LCD and keypad",
          "Supports motors UPS drives, microprocessors",
        ],
        applications: ["Data Centre", "Healthcare", "Infrastructure", "Urban Transportation"],
        badges: [
          { label: "Reliable:", value: "High capacity with uninterrupted safe operations" },
          { label: "Connected:", value: "Digital monitoring & smart integration" },
          { label: "Versatile:", value: "User-friendly, ideal for motors & UPS applications" },
          { label: "Certification:", value: "IEC 60947-6-1" },
        ],
        order: 6,
      },
      {
        name: "ASCO S300",
        image: "/images/power_products/air_circuit_breaker/ASCO S300.jpg",
        imageAlt: "ASCO S300",
        features: [
          "Auto transfer up to 3000A ensures critical load reliability",
          "Single-solenoid mechanism enables fast 24-50 ms transfer",
          "Advanced sensing with in-phase monitoring and overlapping neutral design",
          "Group G Controller supports AMF and engine exerciser functions with rugged, true double-throw build",
        ],
        applications: ["Data Centre", "Healthcare", "Infrastructure", "Commercial Buildings"],
        badges: [
          { label: "Reliable:", value: "Safe, certified design for essential loads" },
          { label: "User-friendly operation" },
          { label: "Performance:", value: "High capacity assurance" },
          { label: "Certification:", value: "IEC 60947-6-1" },
        ],
        order: 7,
      },
      {
        name: "TransferPacT",
        image: "/images/power_products/air_circuit_breaker/transferpact.jpg",
        imageAlt: "TransferPacT",
        features: [
          "Ultra-fast transfer, solenoid operated switch",
          "Modular, upgradeable, natively connected design",
          "Short circuit coordination, plug-and-play modules",
          "LCD display, built-in controller, compact; Cybersecure",
        ],
        applications: ["CIB", "High-end Residential", "High-Rise Buildings", "Discrete Industry"],
        badges: [
          { label: "Certified:", value: "Built to global standards with robust design" },
          { label: "Smart:", value: "Natively connected transfer switch with digital monitoring" },
          { label: "Reliable:", value: "High capacity and easy operation" },
          { label: "Certification:", value: "SL 1 IEC62443 compliant, IEC 60947-6-1" },
        ],
        order: 8,
      },
      {
        name: "WOTPC",
        image: "/images/power_products/air_circuit_breaker/wotpc.jpg",
        imageAlt: "WOTPC",
        features: [
          "High-performance PC-class transfer switch",
          "Durable solenoid coil, long cycle life; < 0.5s transfer",
          "Withstands 65kA/3s, 90kA/1s faults.",
          "Advanced sensing, logging, and protection",
        ],
        applications: ["CIB", "High-end Residential", "High-Rise Buildings", "Discrete Industry"],
        badges: [
          { label: "Durable", value: "long life cycle" },
          { label: "Safe" },
          { label: "Connected", value: "Digital connectivity for smart monitoring and control" },
          { label: "Certification:", value: "IEC 60947-6-1" },
        ],
        order: 9,
      },
      {
        name: "WATSN - ATS & RTS",
        image: "/images/power_products/air_circuit_breaker/watsn_ats_and_rts.jpg",
        imageAlt: "WATSN - ATS & RTS",
        features: [
          "Reliable transfer switch with fault protection; < 100ms transfer",
          "Supports ATSE/RTSE, modular add-ons; Safe under overload and short circuit",
        ],
        applications: ["CIB", "High-end Residential", "High-Rise Buildings", "Discrete Industry"],
        badges: [
          { label: "Safe", value: "AC33B rated, Class B protection" },
          { label: "Durable", value: "Built for long-lasting, reliable performance" },
          { label: "Flexible", value: "Adaptable design to meet diverse application needs" },
          { label: "Certification:", value: "IEC 60947-6-1" },
        ],
        order: 10,
      },
      {
        name: "Compact INS",
        image: "/images/power_products/air_circuit_breaker/compact_ins.jpg",
        imageAlt: "Compact INS",
        features: [
          "Reliable disconnection for safe circuit isolation.",
          "Robust performance up to 60°C with overload and short-circuit protection",
          "Wide accessory range with enclosures for harsh environments.",
          "Enhanced connectivity via PowerTag sensors and EcoStruxure Power",
        ],
        applications: ["Discrete Industry", "Residential", "Small CIB", "Retail"],
        badges: [
          { label: "Safe:", value: "Certified design ensuring reliable protection" },
          { label: "Efficient:", value: "Simple, user-friendly operation" },
          { label: "Versatile:", value: "Ideal for manual source changeover applications" },
          { label: "Certification:", value: "IEC 60947-1, IEC 60947-3" },
        ],
        order: 11,
      },
    ],
  },
  {
    categorySlug: "critical-power-and-cooling",
    groupSlug:    "smart-ups",
    products: [
      {
        name: "SRVL Series",
        image: "/images/critical_power_and_cooling/smart_ups/srvl_series.jpg",
        imageAlt: "SRVL Series",
        features: [
          "True double conversion Technology",
          "2-3X longer backup time vs VRLA",
          "1/3 compact form factor",
          "Flexible Rack and Tower installation",
          "2-3X quicker typical recharge time",
        ],
        applications: ["Data Center", "Healthcare", "Offices", "Retail"],
        badges: [
          { label: "Online double conversion" },
          { label: "High power factor" },
          { label: "High efficiency" },
          { label: "Compact and lightweight design" },
          { label: "Optional remote monitoring through network card" },
        ],
        order: 1,
      },
      {
        name: "SRV Series",
        image: "/images/critical_power_and_cooling/smart_ups/srv_series.jpg",
        imageAlt: "SRV Series",
        features: [
          "True double conversion Technology",
          "Intuitive LED/LCD display",
          "Extended runtime options",
          "High efficiency",
          "Wide input voltage range",
        ],
        applications: ["Data Center", "Healthcare", "Offices", "Retail"],
        badges: [
          { label: "Flexible run time options" },
          { label: "Energy saving" },
          { label: "User friendly display" },
          { label: "Optional remote monitoring through network card" },
        ],
        order: 2,
      },
    ],
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB\n");

  let totalAdded = 0;
  let totalSkipped = 0;

  for (const entry of SEED_DATA) {
    const cat = await Category.findOne({ slug: entry.categorySlug });
    if (!cat) { console.log(`Category not found: ${entry.categorySlug}`); continue; }

    const group = await ProductGroup.findOne({ slug: entry.groupSlug, category: cat._id });
    if (!group) { console.log(`Group not found: ${entry.groupSlug}`); continue; }

    console.log(`\n[${cat.name}] → ${group.name}`);

    for (const p of entry.products) {
      const exists = await Product.findOne({ name: p.name, productGroup: group._id });
      if (exists) {
        console.log(`  SKIP (exists): ${p.name}`);
        totalSkipped++;
        continue;
      }
      await Product.create({ ...p, productGroup: group._id });
      console.log(`  ADDED: ${p.name}`);
      totalAdded++;
    }
  }

  console.log(`\nDone. Added: ${totalAdded} | Skipped: ${totalSkipped}`);
  process.exit(0);
}

seed().catch((err) => { console.error(err.message); process.exit(1); });
