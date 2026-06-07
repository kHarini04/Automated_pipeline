const { input, confirm } = require("@inquirer/prompts");

const logger = require("./utils/logger");
const retry = require("./utils/retry");

const {
  getSimilarCompanies,
} = require("./services/ocean");

const {
  getDecisionMakers,
} = require("./services/prospeo");

const {
  sendEmail,
} = require("./services/brevo");

const generateEmail = require(
  "./templates/emailTemplate"
);

async function run() {
  try {

    console.log(
      "\n===================================="
    );

    console.log(
      " AUTOMATED OUTREACH SYSTEM "
    );

    console.log(
      "====================================\n"
    );

    const domain = await input({
      message: "Enter seed domain:",
    });

    logger(`Seed Domain: ${domain}`);

    console.log(
      "\nSearching Similar Companies...\n"
    );

    const companies = await retry(() =>
      getSimilarCompanies(domain)
    );

    console.log(
      "\n========== OCEAN RESULTS ==========\n"
    );

    if (!companies.length) {

      console.log(
        "No similar companies found."
      );

      return;
    }

    companies.forEach(
      (company, index) => {
        console.log(
          `${index + 1}. ${company}`
        );
      }
    );

    console.log(
      "\n===================================\n"
    );

    logger(
      `Companies Found: ${companies.length}`
    );

    const contacts = [];

    for (const company of companies) {

      console.log(
        `\nSearching decision makers for ${company}\n`
      );

      try {

        await new Promise(
          (resolve) =>
            setTimeout(resolve, 1500)
        );

        const people =
          await getDecisionMakers(
            company
          );

        console.log(
          `Found ${people.length} contacts`
        );

        if (
          people.length === 0
        ) {

          console.log(
            `No contacts returned for ${company}`
          );

          continue;
        }

        for (const person of people) {

          console.log(
            `\nName: ${person.name}`
          );

          console.log(
            `Title: ${person.title}`
          );

          console.log(
            `LinkedIn: ${person.linkedin}`
          );

          console.log(
            `Email: ${
              person.email ||
              "Email Not Available"
            }\n`
          );

          contacts.push({
            ...person,
            company,
            email:
              person.email ||
              "Email Not Available",
          });

          logger(
            `Contact Added: ${person.name}`
          );
        }

      } catch (err) {

        console.log(
          `Failed company: ${company}`
        );

        console.log(
          err.response?.data ||
          err.message
        );

        logger(
          `Failed company: ${company}`
        );
      }
    }

    const uniqueContacts =
      Array.from(
        new Map(
          contacts.map(
            (c) => [
              c.linkedin ||
              c.email ||
              c.name,
              c,
            ]
          )
        ).values()
      );

    console.log(
      "\n========== CONTACTS ==========\n"
    );

    uniqueContacts.forEach(
      (contact, index) => {

        console.log(
          `${index + 1}. ${contact.name}`
        );

        console.log(
          `   Company: ${contact.company}`
        );

        console.log(
          `   Title: ${contact.title}`
        );

        console.log(
          `   LinkedIn: ${contact.linkedin}`
        );

        console.log(
          `   Email: ${contact.email}\n`
        );
      }
    );

    console.log(
      "\n========== SUMMARY ==========\n"
    );

    console.log(
      `Companies Found: ${companies.length}`
    );

    console.log(
      `Contacts Found: ${contacts.length}`
    );

    console.log(
      `Unique Contacts: ${uniqueContacts.length}`
    );

    console.log(
      "\n===================================\n"
    );

    const emailableContacts =
      uniqueContacts.filter(
        (contact) =>
          contact.email &&
          contact.email !==
            "Email Not Available"
      );

    if (
      emailableContacts.length === 0
    ) {

      console.log(
        "\nNo valid emails found."
      );

      console.log(
        "Prospeo returned contacts but no email addresses."
      );

      return;
    }

    const shouldSend =
      await confirm({
        message:
          "Proceed with sending emails?",
      });

    if (!shouldSend) {

      logger(
        "User cancelled."
      );

      return;
    }

    console.log(
      "\nSending Emails...\n"
    );

    let successCount = 0;

    for (const contact of emailableContacts) {

      try {

        const body =
          generateEmail(contact);

       

        await sendEmail(
          contact.email,
          contact.name,
          "Partnership Opportunity",
          body
        );

        successCount++;

        console.log(
          `✓ Email sent to ${contact.email}`
        );

        logger(
          `Email sent to ${contact.email}`
        );

      } catch (err) {

        console.log(
          `✗ Failed: ${contact.email}`
        );

        logger(
          `Failed sending email: ${contact.email}`
        );
      }
    }

    console.log(
      "\n========== FINAL REPORT ==========\n"
    );

    console.log(
      `Companies Processed: ${companies.length}`
    );

    console.log(
      `Unique Contacts: ${uniqueContacts.length}`
    );

    console.log(
      `Emails Sent: ${successCount}`
    );

    console.log(
      "\n==================================\n"
    );

    logger(
      "Pipeline completed."
    );

  } catch (error) {

    console.error(
      "\nFatal Error:"
    );

    console.error(
      error.message
    );
  }
}

run();