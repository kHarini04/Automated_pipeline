const axios = require("axios");

const {
  OCEAN_API_KEY,
  MAX_COMPANIES,
} = require("../config/env");

async function getSimilarCompanies(domain) {
  try {
    const cleanDomain = domain
      .replace("https://", "")
      .replace("http://", "")
      .replace("www.", "")
      .trim();

    const response = await axios.post(
      "https://api.ocean.io/v3/search/companies",
      {
        size: Number(MAX_COMPANIES),
        companiesFilters: {
          lookalikeDomains: [
            cleanDomain,
          ],
        },
      },
      {
        headers: {
          "x-api-token":
            OCEAN_API_KEY,
          "Content-Type":
            "application/json",
        },
      }
    );

    const companies =
      response.data.companies || [];

    return companies.map(
      (item) => item.company.domain
    );

  } catch (error) {

    console.error(
      "Ocean API Error:"
    );

    console.error(
      error.response?.data ||
      error.message
    );

    return [];
  }
}

module.exports = {
  getSimilarCompanies,
};