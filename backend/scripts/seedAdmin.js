/**
 * Run once to create the initial admin user:
 *   node scripts/seedAdmin.js
 *
 * Set ADMIN_USERNAME and ADMIN_PASSWORD env vars before running,
 * or edit the defaults below (change them before running in production).
 */

require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const mongoose = require("mongoose");
const Admin = require("../src/models/Admin");

const USERNAME = process.env.ADMIN_USERNAME || "admin";
const PASSWORD = process.env.ADMIN_PASSWORD || "Admin@12345";

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");

  const existing = await Admin.findOne({ username: USERNAME });
  if (existing) {
    console.log(`Admin "${USERNAME}" already exists. Nothing to do.`);
    process.exit(0);
  }

  await Admin.create({ username: USERNAME, password: PASSWORD });
  console.log(`Admin "${USERNAME}" created successfully.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
