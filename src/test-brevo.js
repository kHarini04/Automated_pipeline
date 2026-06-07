const {
  sendEmail,
} = require("./services/brevo");

(async () => {
  try {

    await sendEmail(
      "harinirajuk2004@gmail.com",
      "Harini",
      "Brevo Test",
      "<h1>Hello from Brevo</h1>"
    );

    console.log(
      "Test email sent successfully"
    );

  } catch (err) {

    console.error(err);

  }
})();