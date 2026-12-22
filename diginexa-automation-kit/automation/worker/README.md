# Secure Cloudflare Worker setup

The `worker.js` starter validates enquiries and forwards them to Make without exposing the Make webhook URL in browser code.

## Configure in Cloudflare
1. Create a dedicated Worker for this product/client deployment.
2. Paste the contents of `worker.js` into the Worker editor and deploy.
3. In Worker Settings → Variables and Secrets, add:
   - Secret: `MAKE_WEBHOOK_URL` — the private Make custom webhook URL.
   - Variable: `ALLOWED_ORIGIN` — the exact website origin, e.g. `https://your-business.pages.dev` (no trailing slash).
4. Redeploy if Cloudflare asks you to.
5. Copy the Worker URL into `workerUrl` in `website/config.js`.

## Behaviour and testing
The Worker accepts POST/OPTIONS, checks the exact allowed origin, requires JSON, enforces a 16 KB body limit, validates required fields and sends normalized data to Make. It returns generic errors and does not reveal the webhook URL or upstream response.

Test allowed origin, blocked origin, malformed JSON, oversized request, successful forwarding and Make outage before launch. Use a separate Worker and Make webhook per client unless you deliberately implement a secure multi-tenant design. Never commit secrets to GitHub.

This is a starter implementation. Review privacy, retention and operational requirements before production use.
