# Testing checklist

## Website and demo checks completed
- [x] Restaurant demo loads on GitHub Pages.
- [x] Restaurant product selection fills the enquiry message.
- [x] Restaurant required-field validation blocks an empty form.
- [x] Restaurant demo displays its safe no-delivery fallback.
- [x] Bakery demo loads and product selection fills the enquiry message.
- [x] Café demo loads and product selection fills the enquiry message.
- [x] General-business demo loads and product selection fills the enquiry message.

## Sample integration checks completed
- [x] Restaurant demo submitted an enquiry to the Cloudflare Worker.
- [x] Worker forwarded the enquiry to the dedicated Make webhook.
- [x] Make received and accepted the webhook delivery.
- [x] Make execution completed successfully with no module errors.
- [x] Google Sheets add-row module completed successfully.
- [x] Confirmed one test row was written to the dedicated `Enquiries` sheet at `A2:F2`, with six columns populated.

The integration test used fictional demo-business details and a dedicated test spreadsheet. This proves the current sample pipeline works; it does not mean a new customer's installation is already configured or production-approved.

## Before each real business launch
- [ ] Check layout on a range of Android, iPhone and desktop screen sizes.
- [ ] Replace all sample business details, catalogue entries and placeholder prices.
- [ ] Confirm the real WhatsApp number and prefilled message.
- [ ] Deploy or configure a dedicated Cloudflare Worker for that business.
- [ ] Set the exact website origin in the Worker CORS allowlist.
- [ ] Confirm the Worker rejects disallowed origins and oversized/invalid requests.
- [ ] Store secrets only in Cloudflare Worker secrets; never in browser-side files.
- [ ] Create a dedicated Make scenario and connect the client's own accounts.
- [ ] Create or select the correct client-owned Google Sheet and map its columns.
- [ ] Submit a client-specific test enquiry and verify the Make execution and exact spreadsheet row.
- [ ] Test network failure and upstream failure; confirm the user-facing fallback is accurate.
- [ ] Review privacy notice, consent and data-retention arrangements with the business.
- [ ] Remove test data and obtain client approval before going live.

Do not describe a client installation as live until its applicable checks have passed. Do not claim online payment, order processing, inventory, delivery pricing or order tracking; these features are outside the current starter kit.
