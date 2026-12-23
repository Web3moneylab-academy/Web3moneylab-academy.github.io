# DigiNexa Automation Kit — Customer Testing Guide

Use this guide after customizing your website and before accepting real enquiries. Test with fictional details first.

## 1. Website checks

- Open the website on a mobile phone and a desktop-sized screen.
- Confirm the business name, description, contact details, location and brand colours are correct.
- Check every navigation link, phone link and WhatsApp link.
- Confirm all catalogue items, descriptions and displayed prices are accurate.
- Make sure no fictional sample business details or placeholder text remain.
- Submit the enquiry form with required fields empty and confirm validation appears.
- Submit a test enquiry with fictional customer details and confirm the form gives an understandable result.

## 2. WhatsApp fallback

If you are not using automated enquiry delivery, leave `workerUrl` blank in `website/config.js`.

- Confirm the WhatsApp button opens the correct business number.
- Confirm the prefilled message is readable and contains the intended product or service enquiry.
- Test on a device with WhatsApp installed.

## 3. Automated enquiry checks

Only complete this section after you have configured your own Cloudflare Worker, Make scenario and Google Sheet.

- Confirm the Worker is deployed to your own Cloudflare account.
- Confirm the Make webhook URL is stored only as the Worker secret `MAKE_WEBHOOK_URL`.
- Confirm `ALLOWED_ORIGIN` exactly matches your public website origin.
- Confirm `workerUrl` contains your own Worker URL, never the Make webhook URL.
- Submit one fictional test enquiry from your public website.
- Check the Worker response and the corresponding Make execution.
- Confirm exactly one row appears in the intended Google Sheet and that each value is in the correct column.
- Confirm the enquiry was not sent to another business's sheet or workflow.
- Test an invalid request and a disallowed website origin; they should not be accepted as valid enquiries.
- Test an upstream failure or temporary network problem and confirm the website does not falsely claim the enquiry was delivered.

## 4. Privacy and operational checks

- Publish a privacy notice that explains what information is collected, why it is collected, who receives it and how long it is retained.
- Collect only the information needed to respond to an enquiry.
- Do not ask customers to submit passwords, payment-card data, bank login information, identity documents or other sensitive information through the form.
- Restrict access to the Cloudflare, Make and Google accounts and destination spreadsheet.
- Confirm the business has a process for responding to enquiries and handling deletion or retention requests where required.
- Remove or clearly label test records before using the spreadsheet for real enquiries.

## 5. Sign-off before launch

Do not launch until the business owner has checked the website, approved its content and privacy notice, confirmed the enquiry destination, and reviewed the complete test results.

This kit is an enquiry-intake starter. It does not provide online payments, order processing, inventory management, delivery pricing, customer accounts or order tracking. Testing the sample workflow does not mean your own installation is configured or approved.

Record your website version, test date, test result and the person who approved launch. Keep credentials, webhook URLs and private customer information out of this record.
