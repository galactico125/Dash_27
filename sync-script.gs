// Life and CAT dashboard sync, version 3: tables, a full backup, and sync between devices.
// 1. Open your Google Sheet, then Extensions > Apps Script.
// 2. Delete what is there, paste this whole file, change SECRET below, and save.
// 3. New setup: Deploy > New deployment > type Web app. Execute as: Me. Who has access: Anyone.
//    Updating an older script: Deploy > Manage deployments > pencil icon > Version: New version > Deploy.
// 4. Put the Web app URL and the same secret into the dashboard (Settings tab) on every device.
const SECRET = 'change-this-to-a-long-random-phrase';
const CHUNK = 40000;

function out(s) { return ContentService.createTextOutput(s); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    var data = JSON.parse(e.postData.contents);
    if (SECRET && data.secret !== SECRET) return out('forbidden');
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    Object.keys(data.tables || {}).forEach(function (name) {
      var rows = data.tables[name];
      var sh = ss.getSheetByName(name) || ss.insertSheet(name);
      sh.clearContents();
      if (rows.length && rows[0].length) {
        sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
        sh.getRange(1, 1, 1, rows[0].length).setFontWeight('bold');
        sh.setFrozenRows(1);
      }
    });
    if (data.backup) {
      var bk = ss.getSheetByName('_Backup') || ss.insertSheet('_Backup');
      bk.clearContents();
      var parts = [[data.sentAt || '']];
      for (var i = 0; i < data.backup.length; i += CHUNK) parts.push(['~' + data.backup.substring(i, i + CHUNK)]);
      var rng = bk.getRange(1, 1, parts.length, 1);
      rng.setNumberFormat('@');
      rng.setValues(parts);
    }
    return out('ok');
  } catch (err) {
    return out('error: ' + err);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (SECRET && p.secret !== SECRET) return out('forbidden');
  var bk = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('_Backup');
  var has = bk && bk.getLastRow() >= 2;
  if (p.action === 'stamp') return out(has ? String(bk.getRange(1, 1).getDisplayValue()) : 'none');
  if (p.action !== 'backup') return out('ok');
  if (!has) return out('none');
  var vals = bk.getRange(2, 1, bk.getLastRow() - 1, 1).getValues();
  return out(vals.map(function (r) { return String(r[0]).substring(1); }).join(''));
}
