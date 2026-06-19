/**
 * Seeds Panel Builder items (Manufacturer + Our Products).
 * Run:  node scripts/seedPanelItems.js
 * Safe to re-run — skips items that already exist by title+section.
 */

require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const mongoose = require("mongoose");
const PanelItem = require("../src/models/PanelItem");

const SEED_DATA = [
  // ── Manufacturer ──────────────────────────────────────────────────────────
  {
    section: "manufacturer",
    title: "Power Control Centre (PCC)",
    description:
      "Power Control Centres are designed for efficient distribution and control of electrical power. They ensure smooth operation, centralized control, and protection of electrical systems in industrial and commercial setups.",
    order: 1,
  },
  {
    section: "manufacturer",
    title: "Motor Control Centre (MCC)",
    description:
      "Motor Control Centres provide centralized control for multiple motors. They enhance operational efficiency, offer protection, and simplify maintenance in various industrial applications.",
    order: 2,
  },
  {
    section: "manufacturer",
    title: "Lighting Distribution Panels (LDP)",
    description:
      "Lighting Distribution Panels are used to distribute power for lighting systems. They ensure safe, organized, and reliable power supply for residential, commercial, and industrial lighting.",
    order: 3,
  },
  {
    section: "manufacturer",
    title: "Power Distribution Panels (PDP)",
    description:
      "Power Distribution Panels manage and distribute electrical power to various circuits. They are built for safety, durability, and consistent performance.",
    order: 4,
  },
  {
    section: "manufacturer",
    title: "DG Synchronization Panels",
    description:
      "DG Synchronization Panels are used to synchronize multiple diesel generators, ensuring uninterrupted power supply and efficient load sharing.",
    order: 5,
  },
  {
    section: "manufacturer",
    title: "VFD Panels",
    description:
      "Variable Frequency Drive (VFD) Panels control motor speed and torque, helping reduce energy consumption and improve process efficiency.",
    order: 6,
  },
  {
    section: "manufacturer",
    title: "APFC Panels",
    description:
      "Automatic Power Factor Control Panels improve power factor, reduce electricity costs, and enhance the efficiency of electrical systems.",
    order: 7,
  },
  {
    section: "manufacturer",
    title: "PLC Based Power Panels",
    description:
      "PLC-Based Panels provide automation and intelligent control of industrial processes, ensuring precision, flexibility, and reliability.",
    order: 8,
  },
  {
    section: "manufacturer",
    title: "Bus Ducts",
    description:
      "Bus Ducts are used for safe and efficient power distribution. They are compact, reliable, and ideal for carrying high current loads with minimal losses.",
    order: 9,
  },

  // ── Our Products ──────────────────────────────────────────────────────────
  {
    section: "our-products",
    title: "Ring Main Unit (RMU) / HT Panels",
    description:
      "Designed for medium and high-voltage applications, RMUs and HT Panels ensure safe, reliable, and uninterrupted power distribution.",
    order: 1,
  },
  {
    section: "our-products",
    title: "Transformers",
    description:
      "Transformers are used to step up or step down voltage levels, ensuring efficient power transmission and distribution.",
    order: 2,
  },
  {
    section: "our-products",
    title: "Meters",
    description:
      "Electrical meters provide accurate measurement of energy consumption, helping in monitoring and efficient energy management.",
    order: 3,
  },
  {
    section: "our-products",
    title: "Switchgears",
    description:
      "Switchgears are essential for controlling, protecting, and isolating electrical equipment in power systems.",
    order: 4,
  },
  {
    section: "our-products",
    title: "Ladder / Perforated Cable Tray",
    description:
      "Cable trays provide strong support and organized routing for cables, ensuring safety and easy maintenance.",
    order: 5,
  },
  {
    section: "our-products",
    title: "Changeover Switches",
    description:
      "Changeover switches enable smooth transition between power sources, ensuring uninterrupted power supply.",
    order: 6,
  },
  {
    section: "our-products",
    title: "Power Capacitors",
    description:
      "Power capacitors improve power factor, enhance system efficiency, and reduce electricity losses.",
    order: 7,
  },
  {
    section: "our-products",
    title: "Voltage Stabilizers",
    description:
      "Voltage stabilizers maintain consistent voltage levels, protecting equipment from fluctuations and damage.",
    order: 8,
  },
  {
    section: "our-products",
    title: "Cables & Wires",
    description:
      "High-quality cables and wires ensure safe and efficient transmission of electrical power.",
    order: 9,
  },
  {
    section: "our-products",
    title: "Jointing Kits",
    description:
      "Jointing kits are used for secure cable connections, ensuring durability and reliability in electrical systems.",
    order: 10,
  },
  {
    section: "our-products",
    title: "Cable Glands & Lugs",
    description:
      "Cable glands and lugs provide secure cable termination and proper electrical connectivity.",
    order: 11,
  },
  {
    section: "our-products",
    title: "GI / Copper Earthing Sets & Strips",
    description:
      "Earthing systems ensure safety by effectively dissipating fault currents into the ground.",
    order: 12,
  },
  {
    section: "our-products",
    title: "LED Lighting Fittings",
    description:
      "Energy-efficient LED lighting solutions provide long life, low power consumption, and superior illumination.",
    order: 13,
  },
  {
    section: "our-products",
    title: "Transformer Oil",
    description:
      "Transformer oil is used for insulation and cooling, enhancing the performance and lifespan of transformers.",
    order: 14,
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB\n");

  let added = 0;
  let skipped = 0;

  for (const item of SEED_DATA) {
    const exists = await PanelItem.findOne({ title: item.title, section: item.section });
    if (exists) {
      console.log(`  SKIP: [${item.section}] ${item.title}`);
      skipped++;
      continue;
    }
    await PanelItem.create(item);
    console.log(`  ADDED: [${item.section}] ${item.title}`);
    added++;
  }

  console.log(`\nDone. Added: ${added} | Skipped: ${skipped}`);
  process.exit(0);
}

seed().catch((err) => { console.error(err.message); process.exit(1); });
