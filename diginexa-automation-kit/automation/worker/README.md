# Secure Worker setup

Deploy a Cloudflare Worker as the public endpoint for the website. Store the Make webhook URL as a Worker secret named `MAKE_WEBHOOK_URL`; never expose it in website files or GitHub.

The Worker should:
1. Accept POST requests only (plus OPTIONS preflight).
2. Validate the allowed website origin.
3. Enforce a small request-body limit.
4. Validate required fields and lengths.
5. Forward validated JSON to the Make webhook using the secret.
6. Return a generic success/error response without leaking the secret or upstream response.

Set the website's `workerUrl` to the deployed Worker URL. Add the exact production website origin to the Worker allowlist before launch. This folder is setup guidance; a production Worker implementation and end-to-end test are still required.
