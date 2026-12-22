# Testing checklist

## Demo checks completed
- [x] Restaurant demo loads on GitHub Pages.
- [x] Restaurant product selection fills the enquiry message.
- [x] Restaurant required-field validation blocks an empty form.
- [x] Restaurant demo displays its safe no-delivery fallback.
- [x] Bakery demo loads and product selection fills the enquiry message.
- [x] Café demo loads and product selection fills the enquiry message.
- [x] General-business demo loads and product selection fills the enquiry message.

These are manual browser checks of sample demos. They do not prove that live enquiry delivery, WhatsApp hand-off or payment processing works.

## Before a real business launch
- [ ] Check layout on a range of Android, iPhone and desktop screen sizes.
- [ ] Replace all sample business details and catalogue entries.
- [ ] Confirm the real WhatsApp number and prefilled message.
- [ ] Deploy a dedicated Cloudflare Worker for the business.
- [ ] Confirm the Worker rejects disallowed origins and oversized/invalid requests.
- [ ] Confirm secrets are stored only in Cloudflare Worker secrets.
- [ ] Connect a dedicated Make scenario and submit a test enquiry.
- [ ] Verify the Make execution and expected row in the correct Google Sheet.
- [ ] Test network failure, upstream failure and user-facing fallback.
- [ ] Review privacy, consent and data-retention wording.
- [ ] Remove test data and confirm client approval before going live.

Do not package or publish as a finished commercial product until every applicable release check passes.
