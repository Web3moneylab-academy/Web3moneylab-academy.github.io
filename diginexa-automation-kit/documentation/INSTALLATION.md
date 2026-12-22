# Installation guide

1. Copy the `website` folder for a new client.
2. Edit `config.js` with the client's business name, category, contact details, catalogue and brand colours.
3. Deploy a Cloudflare Worker and store the Make webhook URL as a Worker secret.
4. Add the website origin to the Worker CORS allowlist.
5. Set `workerUrl` in `config.js` to the Worker URL (never the Make URL).
6. Deploy the website to its hosting provider.
7. Submit a test enquiry and confirm it reaches the intended Make scenario and Google Sheet.

Do not launch with placeholder contact information or untested payment/order claims.
