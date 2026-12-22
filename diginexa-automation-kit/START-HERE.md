# DigiNexa Automation Kit — Start Here

Welcome! This guide explains how to set up your own copy of the DigiNexa Automation Kit. You do not need to use the sample DigiNexa demo accounts or endpoints for your business.

## 1. What this kit does

The kit gives you a customizable business website with a product or service catalogue, contact details, and an enquiry form. With the optional automation setup, enquiries can pass securely through your own Cloudflare Worker to your own Make scenario and Google Sheet.

**This kit is an enquiry-intake starter, not a complete e-commerce or booking platform.** It does not include online payments, order processing, inventory management, delivery pricing, customer accounts, or order tracking.

The included business examples use fictional sample information. Replace it before publishing.

## 2. What you need

For the website:
- The kit files and a way to edit text files (a code editor or GitHub's web editor).
- A static website host, such as GitHub Pages or another host that serves HTML, CSS and JavaScript.
- Your business name, approved descriptions, contact details, catalogue, prices (if you choose to display them), and brand colours.

For automated enquiry delivery:
- Your own Cloudflare account, to host the secure Worker.
- Your own Make account, to receive and route enquiries.
- A Google account, to create and manage the destination Sheet.

You can publish the website without the automation by leaving the Worker URL blank and using the WhatsApp contact fallback. Third-party accounts, usage limits and charges are separate from the kit.

## 3. Make a separate copy

1. Download or copy the product package into a new folder for your business.
2. Keep the original product package unchanged as your clean master copy.
3. Work only in your business copy.
4. Do not reuse another business's Worker, Make scenario, webhook, spreadsheet, customer records or credentials.

The public DigiNexa demonstration endpoint is for the sample demo only. It is not your private production endpoint.

## 4. Customize the website

Open `website/config.js` and update the `window.BUSINESS_CONFIG` values:

- `name`: your business name.
- `category`: the business category.
- `tagline`: a short, accurate description.
- `currency`: for example, `NGN`.
- `phone`, `whatsapp`, and `email`: your approved business contact details.
- `location`: your business location.
- `primaryColor` and `accentColor`: your brand colours.
- `products`: replace the sample catalogue with your actual products or services.

Use a WhatsApp number in international format without a plus sign in the `whatsapp` value (for example, `2348012345678`). Check all contact details and catalogue information carefully.

Leave `workerUrl` empty until you have deployed and tested your own Worker. Never put a Make webhook URL, API key, password, or other secret in this file or any browser-facing code.

## 5. Publish the website

1. Upload your customized website files to your chosen static host.
2. Follow that host's instructions to publish the site.
3. Open the public website on a phone and computer if available.
4. Check every section, link, catalogue item, phone number and WhatsApp link.
5. Copy the exact website origin (scheme and domain only, with no page path and no trailing slash). You will use it for the Worker origin setting.

Do not advertise the site until placeholder text, sample prices and sample business details have been replaced.

## 6. Set up your own enquiry automation

### A. Create a Make scenario

1. In Make, create a new scenario for this business.
2. Add a **Webhooks → Custom webhook** trigger and create a new webhook.
3. Copy the webhook URL and keep it private. Do not add it to the website code or a public repository.
4. Add a Google Sheets module to add a row to a spreadsheet you control.
5. Create a dedicated sheet with columns for received date/time, business, category, customer name, phone and enquiry message.
6. Map the incoming webhook fields to the matching columns.
7. Save the scenario. Run a test and confirm the webhook can be received and a row can be added.

Make's module labels and interface may change. Confirm the actual fields received by your webhook before mapping them.

### B. Create a Cloudflare Worker

1. In Cloudflare, create a **new, dedicated Worker** for this business.
2. Open the kit's `automation/worker/worker.js` and copy its contents into the Worker editor.
3. In the Worker settings, open **Variables and Secrets**.
4. Add a secret named `MAKE_WEBHOOK_URL` and paste your private Make custom webhook URL as its value.
5. Add a plain-text variable named `ALLOWED_ORIGIN` and set it to the exact public website origin from section 5 (for example, `https://your-business.example`, with no trailing slash).
6. Save and deploy the Worker.
7. Copy the public Worker URL shown by Cloudflare.

Keep the Make URL as a Worker secret. Never publish it in GitHub, HTML, JavaScript, screenshots, support messages or the website configuration.

### C. Connect the website to the Worker

1. Open your business copy of `website/config.js`.
2. Set `workerUrl` to the public URL of your Cloudflare Worker.
3. Save and publish the updated website.
4. Submit a test enquiry from the public website.

The browser should call your Worker. The Worker should forward the enquiry to your Make webhook, and Make should add the row to your Google Sheet.

If you do not want automated delivery, leave `workerUrl` blank and use the WhatsApp fallback instead.

## 7. Test before launch

Use fictional test details first. Confirm all of the following:

- The website loads correctly on a mobile phone.
- The catalogue and contact information are accurate.
- The enquiry form validates required fields.
- A test enquiry produces a clear success or failure message.
- The Make scenario completes successfully.
- Exactly one expected test row appears in the correct Google Sheet.
- A blocked or invalid request does not expose private configuration.
- The WhatsApp fallback works if automation is not configured.

Delete or clearly mark test rows before using the sheet for real enquiries. Do not assume an enquiry was delivered just because a form was submitted; verify the Make execution and destination sheet.

## 8. Privacy and security

- Collect only information needed to respond to an enquiry.
- Do not request passwords, payment-card details, bank login details, identity documents or other sensitive information through this form.
- Publish an appropriate privacy notice explaining what information is collected, why it is collected, who receives it, and how long it is retained.
- Restrict access to Cloudflare, Make and Google accounts and enable strong account security.
- Use separate credentials, Worker secrets, Make scenarios and destination sheets for each client.
- Never commit secrets or private customer data to a public repository.
- Review your legal, privacy and data-retention obligations before accepting real customer information.

## 9. Important limitations and responsibilities

You are responsible for your hosting, Cloudflare, Make and Google accounts; their configuration, access controls, usage limits and any fees; the accuracy of your website content; and your customer privacy practices.

The kit does not guarantee uninterrupted operation or replace testing, monitoring, backups or a security review. It does not provide managed hosting or ongoing automation monitoring unless separately agreed in writing.

Online payments, order processing, inventory, delivery pricing, customer accounts and order tracking are not included.

## 10. Getting help

Use the included files in `documentation/` for detailed installation, configuration, customization, testing and client handover guidance.

For DigiNexa Automation Kit product support, email **digitalsolutionsdiginexa@gmail.com**. Support hours are Monday–Saturday, 9:00 AM–5:00 PM West Africa Time (WAT). Email support is included for 14 calendar days after purchase, with a first-response target of within two business days. This is a response target, not a guaranteed resolution time.

For refund requests, email **Agbonmiewalen@gmail.com** and include your order reference. Refund eligibility and handling are subject to the final published refund policy, applicable consumer-protection law and the sales platform's rules. Do not rely on contact details copied from the fictional demos.

---

**Before going live:** replace all sample content, use your own accounts and endpoints, test the complete enquiry route, publish your privacy notice, and confirm that the business owner has approved the website and data flow.
