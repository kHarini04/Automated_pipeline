# Automated Outreach System

## Overview

Automated Outreach System is a Node.js-based lead generation and cold outreach automation platform that discovers similar companies, identifies decision-makers, enriches contact information, and sends personalized outreach emails automatically.

The system uses:

* Ocean.io API for finding similar companies
* Prospeo API for discovering decision-makers and contact enrichment
* Brevo API for email delivery
* Node.js for orchestration and automation

---

## Workflow

User Input
↓
Seed Domain (example: openai.com)
↓
Ocean.io
↓
Find Similar Companies
↓
Prospeo
↓
Find Decision Makers
↓
Email Enrichment
↓
Generate Personalized Email
↓
Brevo
↓
Send Outreach Emails

---

## Features

### Company Discovery

Given a company domain, the system discovers similar companies using Ocean.io.

Example:

Input:
openai.com

Output:
anthropic.com
cohere.com
perplexity.ai

---

### Decision Maker Search

For each discovered company, the system searches for relevant decision-makers such as:

* CEO
* Founder
* CTO
* VP Engineering
* Director

---

### Email Enrichment

The system enriches decision-maker profiles and attempts to retrieve verified business email addresses.

---

### Personalized Outreach

A dynamic email template is generated using:

* Contact Name
* Company Name
* Personalized Introduction

---

### Email Delivery

Emails are sent automatically using Brevo's transactional email API.

---

### Logging

All important events are logged:

* Companies discovered
* Contacts found
* Emails enriched
* Emails sent
* Failures and API errors

---

## Project Structure

automated-outreach/

src/

services/

* ocean.js
* prospeo.js
* brevo.js

templates/

* emailTemplate.js

utils/

* logger.js
* retry.js

config/

* env.js

index.js

.env

README.md

---

## Technologies Used

### Backend

* Node.js
* Axios

### APIs

* Ocean.io
* Prospeo
* Brevo

### Utilities

* dotenv
* @inquirer/prompts

---

## Environment Variables

Create a `.env` file:

OCEAN_API_KEY=YOUR_OCEAN_KEY

PROSPEO_API_KEY=YOUR_PROSPEO_KEY

BREVO_API_KEY=YOUR_BREVO_KEY

MAX_COMPANIES=10

MAX_CONTACTS_PER_COMPANY=3

---

## Installation

Clone the repository:

git clone <repository-url>

Install dependencies:

npm install

---

## Run the Application

Start the automation:

node src/index.js

Example:

Enter seed domain:
openai.com

---

## Example Output

Companies Found:
10

Contacts Found:
15

Verified Emails:
12

Emails Sent:
12

---

## Error Handling

The system handles:

* Invalid domains
* API failures
* Rate limit errors
* Missing contact information
* Email delivery failures

---

## Current Limitations

* Dependent on API credits and rate limits.
* Accuracy depends on data available through Ocean.io and Prospeo.
* Email deliverability depends on Brevo sender configuration.

---

## Future Enhancements

* CSV Export
* CRM Integration
* Email Open Tracking
* AI Generated Personalized Emails
* Bulk Campaign Management
* Analytics Dashboard
* React Frontend Interface
* Multi-Provider Email Enrichment

---

## Learning Outcomes

This project demonstrates:

* API Integration
* Asynchronous Programming
* Error Handling
* Lead Generation Automation
* Email Automation
* Third-Party Service Integration
* Backend System Design
* Workflow Orchestration

---

## Author

Harini K

Frontend & Full Stack Developer

Passionate about building scalable automation systems, AI-powered applications, and business workflow solutions.
