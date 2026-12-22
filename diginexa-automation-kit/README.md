# DigiNexa Automation Kit

**Technology. Innovation. Opportunity.**

A reusable business website and enquiry starter kit from Digital Solutions. It is designed to be adapted for restaurants, bakeries, cafés and service providers.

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
These are fictional sample businesses. They do not process real orders, payments or enquiries.

- [Restaurant demo — Savanna Kitchen](https://web3moneylab-academy.github.io/diginexa-automation-kit/demo/restaurant/)
- [Bakery demo — Daily Crust Bakery](https://web3moneylab-academy.github.io/diginexa-automation-kit/demo/bakery/)
- [Café demo — Corner Cup Café](https://web3moneylab-academy.github.io/diginexa-automation-kit/demo/cafe/)
- [General business demo — Professional Services](https://web3moneylab-academy.github.io/diginexa-automation-kit/demo/general-business/)

## Project structure
- `website/` — shared website template and default configuration
- `demo/` — isolated demo pages and sample configurations
- `automation/worker/` — secure Cloudflare Worker starter
- `automation/make-workflow/` — workflow setup notes
- `business-templates/` — category configuration examples
- `documentation/` — installation, customization, configuration and testing guides

## Safety
Never put Make webhook URLs, API keys, passwords or other secrets in browser-side files. Configure the Make webhook URL as a Cloudflare Worker secret and point the public website only at the Worker URL. Use a dedicated Worker and Make scenario for each live business.

## Current status
The four sample demos have been published to GitHub Pages and manually tested for page loading, product selection and automatic enquiry-message prefill. The restaurant demo's required-field validation and safe no-delivery fallback have also been tested.

The product is **not yet production-ready**. Live Worker deployment, Make integration, end-to-end delivery, failure handling, privacy wording, cross-device review and release packaging remain to be completed and tested. Do not advertise it as a fully operational live automation system yet.

## Brand
Digital Solutions — Technology. Innovation. Opportunity.
