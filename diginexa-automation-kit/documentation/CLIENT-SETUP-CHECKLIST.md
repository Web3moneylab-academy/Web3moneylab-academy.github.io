# First customer installation checklist

Use one copy of this checklist for each business. Complete it with the business owner before configuring or publishing their website.

## 1. Business information
- Business name:
- Business type:
- Business address or service area:
- Public phone:
- WhatsApp number (with country code):
- Public email:
- Website domain or preferred hosting:
- Business owner / installation contact:

## 2. Website content supplied and approved
- [ ] Logo or approved text-based brand name
- [ ] Brand colours
- [ ] Short business description
- [ ] About section
- [ ] Product/service names and descriptions
- [ ] Prices and currency, if the business wants them displayed
- [ ] Product/service images the business has permission to use
- [ ] Opening hours or availability wording
- [ ] Contact details checked by the business owner
- [ ] All content and prices approved by the business owner

## 3. Enquiry handling
- [ ] Confirm what information the form should collect.
- [ ] Confirm who receives enquiries and how quickly they will respond.
- [ ] Confirm whether the business wants WhatsApp hand-off, automated spreadsheet logging, or both.
- [ ] Confirm the exact customer-facing success and failure messages.
- [ ] Agree who can access the enquiry spreadsheet and how long records are retained.

## 4. Dedicated automation setup
- [ ] Create/configure a dedicated Cloudflare Worker for this business.
- [ ] Save the Make webhook URL only as a Cloudflare Worker secret.
- [ ] Set the exact website origin in the Worker allowlist.
- [ ] Set the public Worker URL in the website configuration.
- [ ] Create a dedicated Make scenario.
- [ ] Connect the business-approved Google account.
- [ ] Create or select a dedicated Google Sheet and confirm its owner/access permissions.
- [ ] Map the enquiry fields to the correct columns.
- [ ] Activate the scenario only after configuration and owner approval.
- [ ] Submit a test enquiry and confirm the row appears in the correct sheet.

## 5. Privacy and approval
- [ ] Provide a clear privacy notice explaining what information is collected and why.
- [ ] Confirm the business has an appropriate lawful basis/consent process for its use.
- [ ] Confirm access controls and data-retention/deletion arrangements.
- [ ] Obtain written approval of website content and enquiry workflow.
- [ ] Remove test submissions before launch, unless the business explicitly wants to retain them.
- [ ] Record launch date and the person who approved it.

## 6. Handover
- [ ] Show the owner how to open and use the enquiry spreadsheet.
- [ ] Explain that the current kit handles enquiries, not payments or confirmed orders.
- [ ] Explain how to contact Digital Solutions for changes or support.
- [ ] Confirm the owner has access to the accounts and assets they own.

## Security reminders
- Never ask the client to send passwords in chat, email or this checklist.
- Never place Make webhook URLs, API tokens or passwords in website JavaScript or public GitHub files.
- Use separate credentials and automation resources for each client.
- Do not promise payment processing, inventory management, delivery pricing or order tracking; those features are not included in the current kit.
