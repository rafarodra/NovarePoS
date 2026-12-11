# NovarePoS

A simple point of sale (PoS) app for a small holiday stand selling hot chocolate and candies. It runs in the browser and installs on Android as an app (PWA). No server, no account, works offline.

Live: https://rafarodra.github.io/NovarePoS/

## Features

### Sell
- Each product is a large button with its emoji, name and price.
- Tap a product to add it to the sale. Tap again to add more. A badge shows the quantity.
- The sale list lets you raise or lower each quantity with + and −.
- The total updates as you tap.
- Enter the money received by typing it or tapping quick buttons: 500, 1k, 2k, 5k, 10k, 20k.
  - The quick buttons add up. Tapping 1k three times gives ₡3,000.
  - "Exact" sets the amount to the total.
  - The ✕ button next to the amount clears only the amount.
- Choose the payment type: 💵 Cash or 📲 SINPE (Costa Rican bank transfer). There is no default: the sale cannot be completed until one is picked.
  - SINPE sales are for the exact total, with no money-received step and no change.
  - Each sale saves its payment type. Reports show it on every sale. Sales saved before this feature count as cash.
- For cash, the app shows the change to give back, or how much money is still missing.
- "Complete sale" needs a payment type. For cash, the money received must be above 0 and cover the total (paying the exact total is allowed). SINPE needs no amount. A completed sale is saved and shows the change.
- "Clear All" empties the current sale (items and amount). It never deletes products.

### Starting balance
- Set the money in the till at the start of each day. The Sell screen has a 💰 button at the top for today. It is yellow until the balance is set.
- The starting balance screen has the same quick buttons as a sale (500 to 20k, they add up), an "Exact amount" button to type any amount, and ✕ to clear.
- Reports show, for the chosen day: starting balance, plus cash sales, equals cash in till. SINPE sales are listed apart because that money goes to the bank, not the till.
- The cash in till counts the cash sales of all users, even when the user filter is on.
- Any user can set or change the balance of any day.
- End-of-day cash count: in Reports, tap "Count cash" and enter the cash counted in the till (quick buttons add up). The app shows "Matches", "Over" or "Short" against the expected cash in till. Counts are saved per day with the user's name and are included in backups. Backups also include the starting balances.

### Products (inventory)
- Add a product with an emoji, name and price.
- Edit or delete a product.
- Deleting a product keeps its past sales in the reports.

### Reports
- Pick any day (default: today).
- Totals for the day: number of sales, units sold and money earned.
- Bar chart per product with units and money, sorted by money. The best seller gets a 🏆.
- List of the day's sales with time, items and the user who sold. A user filter shows one person or everyone.
- A sale made by mistake can be removed.

### Users and sign-in
- Sign in with a user ID and a code (4 or more characters).
- The first time the app opens, you create the first user. That user is the admin.
- The admin can add users, change anyone's code and delete users. Every user can change their own code.
- Sales are shared. All users on the phone see the same sales in Reports.
- Each sale records who made it. Reports show the seller and can filter by user.
- A sale can be removed by the admin or by the user who made it.
- The product list is shared. Any user can add, edit or delete products.
- Codes are stored as salted hashes (PBKDF2), never as plain text.
- After 5 wrong tries, sign-in waits 30 seconds.
- The app asks for sign-in again when it is closed and reopened. "Sign out" is in the top bar.
- This is a lock for casual use. It runs on the phone, so it does not stop someone who has the phone and technical skill. If the admin forgets the code, the only fix is clearing the site data, which erases everything.

### Backup
- The admin can export a backup file (`novarepos-backup-YYYY-MM-DD.json`) from the Users tab. It holds users (with scrambled codes), products and sales.
- The admin can import a backup in two ways: Merge (keep current data, add what is missing) or Replace everything.
- On a new phone with no users, the first screen has "Restore from a backup file".
- The Users tab shows the date of the last export.
- Backup reminder (admin only): a yellow banner shows when there are sales after the last export and the last export is over 24 hours old or never done. "Export now" saves a backup. "Later" hides the banner for 4 hours.
- Keep the file private. It contains the scrambled codes.

### General
- Look: warm "cozy cocoa" design with a different pastel color per product, large touch targets, tap animation, a short vibration on add, and a success screen after each sale.
- Dark mode follows the phone setting. Animations stop if the phone asks for reduced motion.
- English and Spanish. Use the ES / EN button in the top bar.
- Currency is Costa Rican colones (₡).
- Works offline after the first load.
- Data is stored on the device only (browser `localStorage`). Nothing is sent anywhere.

## Install on Android
1. Open the live link in Chrome.
2. Menu (⋮), then "Install app" or "Add to Home screen".
3. Open it once with internet. After that it works offline.

## Limits
- Data lives on one phone. Clearing Chrome's site data or losing the phone erases the history. Export a backup regularly.
- Sales are not linked between devices.
- Users are local to each phone. They are not shared between devices.
- No stock counts, discounts or receipts.

## Files
| File | Purpose |
|---|---|
| `index.html` | Page layout and styles |
| `app.js` | All app logic |
| `sw.js` | Service worker for offline use |
| `manifest.json` | Install details (name, icons, colors) |
| `icon-192.png`, `icon-512.png` | App icons |

## Run locally
```
python3 -m http.server 8080 --bind 127.0.0.1
```
Open http://127.0.0.1:8080.

## Deploy
The site is served by GitHub Pages from the `main` branch. Push to `main` and it updates in about a minute.
The app checks for a new version each time it opens and reloads itself when one is found. When you release a change, raise the version in `sw.js` (cache name) and in `app.js` (`VERSION`). The version shows at the bottom of the Users tab.
