# Season 2026–27

My CAT, NMAT, SNAP and XAT tracker, with fitness and career in the same place. It is one HTML page with no server. Your data stays in your browser, and you can sync it through a Google Sheet that you own.

## What is in this folder

| File | What it does |
|---|---|
| `index.html` | The tracker itself. You can also open it straight from your computer. |
| `manifest.webmanifest` | Lets phones and laptops install the site as an app. |
| `sw.js` | Lets the app open offline and pick up a new `index.html` the next time you open it. |
| `icon-192.png`, `icon-512.png` | App icons. |
| `.nojekyll` | Tells GitHub Pages to serve the files exactly as they are. |
| `sync-script.gs` | The Google Apps Script that syncs your devices. It is not used by the site; you paste it into Google Sheets. |

## How the pieces fit

- **GitHub Pages** gives the tracker one web address that works on your laptop and your phone, and lets you install it as an app.
- **Your data is not on GitHub.** Each browser keeps its own copy.
- **The Google Sheet sync** keeps those copies the same. Each save is sent to your sheet a few seconds later, and the other device downloads it when you open it.

## 1. Put it on GitHub Pages (about 5 minutes)

1. On github.com, create a new repository, for example `season`. GitHub Pages is free for public repositories. A private repository needs a paid plan for Pages.
2. Choose **Add file**, then **Upload files**. Drag in every file from this folder, then commit. `.nojekyll` is hidden on some computers; if it does not upload, use **Add file**, then **Create new file**, name it `.nojekyll`, leave it empty and commit.
3. Go to **Settings**, then **Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After a minute or two, your address appears at the top of that page, for example `https://your-username.github.io/season/`.

Anyone with the address can open the empty app, but nobody can see your data. Note that `index.html` includes the interview prompts written around your college and work. If you would rather not have that public, keep the repository private (paid Pages) or edit those prompts.

## 2. Start on your laptop

1. Open your Pages address.
2. Choose **Back up and start fresh** to begin the season on Monday 7 December. This first downloads a backup of whatever was in that browser.
3. Work through the **First week** list on Today: study hours, CAT target, names, a baseline mock and sync.

**Moving data from the file version:** if you have logged things in the version you opened as a file, they live in that file's browser storage, not at the new address. In the old file, open **Settings** and choose **Download backup (.json)**. At the new address, open **Settings** and use **Import backup**.

## 3. Turn on sync (about 10 minutes)

1. Create a Google Sheet (go to `sheets.new`) and name it, for example "Season data".
2. In the sheet, open **Extensions**, then **Apps Script**. Delete what is there and paste the whole of `sync-script.gs`.
3. Change `SECRET` near the top to a long phrase only you know, then save.
4. Choose **Deploy**, then **New deployment**, type **Web app**. Set **Execute as** to **Me** and **Who has access** to **Anyone**. Deploy and allow the permissions Google asks for.
5. Copy the **Web app URL**. It starts with `https://script.google.com/macros/s/` and ends with `/exec`.
6. In the tracker, open **Settings**. Under sync, paste the URL and the same secret, tick the box, save, then press **Send everything now**. Your tabs appear in the sheet.

Keep the web app URL private: anyone who has it and your secret could write to your sheet.

## 4. Add your phone

1. Open the same Pages address on your phone.
2. On the welcome screen, choose **Keep my current data**.
3. Open **Settings** and enter the same sync URL and secret. The phone downloads your record from the sheet.
4. Install it:
   - **Android, Chrome:** menu, then **Install app**.
   - **iPhone, Safari:** **Share**, then **Add to Home Screen**.

If both devices have changes the other has not seen, the tracker asks which version to keep and saves the other as a snapshot, so nothing is lost.

## Updating the tracker later

Upload the new `index.html` over the old one in the repository. The app fetches it the next time you open it while online. Your data is not touched.

## Fonts

Bodoni Moda and Hanken Grotesk are embedded in `index.html` under the SIL Open Font License, so the tracker looks the same offline.
