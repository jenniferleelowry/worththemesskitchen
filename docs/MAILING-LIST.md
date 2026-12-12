# Mailing list signup

The Kitchen popup follows Money Well Studio's timing: 10 seconds or 40% scroll, whichever comes first. Closing dismisses automatic prompts for 30 days. Explicit Subscribe links always open it. A confirmed signup suppresses future automatic prompts on that browser. Browser storage restrictions do not break signup.

First name is optional; email and recipe-update consent are required. Signup data is stored only in a private Google Sheet. No subscriber data belongs in this repository. Money Well Studio's endpoint and list are not reused.

## Google setup

1. Private Google Sheet: https://docs.google.com/spreadsheets/d/1n68_fV98tHlv8ELy5L5JCoV0X4MVuOOCfWvrsjX4hGA/edit
2. Apps Script project: https://script.google.com/home/projects/1L9Hwl24-BgDm1nkXf5c-KLt1o1RUElqJ0QQLRH60LMVR_MJiUuDD1DPV/edit
3. Save `integrations/google-apps-script/Code.gs` into Code.gs. Set the project's script property `SPREADSHEET_ID` to the ID in the Sheet URL.
4. Run `setup` once and authorize the project to edit the sheet. Keep the sheet restricted; do not publish it or enable public link access.
5. Deploy as a Web app: execute as the owner; allow anyone to submit. This exposes the signup receiver, not the sheet or subscriber list. Google may require owner authorization.
6. Copy the deployment `/exec` URL into `PUBLIC_NEWSLETTER_ENDPOINT` in `.env.local` for local testing, and the GitHub repository Actions variable of that name for hosted builds. Restart the local server and rebuild/redeploy after changing it.
7. Submit a clearly labeled test signup and verify exactly one private sheet row. Repeat to verify duplicate protection. Delete the test row after review if desired.

## Save acknowledgment

A hidden form posts to the Google Apps Script deployment; its HTML response sends a minimal success/failure acknowledgment to the originating page. The browser checks the Google response origin and a random request ID. It shows success and remembers the subscription only after a save acknowledgment. Timeout and server failure remain errors; `no-cors` opaque responses are not treated as success.

The receiver validates email, consent, permitted page origin, length limits and a honeypot. A lock prevents concurrent duplicate rows. Unsubscribed existing rows may be reactivated only by a valid new consented signup. Spreadsheet formula prefixes are escaped. The endpoint never lists, exports or logs subscribers. The public origin list is not authentication or a full anti-bot service; monitor Apps Script quotas and add abuse controls if needed.

## Status

Activated December 12, 2026. Apps Script setup and authorization completed; Web App Version 1 is deployed. `content/newsletter.json` holds the public endpoint; an environment or GitHub Actions variable may override it. A browser signup was saved to the private sheet and received a success acknowledgment. Repeating the signup created no duplicate. The synthetic test row was cleared after verification. This stores signups; it does not send bulk newsletters or provide automated unsubscribe emails. List removal is currently manual.

Run `node scripts/check-newsletter.mjs` for receiver contract tests, plus `npm run build` and `npm run check:parity` for site checks.
