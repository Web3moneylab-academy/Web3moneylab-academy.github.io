# DigiNexa Automation Kit — Demo

This folder contains a fictional restaurant demonstration using the shared website assets in `website/`.

## Open the demo

After GitHub Pages has published the repository, visit:

`https://web3moneylab-academy.github.io/diginexa-automation-kit/demo/restaurant/`

If the repository's Pages configuration uses a different base URL, use that published site address with the path above.

## What to test

1. Confirm the page loads on a mobile phone and desktop.
2. Check the navigation links and section scrolling.
3. Confirm all four sample menu items appear.
4. Select **Enquire about this** on a menu item. The contact form should be filled with that item.
5. Enter test details and submit. Because this demo has no WhatsApp number and no Worker URL, it should show the safe contact fallback rather than transmit data.
6. Check that the layout remains readable at narrow mobile widths.

## Safety and scope

- Savanna Kitchen is fictional. All menu items and prices are illustrative.
- No live ordering, payment, inventory or enquiry delivery is connected.
- Do not add a real Make webhook URL or secrets to this folder.
- The demo reuses shared files; changes to `website/style.css` or `website/script.js` affect the demo too.
- This demo does not modify the Academy homepage or the separate Savanna Bites project.
