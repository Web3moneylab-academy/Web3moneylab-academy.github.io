# DigiNexa Customer Package — Build Manifest

**Status: package scope prepared; distributable ZIP not yet created or approved for sale.**

This manifest defines the clean customer download. It is intentionally separate from the public product website and the internal development repository.

## Include in the customer ZIP

- `README.md`
- `START-HERE.md`
- `website/` — shared website template, stylesheet, browser script and default configuration
- `automation/worker/worker.js` and its setup README
- `automation/make-workflow/README.md`
- `business-templates/` — README plus restaurant, bakery, café and general-business configuration examples
- `documentation/INSTALLATION.md`
- `documentation/CUSTOMIZATION.md`
- `documentation/CONFIGURATION.md`
- `documentation/CLIENT-SETUP-CHECKLIST.md` — reusable per-client handover and approval checklist
- `documentation/TESTING-GUIDE.md` — customer-facing pre-launch test procedure

The approved support contact, hours, support period and first-response target are already documented in `START-HERE.md`. The separate support/update policy draft is not included.

## Exclude from the customer ZIP

- `sales-page/` — public marketing page, not part of the product download
- `demo/` — public fictional demonstrations; link to them from the sales page instead
- `documentation/PRODUCT-LISTING-DRAFT.md`
- `documentation/CUSTOMER-LICENCE-DRAFT.md`
- `documentation/REFUND-POLICY-DRAFT.md`
- `documentation/SUPPORT-AND-UPDATES-POLICY-DRAFT.md`
- `documentation/CLEAN-PACKAGE-CHECKLIST.md`
- `documentation/TESTING.md` — internal verification record, not customer-facing instructions
- Any credentials, webhook URLs, secrets, customer records, internal spreadsheet IDs or test account details

## Packaging and release checks

1. Copy only the included paths into a new folder named `DigiNexa-Automation-Kit`.
2. Confirm `website/config.js` has an empty `workerUrl` and contains only fictional placeholder business details.
3. Confirm no Make webhook URL, API key, password, private customer data or internal endpoint is present anywhere in the package.
4. Confirm the Worker reads `env.MAKE_WEBHOOK_URL`; the actual secret is configured by each customer in their own Cloudflare account.
5. Open `website/index.html` locally and test page layout, navigation, catalogue prefill, required-field validation and WhatsApp fallback using dummy values.
6. Test the Worker separately with a customer's own test Worker, Make webhook and Sheet. Never include DigiNexa's internal test endpoint or credentials.
7. Check every relative file path after extraction.
8. Create the ZIP from the clean folder, extract it into a second empty folder, and repeat the basic website tests.
9. Add the final legally reviewed and owner-approved customer licence and final published support/refund terms before distribution. Do not include draft policy documents.
10. Record the ZIP filename, version, build date and checksum in the release record.

## Release blockers

- The owner has approved the customer licence's own-business/client-project permissions and prohibition on resale/redistribution of the original kit. The licence remains a draft pending qualified legal review and final publication approval.
- The refund policy remains a draft and requires final owner approval, platform review and legal review.
- The limited update commitment has been approved: minor bug fixes and documentation corrections may be provided when released; no fixed schedule, lifetime updates or new-feature entitlement.
- Final refund/cancellation wording remains subject to owner, sales-platform and legal review. The customer ZIP must not contain the internal refund-policy draft.
- A clean extracted ZIP has not yet been independently tested.

Do not describe the package as sale-ready until every release blocker is resolved and the extracted ZIP passes testing.
