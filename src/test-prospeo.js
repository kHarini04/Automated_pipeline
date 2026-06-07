const {
  getDecisionMakers,
} = require(
  "./services/prospeo"
);

(async () => {
  try {
    const people =
      await getDecisionMakers(
        "openai.com"
      );

    console.log(
      "\n===== PEOPLE ====="
    );

    console.log(
      JSON.stringify(
        people,
        null,
        2
      )
    );
  } catch (err) {
    console.error(err);
  }
})();