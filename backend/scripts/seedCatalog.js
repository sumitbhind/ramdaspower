/**
 * Seeds all categories and product groups from the existing frontend pages.
 * Run once:  node scripts/seedCatalog.js
 */

require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const mongoose = require("mongoose");
const Category = require("../src/models/Category");
const ProductGroup = require("../src/models/ProductGroup");

const catalog = [
  {
    name: "Critical Power And Cooling",
    slug: "critical-power-and-cooling",
    order: 1,
    groups: [
      { name: "3 Phase UPS",                slug: "3-phase-ups",           order: 1 },
      { name: "Back UPS",                   slug: "back-ups",              order: 2 },
      { name: "CDU",                         slug: "cdu",                   order: 3 },
      { name: "IT Racks",                   slug: "it-racks",              order: 4 },
      { name: "PDU",                         slug: "pdu",                   order: 5 },
      { name: "Smart UPS",                  slug: "smart-ups",             order: 6 },
      { name: "Smart UPS Modular",          slug: "smart-ups-modular",     order: 7 },
    ],
  },
  {
    name: "Digital Energy",
    slug: "digital-energy",
    order: 2,
    groups: [
      { name: "Arc Protection",             slug: "arc-protection",                  order: 1 },
      { name: "Energy Management Softwares",slug: "energy-management-softwares",     order: 2 },
      { name: "Power Metering Solutions",   slug: "power-metering-solutions",        order: 3 },
      { name: "Power Quality Products",     slug: "power-quality-products",          order: 4 },
      { name: "Power Quality Solutions",    slug: "power-quality-solutions",         order: 5 },
      { name: "Protection Relay",           slug: "protection-relay",                order: 6 },
    ],
  },
  {
    name: "Home And Distribution",
    slug: "home-and-distribution",
    order: 3,
    groups: [
      { name: "Acti9 Active",               slug: "acti9-active",                    order: 1 },
      { name: "Acti9 DB",                   slug: "acti9-db",                        order: 2 },
      { name: "Avataron",                   slug: "avataron",                        order: 3 },
      { name: "Livia",                      slug: "livia",                           order: 4 },
      { name: "Miluz Lara",                 slug: "miluz-lara",                      order: 5 },
      { name: "Miniature Circuit Breaker",  slug: "miniature-circuit-breaker",       order: 6 },
      { name: "Mureva EVSO",               slug: "mureva-evso",                     order: 7 },
      { name: "Residual Current Device",   slug: "residual-current-device",         order: 8 },
      { name: "Spacelogic",                slug: "spacelogic",                      order: 9 },
      { name: "Surge Protective Device",   slug: "surge-protective-device",         order: 10 },
      { name: "Unica Pure",                slug: "unica-pure",                      order: 11 },
      { name: "Wiser",                     slug: "wiser",                           order: 12 },
      { name: "Zen Celo",                  slug: "zen-celo",                        order: 13 },
    ],
  },
  {
    name: "Industrial Automation",
    slug: "industrial-automation",
    order: 4,
    groups: [
      { name: "Altivar Drive Systems",                        slug: "altivar-drive-systems",                         order: 1 },
      { name: "Altivar Drives And Soft Starters",             slug: "altivar-drives-and-soft-starters",              order: 2 },
      { name: "Control Station And Enclosure",                slug: "control-station-and-enclosure",                 order: 3 },
      { name: "Controllers For Commercial Machines",          slug: "controllers-for-commercial-machines",           order: 4 },
      { name: "Electromechanical Relay",                      slug: "electromechanical-relay",                       order: 5 },
      { name: "GP6000 Series",                               slug: "gp6000-series",                                 order: 6 },
      { name: "Harmony HMI",                                 slug: "harmony-hmi",                                   order: 7 },
      { name: "Harmony Industrial Panel Computers",          slug: "harmony-industrial-panel-computers",            order: 8 },
      { name: "Harmony Pushbuttons Switches And Pilot Light", slug: "harmony-pushbuttons-switches-and-pilot-light", order: 9 },
      { name: "HMI Software",                               slug: "hmi-software",                                  order: 10 },
      { name: "Line Monitoring Relay",                       slug: "line-monitoring-relay",                         order: 11 },
      { name: "Motion",                                      slug: "motion",                                        order: 12 },
      { name: "Motion And Logic Controllers For Industrial Machines", slug: "motion-and-logic-controllers-for-industrial-machines", order: 13 },
      { name: "Pendant Control Station",                     slug: "pendant-control-station",                       order: 14 },
      { name: "Pro-face By Schneider Electric",              slug: "pro-face-by-schneider-electric",                order: 15 },
      { name: "Process Automation Controller",               slug: "process-automation-controller",                  order: 16 },
      { name: "PSA6000",                                     slug: "psa6000",                                       order: 17 },
      { name: "Robotics",                                    slug: "robotics",                                      order: 18 },
      { name: "Safety Controllers And Modules",              slug: "safety-controllers-and-modules",                order: 19 },
      { name: "Timer Relays",                                slug: "timer-relays",                                  order: 20 },
      { name: "Tower Lights",                                slug: "tower-lights",                                  order: 21 },
      { name: "Universal Power Supplies",                    slug: "universal-power-supplies",                      order: 22 },
    ],
  },
  {
    name: "Power Products",
    slug: "power-products",
    order: 5,
    groups: [
      { name: "Air Circuit Breaker",         slug: "air-circuit-breaker",            order: 1 },
      { name: "Blokset",                     slug: "blokset",                        order: 2 },
      { name: "Bus Bar Trunking",            slug: "bus-bar-trunking",               order: 3 },
      { name: "Contactors",                  slug: "contactors",                     order: 4 },
      { name: "Digital Offering Sensors",    slug: "digital-offering-sensors",       order: 5 },
      { name: "Medium Voltage Components",   slug: "medium-voltage-components",      order: 6 },
      { name: "Moulded Case Circuit Breakers",slug: "moulded-case-circuit-breakers", order: 7 },
      { name: "Prismaset Series",            slug: "prismaset-series",               order: 8 },
    ],
  },
  {
    name: "Power System",
    slug: "power-system",
    order: 6,
    groups: [
      { name: "Medium Power Transformers",           slug: "medium-power-transformers",           order: 1 },
      { name: "Primary Air Insulated Switchgear",    slug: "primary-air-insulated-switchgear",    order: 2 },
      { name: "Primary Gas Insulated Switchgear",    slug: "primary-gas-insulated-switchgear",    order: 3 },
      { name: "Ring Main Unit",                      slug: "ring-main-unit",                      order: 4 },
    ],
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB\n");

  for (const cat of catalog) {
    let category = await Category.findOne({ slug: cat.slug });
    if (!category) {
      category = await Category.create({ name: cat.name, slug: cat.slug, order: cat.order });
      console.log(`[Category] Created: ${cat.name}`);
    } else {
      console.log(`[Category] Already exists: ${cat.name}`);
    }

    for (const g of cat.groups) {
      const exists = await ProductGroup.findOne({ slug: g.slug, category: category._id });
      if (!exists) {
        await ProductGroup.create({
          name: g.name,
          slug: g.slug,
          category: category._id,
          pageTitle: g.name,
          order: g.order,
        });
        console.log(`  [Group] Created: ${g.name}`);
      } else {
        console.log(`  [Group] Already exists: ${g.name}`);
      }
    }
  }

  console.log("\nSeed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
