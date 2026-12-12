/** Worth the Mess Kitchen signup receiver. No subscriber-read endpoint. */
const HEADERS = ['Signed up at', 'First name', 'Email', 'Source page', 'Consent', 'Status', 'Request ID'];
const ALLOWED_ORIGINS = ['https://worththemesskitchen.com', 'https://www.worththemesskitchen.com', 'https://jenniferleelowry.github.io', 'http://127.0.0.1:4321', 'http://localhost:4321'];

function setup() {
  // Set SPREADSHEET_ID in Project Settings > Script properties first.
  const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!id) throw new Error('Set SPREADSHEET_ID before running setup.');
  const book = SpreadsheetApp.openById(id);
  book.setSpreadsheetTimeZone('America/New_York');
  const sheet = book.getSheetByName('Signups') || book.insertSheet('Signups');
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  if (sheet.getRange(1,1,1,HEADERS.length).getValues()[0].join('|') !== HEADERS.join('|')) throw new Error('Unexpected sheet headers.');
  sheet.setFrozenRows(1);
  sheet.getRange(1,1,1,HEADERS.length).setBackground('#486147').setFontColor('#ffffff').setFontWeight('bold');
  sheet.getRange('B:G').setNumberFormat('@');
  sheet.setColumnWidth(1,180);sheet.setColumnWidth(2,140);sheet.setColumnWidth(3,260);sheet.setColumnWidth(4,360);sheet.setColumnWidths(5,2,140);sheet.setColumnWidth(7,280);
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({service:'Worth the Mess Kitchen signup',ready:Boolean(PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID'))})).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const p = e && e.parameter || {};
  const requestId = /^[a-f0-9-]{36}$/i.test(p.requestId || '') ? p.requestId : '';
  const origin = ALLOWED_ORIGINS.indexOf(p.origin) >= 0 ? p.origin : '';
  let ok = false;
  if (!requestId || !origin) return reply_(false, requestId, origin);
  const email = String(p.email || '').trim().toLowerCase();
  const name = String(p.firstName || '').trim();
  if (p.website || p.consent !== 'true' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length>254 || name.length>80) return reply_(false,requestId,origin);
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
    if (!id) throw new Error('Signup storage is not configured.');
    const sheet = SpreadsheetApp.openById(id).getSheetByName('Signups');
    if (!sheet || sheet.getRange(1,1,1,HEADERS.length).getValues()[0].join('|') !== HEADERS.join('|')) throw new Error('Run setup first.');
    const found = sheet.getLastRow()>1 ? sheet.getRange(2,3,sheet.getLastRow()-1,1).createTextFinder(email).matchEntireCell(true).matchCase(false).findNext() : null;
    const row = [new Date(),safeText_(name),safeText_(email),safeText_(String(p.source||'').slice(0,500)), 'Recipe updates — consent given', 'Subscribed', requestId];
    if (!found) sheet.appendRow(row);
    else if (sheet.getRange(found.getRow(),6).getValue() !== 'Subscribed') sheet.getRange(found.getRow(),1,1,HEADERS.length).setValues([row]);
    SpreadsheetApp.flush();
    ok = true;
  } catch (error) {
    // Do not log email addresses or names.
    console.error('Signup save failed. Check storage setup and permissions.');
  } finally {if(lock.hasLock())lock.releaseLock();}
  return reply_(ok,requestId,origin);
}
function safeText_(value){return /^[=+\-@\t\r]/.test(value)?"'"+value:value;}
function reply_(ok,requestId,origin){
  if (!origin) return HtmlService.createHtmlOutput('Invalid signup request.');
  const message=JSON.stringify({type:'wtm-newsletter',requestId:requestId,ok:ok}).replace(/</g,'\\u003c');
  return HtmlService.createHtmlOutput('<!doctype html><html><body><script>window.top.postMessage('+message+','+JSON.stringify(origin)+');<\/script></body></html>').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
