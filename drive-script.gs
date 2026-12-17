// Google Apps Script: lists the photos in the "Portfolio Images" Drive folder
// so the website can show them. Free, no Google Cloud billing needed.
const ROOT_FOLDER_ID = '1vU0BiIACbynTXN-qQPvg3dHDYUzxEFv9';

function doGet() {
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
