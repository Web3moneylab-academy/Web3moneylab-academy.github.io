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
- [ ] Ensure every public demo config has an empty Worker URL and cannot send visitor submissions to the internal test workflow.
- [ ] Ensure the customer package's base website config has an empty Worker URL placeholder; buyers add their own Worker URL after setup.
- [ ] Ensure the Worker reads its upstream webhook from a Cloudflare secret and never returns that secret to the browser.
- [ ] Check that CORS allowed origins and request validation are documented for the buyer to configure.

## C. Product completeness
- [ ] Include the shared website template and its configuration files.
- [ ] Include the four business configuration examples and their README. The public demo websites are not part of the customer ZIP.
- [ ] Include the Cloudflare Worker starter and Make workflow setup guide.
- [ ] Include installation, customization and configuration guides; keep the internal testing record out of the customer ZIP.
- [ ] Include the reusable client setup checklist.
- [ ] Include the final legally reviewed and owner-approved customer licence when approved; do not include internal product-listing drafts.
- [x] Add a customer-facing START-HERE guide with setup order, approved support email/hours/period/response target, and separate refund-request email. Final refund policy wording still requires legal review.
- [ ] Clearly label fictional sample business content and sample records.
- [ ] Include the final licence and support/update policy approved for sale. The owner has approved the licence's own-business/client-project permissions and original-kit redistribution restrictions; legal review and final publication approval are still pending.

- [x] Owner approved the customer licence permissions for own-business use and client projects, with resale/redistribution of the original kit prohibited. Legal review and final publication approval remain pending.

## D. Clean installation test
- [ ] Extract the ZIP into a new empty folder.
- [ ] Follow START-HERE without relying on private development notes.
- [ ] Confirm the public demos display demo-mode messaging and do not submit visitor data.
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
- [x] Add approved support contact, hours, 14-day support period and two-business-day first-response target to customer documentation.
- [ ] Approve the proposed update policy.
- [x] Owner approved the replacement/correction-first approach for failed downloads and material product defects. Final refund-policy wording still requires legal and sales-platform review and approval.
- [ ] Upload the ZIP as a draft product and test the buyer download flow.
- [ ] Check the final checkout page on a mobile phone.
- [ ] Publish only after the final review and approval.

- [ ] Review and approve the support, updates and refund policy draft; support email, hours, 14-day support period and two-business-day first-response target are approved. Update commitment and final refund/cancellation wording still require approval and legal review.
- [x] Owner approved the licence usage permissions; qualified legal review and final publication approval remain outstanding.

## Release status
**Not yet ready for sale.** The source project and sample integration exist, but the clean customer ZIP, clean-room installation test, final licence, support policy and checkout review must be completed before launch.
