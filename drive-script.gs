// Google Apps Script: lists the photos in the "Portfolio Images" Drive folder
// so the website can show them. Free, no Google Cloud billing needed.
const ROOT_FOLDER_ID = '1vU0BiIACbynTXN-qQPvg3dHDYUzxEFv9';

function doGet(e) {
  const action = e && e.parameter && e.parameter.action;
  if (action === 'like' || action === 'likes') return likes_(action === 'like');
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

// Like counter: ?action=likes reads the number, ?action=like adds one.
function likes_(add) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties();
    let n = Number(props.getProperty('likes') || 0);
    if (add) { n++; props.setProperty('likes', String(n)); }
    return ContentService.createTextOutput(JSON.stringify({ likes: n })).setMimeType(ContentService.MimeType.JSON);
  } finally { lock.releaseLock(); }
}
