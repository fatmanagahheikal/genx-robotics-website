// GenX registrations: paste this whole file into the Google Sheet's Apps Script (Extensions > Apps Script).
// Every registration sent by register.html is saved as a new row in the sheet "التسجيلات",
// and an email with the same data goes to the addresses below.

const EMAILS = "name@example.com"; // comma-separated addresses that get a copy
const SHEET_NAME = "التسجيلات";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000); // two parents registering at the same moment get two separate rows
  try {
    const data = JSON.parse(e.postData.contents);
    if (data._honey) return reply({ ok: true }); // filled by a bot, not a person

    const fields = Object.keys(data).filter((k) => k.charAt(0) !== "_");
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.setRightToLeft(true); }

    // header row: keeps the existing columns and adds any new field at the end
    const header = sh.getLastRow() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    fields.forEach((f) => { if (header.indexOf(f) === -1) header.push(f); });
    sh.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight("bold");
    sh.setFrozenRows(1);

    // phone numbers are kept as text, so the leading 0 isn't lost
    sh.appendRow(header.map((h) => {
      const v = h in data ? String(data[h]) : "";
      return /^\+?\d+$/.test(v) ? "'" + v : v;
    }));

    const rows = fields.map((f) => "<tr><th style='text-align:right;padding:6px 10px;background:#E4F3FF'>" + esc(f) +
      "</th><td style='padding:6px 10px'>" + esc(data[f]) + "</td></tr>").join("");
    const mail = {
      to: EMAILS,
      subject: data._subject || "تسجيل جديد في GenX",
      htmlBody: "<div dir='rtl' style='font-family:Tahoma,Arial,sans-serif'><table style='border-collapse:collapse'>" + rows +
        "</table><p><a href='" + ss.getUrl() + "'>افتح شيت التسجيلات</a></p></div>",
    };
    if (data._replyto) mail.replyTo = data._replyto;
    MailApp.sendEmail(mail);

    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Opening the web-app link in a browser shows this, which confirms the deployment works.
function doGet() {
  return reply({ ok: true, note: "GenX registrations endpoint is working" });
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function esc(v) {
  return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
