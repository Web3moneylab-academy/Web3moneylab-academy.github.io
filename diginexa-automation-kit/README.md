# DigiNexa Automation Kit

**Technology. Innovation. Opportunity.**

A reusable business website and enquiry starter kit from Digital Solutions. It is designed to be adapted for restaurants, bakeries, cafés and service providers.

## Product overview
[View the DigiNexa Automation Kit product page](https://web3moneylab-academy.github.io/diginexa-automation-kit/sales-page/)

**New customer?** Start with the [START-HERE setup guide](START-HERE.md) for a step-by-step walkthrough of customization, publishing and enquiry automation.

## What is included
- Responsive business website template
- Central business configuration in `website/config.js`
- Product and service catalogue with enquiry prefill
- Enquiry form with WhatsApp hand-off or secure Worker integration
- Cloudflare Worker starter for private Make webhook forwarding
- Make workflow guidance and business configuration examples
- Installation, customization, configuration and testing documentation
- Separate sample demos for four business categories

## Live demonstrations
These are fictional sample businesses. Their enquiry forms run in demo mode and do not send visitor data to the internal test workflow. They do not process real orders, payments or real customer transactions.

- [Restaurant demo — Savanna Kitchen](https://web3moneylab-academy.github.io/diginexa-automation-kit/demo/restaurant/)
- [Bakery demo — Daily Crust Bakery](https://web3moneylab-academy.github.io/diginexa-automation-kit/demo/bakery/)
- [Café demo — Corner Cup Café](https://web3moneylab-academy.github.io/diginexa-automation-kit/demo/cafe/)
- [General business demo — Professional Services](https://web3moneylab-academy.github.io/diginexa-automation-kit/demo/general-business/)

## Project structure
- `sales-page/` — public product overview and demo links
- `website/` — shared website template and default configuration
- `demo/` — isolated demo pages and sample configurations
- `automation/worker/` — secure Cloudflare Worker starter
- `automation/make-workflow/` — workflow setup notes
- `business-templates/` — category configuration examples
- `documentation/` — installation, customization, configuration and testing guides

## Safety
Never put Make webhook URLs, API keys, passwords or other secrets in browser-side files. Configure the Make webhook URL as a Cloudflare Worker secret and point the public website only at the Worker URL. Use a dedicated Worker, Make scenario and destination sheet for each live business. Keep test records separate from client data.

## Verification status
The internal sample restaurant enquiry flow previously passed an end-to-end test using the dedicated test endpoint:
1. The website submitted an enquiry to the Cloudflare Worker.
2. The Worker forwarded it to the dedicated Make webhook.
3. The Make scenario completed successfully, including the Google Sheets add-row module.
4. Make confirmed one row written to the dedicated `Enquiries` sheet at `A2:F2`.

The public demo configurations are now disconnected from the internal test endpoint. All four public demos use the safe demo-mode fallback. The other three demos have been manually checked for page loading and enquiry-message prefill. Required-field validation and the safe no-delivery fallback have also been checked.

**Important:** This verifies the current sample integration, not a completed installation for a paying customer. Before a client launch, create and test that client's own Worker secret, allowed website origin, Make scenario, Google Sheet, business details and privacy notice. Also complete the remaining release checks in [Testing](documentation/TESTING.md). The kit does not provide online payments, inventory, delivery pricing, customer accounts or order tracking.

## Brand
Digital Solutions — Technology. Innovation. Opportunity.
