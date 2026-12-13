Office Viewer — installable app package
=======================================

This folder is a complete web app that your phone can install and register
as a handler for .docx / .xlsx / .pptx files.

Files
-----
  index.html                 the whole viewer (one file, no libraries)
  manifest.webmanifest       app name, icons, file types it accepts
  sw.js                      service worker: offline cache + share receiver
  icon-192.png               home screen icon
  icon-512.png               large icon
  icon-512-maskable.png      Android adaptive icon


1. Put the folder online (needs https)
---------------------------------------
A phone will only install it and offer it in "Open with" when the files are
served over https. Any free static host works — pick one:

  * GitHub Pages      create a repo, upload these files, Settings > Pages >
                      Deploy from branch (main / root). You get
                      https://<user>.github.io/<repo>/
  * Netlify Drop      open app.netlify.com/drop and drag this folder in.
  * Cloudflare Pages  create a project, upload the folder.
  * Vercel            "Add new project", drag the folder.

Keep the file names exactly as they are, and keep all six files together in
the same directory.


2. Install it on the phone
--------------------------
  Chrome on Android
    Open the https address > menu (three dots) > "Install app"
    (or "Add to Home screen"). Accept.

  iPhone
    Safari > Share > "Add to Home Screen". It installs and works offline,
    but iOS does not let any web app open files from other apps.


3. Make it open Office files
----------------------------
After installing, long-press a .docx / .xlsx / .pptx in the Files app (or
open it from Gmail, Drive, WhatsApp) and choose "Open with".

  * "Office Viewer" appears in the list.
  * Tap "Always" / "Set as default" and Android will use it from then on.
  * You can change this later in Settings > Apps > Office Viewer >
    "Open by default" > Clear defaults.

You can also share a file to it: Share > Office Viewer.


Notes
-----
  * Everything is read on the device; no file is uploaded anywhere.
  * After the first launch the app works with no connection at all.
  * Chrome only adds the file handler once the app is installed, and only
    when it was loaded over https — a page opened from a local file cannot
    register one.
  * Old binary formats (.doc, .xls, .ppt) are not supported by any browser;
    save them as .docx / .xlsx / .pptx first. The app tells you so.
  * Tested in Chrome (desktop and Android emulation). If "Open with" does not
    list the app, check that the manifest loaded: open the site, then
    chrome://webapks and look for "Office Viewer".
