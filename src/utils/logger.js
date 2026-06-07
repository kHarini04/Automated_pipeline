const { appendFileSync } = require("fs");

function logger(message) {
  const timestamp =
    new Date().toISOString();

  const line =
    `[${timestamp}] ${message}`;

  console.log(line);

  appendFileSync(
    "run.log",
    line + "\n"
  );
}

module.exports = logger;