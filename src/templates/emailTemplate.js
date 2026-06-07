function generateEmail(contact) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6;">

  <p>Hi ${contact.name},</p>

  <p>
    I came across <strong>${contact.company}</strong>
    while researching innovative companies in your space.
  </p>

  <p>
    We help businesses automate outbound sales,
    lead generation, and customer engagement workflows.
  </p>

  <p>
    I would love to explore whether there could be a fit.
  </p>

  <p>
    Would you be available for a short
    15-minute discussion next week?
  </p>

  <br>

  <p>
    Regards,<br>
    <strong>Harini</strong>
  </p>

</body>
</html>
  `;
}

module.exports = generateEmail;