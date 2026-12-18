// Google Apps Script: lists the photos in the "Portfolio Images" Drive folder
// so the website can show them. Free, no Google Cloud billing needed.
const ROOT_FOLDER_ID = '1vU0BiIACbynTXN-qQPvg3dHDYUzxEFv9';

function doGet(e) {
  const p = (e && e.parameter) || {};
  const action = p.action;
  if (action === 'all') return allLikes_();
  if (action === 'like' || action === 'likes') return likes_(action === 'like', p.key);
  const out = {};
  const folders = DriveApp.getFolderById(ROOT_FOLDER_ID).getFolders();
  while (folders.hasNext()) {
    const folder = folders.next(), list = [], files = folder.getFiles();
    while (files.hasNext()) {
      const f = files.next();
      if (f.getMimeType().indexOf('image/') === 0) list.push({ id: f.getId(), name: f.getName() });
    }
    list.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    out[folder.getName().trim().toLowerCase()] = list;
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

// Like counters. Without a key it is the whole-site counter; with a key it is one photo.
//   ?action=likes            read the site count        ?action=like            add one to the site
//   ?action=likes&key=ID     read one photo's count     ?action=like&key=ID     add one to that photo
//   ?action=all              read the site count and every photo's count in one call
function propName_(key) { return key ? 'k_' + String(key).replace(/[^a-zA-Z0-9]/g, '').slice(0, 40) : 'likes'; }

function likes_(add, key) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties(), name = propName_(key);
    let n = Number(props.getProperty(name) || 0);
    if (add) { n++; props.setProperty(name, String(n)); }
    return ContentService.createTextOutput(JSON.stringify({ likes: n })).setMimeType(ContentService.MimeType.JSON);
  } finally { lock.releaseLock(); }
}

function allLikes_() {
  const all = PropertiesService.getScriptProperties().getProperties(), counts = {};
  Object.keys(all).forEach(k => { if (k.indexOf('k_') === 0) counts[k.slice(2)] = Number(all[k]); });
  const site = Number(PropertiesService.getScriptProperties().getProperty('likes') || 0);
  return ContentService.createTextOutput(JSON.stringify({ likes: site, counts: counts })).setMimeType(ContentService.MimeType.JSON);
}
