# DigiNexa Automation Kit

**Digital Solutions — Technology. Innovation. Opportunity.**

A customizable business website and enquiry-intake starter for restaurants, bakeries, cafés and service providers.

## Start here

Read [START-HERE.md](START-HERE.md) before customizing or publishing your website.

## Included in this package

- Responsive business website template in `website/`
- Central configuration file for business details, brand colours and catalogue
- Product/service enquiry prefill and contact form
- WhatsApp fallback when automated delivery is not configured
- Optional Cloudflare Worker starter for securely forwarding enquiries
- Make and Google Sheets setup guidance
- Restaurant, bakery, café and general-business configuration examples
- Installation, customization, configuration, client handover and pre-launch testing guides

## What it does not include

This is an enquiry-intake starter, not a complete e-commerce or booking platform. It does not include online payments, order processing, inventory management, delivery pricing, customer accounts or order tracking. Hosting and third-party service accounts, usage limits and charges are separate.

## Important setup and security notes

- Replace all fictional sample details before publishing.
- Keep `website/config.js`'s `workerUrl` blank until your own Worker is configured and tested.
- Put your private Make webhook URL only in your own Cloudflare Worker secret named `MAKE_WEBHOOK_URL`.
- Set `ALLOWED_ORIGIN` to your exact website origin.
- Never put passwords, API keys, webhook URLs or customer records in browser-side files or a public repository.
- Use your own Cloudflare, Make and Google accounts, and a separate Worker, scenario and destination Sheet for each business.
- Publish an appropriate privacy notice and test the complete enquiry route before accepting real customer information.

## Included documentation

- [Start Here](START-HERE.md)
- [Installation](documentation/INSTALLATION.md)
- [Customization](documentation/CUSTOMIZATION.md)
- [Configuration](documentation/CONFIGURATION.md)
- [Client Setup Checklist](documentation/CLIENT-SETUP-CHECKLIST.md)
- [Customer Testing Guide](documentation/TESTING-GUIDE.md)

## Product support

For product support, email **digitalsolutionsdiginexa@gmail.com**. Support hours are Monday–Saturday, 9:00 AM–5:00 PM WAT. Email support is included for 14 calendar days after purchase; the first-response target is within two business days.

For refund requests, email **Agbonmiewalen@gmail.com** and include your order reference. Refund handling is subject to the final published policy, applicable consumer-protection law and sales-platform rules.

The customer licence and final refund/update terms must be reviewed and approved before this package is distributed commercially.
