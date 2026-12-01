/**
 * SourceControl contact form → Google Sheet
 *
 * Paste this whole file into a Google Apps Script project (see README.md in this folder),
 * deploy it as a Web App, and put the /exec URL in .env as VITE_GOOGLE_SCRIPT_URL.
 */

// ====== CONFIG ======
var SHEET_NAME = 'Contacts';          // tab name (created automatically)
var NOTIFY_EMAIL = '';                // optional: e.g. 'hello@sourcecontrol.ai' to get an email per submission
var SPREADSHEET_ID = '';              // leave empty if this script was created from the Sheet (Extensions → Apps Script)

var HEADERS = ['Submitted At', 'First Name', 'Last Name', 'Work Email', 'Company', 'Phone', 'Role', 'Topic', 'Message', 'Consent', 'Page'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // avoid two simultaneous submissions overwriting each other
    var data = JSON.parse(e.postData.contents);

    // Server-side validation (never trust the browser alone)
    var required = ['firstName', 'lastName', 'email', 'company', 'phone', 'role', 'topic'];
    for (var i = 0; i < required.length; i++) {
      if (!data[required[i]] || String(data[required[i]]).trim() === '') {
        return json({ ok: false, error: 'Missing field: ' + required[i] });
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) return json({ ok: false, error: 'Invalid email' });

    var sheet = getSheet();
    sheet.appendRow([
      new Date(),
      safe(data.firstName), safe(data.lastName), safe(data.email), safe(data.company),
      safe(data.phone), safe(data.role), safe(data.topic), safe(data.message), safe(data.consent), safe(data.page),
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: 'New SourceControl enquiry — ' + data.firstName + ' ' + data.lastName + ' (' + data.company + ')',
        body: 'Topic: ' + data.topic + '\nRole: ' + data.role + '\nEmail: ' + data.email + '\nPhone: ' + data.phone + '\n\n' + (data.message || '(no message)'),
      });
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Visiting the /exec URL in a browser should show this, so you can confirm the deployment works.
function doGet() {
  return json({ ok: true, service: 'SourceControl contact form', time: new Date().toISOString() });
}

function getSheet() {
  var ss = SPREADSHEET_ID ? SpreadsheetApp.openById(SPREADSHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#0b1530').setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Stops spreadsheet formula injection: a value like "=HYPERLINK(...)" is stored as plain text.
function safe(v) {
  var s = v == null ? '' : String(v).slice(0, 2000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
