# Connect the contact form to Google Sheets (5 minutes)

The React app POSTs the form to a **Google Apps Script Web App**, which appends a row to your Sheet.
No server, no API keys, free.

1. Create a new Google Sheet (e.g. "SourceControl Contacts").
2. In the Sheet: **Extensions → Apps Script**. Delete the sample code and paste all of `Code.gs` from this folder.
3. (Optional) set `NOTIFY_EMAIL` at the top to also receive an email per submission.
4. Click **Deploy → New deployment → ⚙ Select type: Web app**
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
   - Click **Deploy**, approve the permissions prompt (Advanced → Go to project).
5. Copy the **Web app URL** (ends in `/exec`).
6. In the project root: `cp .env.example .env` and set
   ```
   VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/XXXXXXXX/exec
   ```
7. Restart `npm run dev` (or rebuild with `npm run build`). Submit the form — a row appears in the `Contacts` tab.

**Check the deployment:** open the `/exec` URL in a browser. You should see `{"ok":true,"service":"SourceControl contact form",...}`.

**Changed the script later?** Use **Deploy → Manage deployments → ✏ Edit → Version: New version**. The URL stays the same.

Note: browsers can't read Apps Script's response (no CORS headers), so the site treats a completed request as success. Server-side
validation still runs in `Code.gs`; check the Sheet or **Executions** in Apps Script if a row is missing.
