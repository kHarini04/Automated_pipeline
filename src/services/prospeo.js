const axios = require("axios");

const {
  PROSPEO_API_KEY,
  MAX_CONTACTS_PER_COMPANY,
} = require("../config/env");

const prospeoClient = axios.create({
  baseURL: "https://api.prospeo.io",
  headers: {
    "X-KEY": PROSPEO_API_KEY,
    "Content-Type": "application/json",
  },
});

async function getDecisionMakers(domain) {
  try {
    const payload = {
      filters: {
        company: {
          websites: {
            include: [domain],
            exclude: [],
          },
        },
      },
      page: 1,
    };

    console.log("\n===== PROSPEO REQUEST =====");
    console.log(JSON.stringify(payload, null, 2));

    const response = await prospeoClient.post(
      "/search-person",
      payload
    );

    console.log("\n===== PROSPEO RESPONSE =====");
    console.log(
      JSON.stringify(response.data, null, 2)
    );

    const results =
      response.data.results || [];

    return results
      .slice(
        0,
        MAX_CONTACTS_PER_COMPANY
      )
      .map((result) => ({
        name:
          result.person?.full_name ||
          "Unknown",

        title:
          result.person
            ?.current_job_title ||
          "Unknown",

        linkedin:
          result.person
            ?.linkedin_url || "",

        company: domain,

        email:
          result.person?.email
            ?.email || null,
      }));
  } catch (error) {
    console.log(
      "\n===== PROSPEO ERROR ====="
    );

    console.log(
      JSON.stringify(
        error.response?.data,
        null,
        2
      )
    );

    return [];
  }
}

/*
TEMPORARILY DISABLED
Endpoint deprecated by Prospeo
*/
async function getVerifiedEmail() {
  return null;
}

module.exports = {
  getDecisionMakers,
  getVerifiedEmail,
};