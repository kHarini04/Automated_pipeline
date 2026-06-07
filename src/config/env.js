require("dotenv").config();

module.exports = {
  OCEAN_API_KEY: process.env.OCEAN_API_KEY,
  PROSPEO_API_KEY: process.env.PROSPEO_API_KEY,
  BREVO_API_KEY: process.env.BREVO_API_KEY,
  MAX_COMPANIES: Number(process.env.MAX_COMPANIES || 10),
  MAX_CONTACTS_PER_COMPANY: Number(
    process.env.MAX_CONTACTS_PER_COMPANY || 3
  ),
};