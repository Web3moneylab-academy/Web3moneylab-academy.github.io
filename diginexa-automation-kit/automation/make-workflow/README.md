# Make and Google Sheets workflow

Suggested scenario:
1. Receive a validated enquiry from the Cloudflare Worker webhook.
2. Normalize business name, customer name, phone, message and received timestamp.
3. Add a row to a dedicated Google Sheet.
4. Optionally send a business-owner notification.

Create a separate scenario and sheet for each client deployment. Do not paste webhook URLs into public website code. Keep sample/test records separate from live customer data.
