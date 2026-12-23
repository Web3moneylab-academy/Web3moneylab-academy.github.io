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
- [ ] Ensure the customer package's base website config has an empty Worker URL placeholder; buyers add their own Worker URL after setup.
- [ ] Ensure the Worker reads its upstream webhook from a Cloudflare secret and never returns that secret to the browser.
- [ ] Check that CORS allowed origins and request validation are documented for the buyer to configure.

## C. Product completeness
- [ ] Include the shared website template and its configuration files.
- [ ] Include the four business configuration examples and their README. Exclude the separate public demo websites.
- [ ] Include the Cloudflare Worker starter and Make workflow setup guide.
- [ ] Include installation, customization and configuration guides; keep the internal testing record out of the customer ZIP.
- [x] Create a customer-facing pre-launch testing guide at `documentation/TESTING-GUIDE.md` and add it to the package workflow.
- [ ] Include the reusable client setup checklist.
- [ ] Include the final legally reviewed and owner-approved customer licence when approved; do not include internal product-listing drafts.
- [x] Add a customer-facing START-HERE guide with setup order, approved support email/hours/period/response target, and separate refund-request email. Final refund policy wording still requires legal review.
- [ ] Clearly label fictional sample business content and sample records.
- [ ] Include the final legally reviewed and owner-approved customer licence. The approved support contact, hours, support period and first-response target are already in START-HERE.md. Do not include draft policy files.

- [x] Owner approved the customer licence permissions for own-business use and client projects, with resale/redistribution of the original kit prohibited. Legal review and final publication approval remain pending.

## D. Clean installation test
- [ ] Extract the ZIP into a new empty folder.
- [ ] Follow START-HERE without relying on private development notes.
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
- [x] Add approved support contact, hours, 14-day support period and two-business-day first-response target to customer documentation.
- [ ] Approve the proposed update policy.
- [x] Owner approved the replacement/correction-first approach for failed downloads and material product defects. Final refund-policy wording still requires legal and sales-platform review and approval.
- [ ] Rebuild the ZIP so it includes `documentation/TESTING-GUIDE.md`, then replace the existing Gumroad ZIP and test the buyer download flow.
- [ ] Check the final checkout page on a mobile phone.
- [ ] Publish only after the final review and approval.

- [ ] Review and approve the support, updates and refund policy draft; support email, hours, 14-day support period and two-business-day first-response target are approved. Update commitment and final refund/cancellation wording still require approval and legal review.
- [x] Owner approved the licence usage permissions; qualified legal review and final publication approval remain outstanding.

## Release status
**Not yet ready for sale.** The customer-facing testing guide has been created, but the downloadable ZIP must be rebuilt to include it, then extracted and tested. Final legally reviewed licence, final refund wording and checkout review must also be completed before launch. Approved support contact, support hours, support period, first-response target and limited update commitment are recorded in the project documentation.
