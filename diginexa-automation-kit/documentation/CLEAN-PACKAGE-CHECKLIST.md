# DigiNexa Automation Kit — Clean Download Package Checklist

Use this checklist to prepare the customer ZIP. The ZIP must contain only the DigiNexa product files, never the wider Academy website or unrelated business projects.

## A. Package boundary
- [ ] Package only the contents of `diginexa-automation-kit/`.
- [ ] Exclude the Academy root website, courses, student records, certificates and payment configuration.
- [ ] Exclude the separate Savanna Bites demo, Worker, Make scenario, webhook and Google Sheet.
- [ ] Exclude repository administration files, GitHub credentials and unrelated development material.
- [ ] Do not include a full repository ZIP as the customer download.

## B. Security and privacy review
- [ ] Search all files for strings such as `webhook`, `secret`, `token`, `password`, `api_key` and private URLs.
- [ ] Confirm no Make webhook URL, API key, password, access token or Cloudflare secret is present.
- [ ] Confirm no real customer names, phone numbers, messages or enquiry records are included.
- [ ] Confirm no private account IDs or internal operational notes are included unless strictly required.
- [ ] Ensure the public website configuration contains only the public Worker endpoint intended for the demo, or a clearly documented placeholder for buyers.
- [ ] Ensure the Worker reads its upstream webhook from a Cloudflare secret and never returns that secret to the browser.
- [ ] Check that CORS allowed origins and request validation are documented for the buyer to configure.

## C. Product completeness
- [ ] Include the shared website template and its configuration files.
- [ ] Include the four sample demos and business configuration examples.
- [ ] Include the Cloudflare Worker starter and Make workflow setup guide.
- [ ] Include installation, customization, configuration and testing guides.
- [ ] Include the client setup checklist.
- [ ] Include the product listing and final customer licence.
- [ ] Add a customer-facing START-HERE guide with setup order and support contact.
- [ ] Clearly label fictional sample business content and sample records.
- [ ] Include the final licence and support/update policy approved for sale.

## D. Clean installation test
- [ ] Extract the ZIP into a new empty folder.
- [ ] Follow START-HERE without relying on private development notes.
- [ ] Open all four demo pages and check mobile layout.
- [ ] Confirm enquiry form required fields and prefilled messages work.
- [ ] Confirm the safe fallback behaviour when no Worker endpoint is configured.
- [ ] Configure a separate test Worker, Make scenario and Google Sheet for package testing.
- [ ] Verify the Worker secret is configured as a secret, not a plain-text variable.
- [ ] Verify a test enquiry reaches only the intended test sheet.
- [ ] Confirm no test credentials or customer data remain in the ZIP.
- [ ] Record the tested package version and date.

## E. Release and Gumroad checks
- [ ] Agree the final DIY price and any separate setup-service price.
- [ ] Confirm product name, cover image, description and ZIP file.
- [ ] State clearly that third-party accounts and usage charges are separate.
- [ ] State support contact, response expectations, update policy and refund terms.
- [ ] Upload the ZIP as a draft product and test the buyer download flow.
- [ ] Check the final checkout page on a mobile phone.
- [ ] Publish only after the final review and approval.

## Release status
**Not yet ready for sale.** The source project and sample integration exist, but the clean customer ZIP, clean-room installation test, final licence, support policy and checkout review must be completed before launch.
