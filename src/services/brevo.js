const axios = require("axios");
const { BREVO_API_KEY } = require("../config/env");

async function sendEmail(
  recipientEmail,
  recipientName,
  subject,
  htmlContent
) {
  try {

    if (!htmlContent || htmlContent.trim() === "") {
      throw new Error(
        "Email body is empty"
      );
    }

    console.log(
      `Sending email to: ${recipientEmail}`
    );

    const response = await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender: {
          name: "Harini",
          email: "harry@harinitech.shop",
        },

        to: [
          {
            email: recipientEmail,
            name: recipientName,
          },
        ],

        subject,

        htmlContent,
      },
      {
        headers: {
          accept: "application/json",
          "api-key": BREVO_API_KEY,
          "content-type":
            "application/json",
        },
      }
    );

    console.log(
      `✓ Email successfully sent to ${recipientEmail}`
    );

    return response.data;

  } catch (error) {

    console.error(
      "\n===== BREVO ERROR ====="
    );

    console.error(
      error.response?.data ||
      error.message
    );

    throw error;
  }
}

module.exports = {
  sendEmail,
};