const { getSimilarCompanies } = require("./services/ocean");

async function test() {
  try {
    const result = await getSimilarCompanies(
      "openai.com"
    );

    console.log(
      "\n===== FINAL RESULT ====="
    );

    console.log(result);

  } catch (error) {

    console.error(
      "TEST FAILED"
    );

    console.error(error);
  }
}

test();