# Choosing a business template

The shared website reads business details from `website/config.js`. The examples in `business-templates/` provide starting configurations for restaurants, bakeries, cafés and general service businesses.

To use one, copy its configuration object into `website/config.js`, then replace every sample name, phone number, WhatsApp number, location, product and description.

Keep `workerUrl` blank while testing WhatsApp hand-off. Once the Cloudflare Worker is configured and tested, put only its public URL in `workerUrl`. Never put the Make webhook URL there.

All example products and prices are placeholders, not real offers.
