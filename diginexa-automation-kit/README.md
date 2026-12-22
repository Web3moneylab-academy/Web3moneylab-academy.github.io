# DigiNexa Automation Kit

**Technology. Innovation. Opportunity.**

A reusable starter kit for small businesses: restaurants, bakeries, cafés and service providers.

## What is included
- Responsive business website template
- Central business configuration in `website/config.js`
- Product and service catalogue
- Enquiry/order form with WhatsApp hand-off
- Secure backend integration point for a Cloudflare Worker
- Make and Google Sheets workflow guidance
- Setup, customization and testing documentation

## Project structure
- `website/` — standalone website template
- `automation/worker/` — secure Cloudflare Worker starter
- `automation/make-workflow/` — workflow setup notes
- `business-templates/` — category configuration examples
- `documentation/` — installation, customization and testing guides

## Safety
Never put Make webhook URLs, API keys, passwords or other secrets in browser-side files. Configure the Worker secret in Cloudflare and keep the public website pointed only at the Worker URL.

## Status
Foundation scaffold. This is not yet a production-ready paid product. Complete the setup and test guide before packaging or publishing.

## Brand
Digital Solutions — Technology. Innovation. Opportunity.
