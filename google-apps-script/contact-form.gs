/**
 * Infitnity "Contact Us" form -> Google Sheet.
 *
 * Setup (done once by the sheet owner):
 * 1. Open the sheet, then Extensions > Apps Script.
 * 2. Replace the editor contents with this file and click Save.
 * 3. Deploy > New deployment > type "Web app".
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Authorize when asked, then copy the Web app URL (ends in /exec).
 * 5. Put that URL in siteConfig.js (contactEndpoint) or in .env as
 *    VITE_CONTACT_ENDPOINT=<url>, then rebuild the site.
 *
 * After editing this script, use Deploy > Manage deployments > Edit >
 * New version, so the same URL keeps working.
 */

const SPREADSHEET_ID = '1BzDJy8m0VoDaEFrAD4ZKzEP0DY3BXOMZCl6hpef9XAA'
const SHEET_NAME = 'Contact Form'
const HEADERS = ['Submitted At', 'First Name', 'Last Name', 'Email', 'Phone', 'Message']

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const data = JSON.parse(e.postData.contents)
    const sheet = getSheet_()
    sheet.appendRow([
      new Date(),
      clean_(data.firstName),
      clean_(data.lastName),
      clean_(data.email),
      clean_(data.phone),
      clean_(data.message),
    ])
    return json_({ ok: true })
  } catch (error) {
    return json_({ ok: false, error: String(error) })
  } finally {
    lock.releaseLock()
  }
}

function getSheet_() {
  const book = SpreadsheetApp.openById(SPREADSHEET_ID)
  let sheet = book.getSheetByName(SHEET_NAME)
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME)
    sheet.appendRow(HEADERS)
    sheet.setFrozenRows(1)
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold')
  }
  return sheet
}

// Prevents values like "=IMPORTXML(...)" from being run as formulas.
function clean_(value) {
  const text = String(value == null ? '' : value).slice(0, 5000)
  return /^[=+\-@]/.test(text) ? "'" + text : text
}

function json_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  )
}
