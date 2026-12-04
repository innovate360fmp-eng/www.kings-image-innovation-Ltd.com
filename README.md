# King’s Image Innovation Ltd website

Plain HTML website, no build step. Upload every file in this folder to one GitHub repository (Add file > Upload files).

## Put it online (GitHub Pages)
1. github.com > New repository (Public).
2. Add file > Upload files. Select all the files and commit.
3. Settings > Pages > Deploy from a branch > main / (root) > Save. The site is at https://YOUR-USERNAME.github.io/REPO-NAME/ after about a minute.

## The files
- `index.html`: all page text and layout. Edit it with the pencil on GitHub.
- `style.css`: colours and fonts (top of the file). `app.js`: buttons, popup ad, slideshow.
- `media.js`: all website pictures in one file. To add a NEW picture, upload it as a normal file (for example `new-photo.jpg`) and add `<img src="new-photo.jpg" alt="describe it">` in `index.html`. To swap a built-in picture, ask Claude for a new `media.js`.
- `home-advert-vertical.mp4`, `ltp-advert-landscape.mp4`: the advert videos. Replace by uploading a new file with the same name.
- `student-login.html`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `sw.js`, `config.json`: the student portal and its app files.
- `favicon.png`: the browser tab icon.

## Common updates
| To change | Edit | Look for |
|---|---|---|
| Page text | `index.html` | `<div class="page" data-p="...">` (home, about, what-we-do, media, innovate-360, future-makers, ltp, ltp-academy, ltp-register, contact) |
| Phone / WhatsApp | `index.html`, `app.js` | `09044827247`, `2349044827247` |
| Email, Instagram, Facebook | `index.html` | `gmail.com`, `instagram.com`, `facebook.com` |
| Colours | `style.css` | the `:root` lines |
| 2027 flyers | upload | `flyer-stem-fest-2027.jpg`, `flyer-robo-competition-2027.jpg`, `flyer-ltp-boot-camp-2027.jpg` (they replace the 2026 flyers automatically) |

## Updating the student portal
1. Open `WEEK-TEMPLATE.txt`, copy the lesson part into a new file named `week-02.html` (then `week-03.html` ... `week-12.html`) and upload it.
2. In `config.json` change `"weeksReleased"` to the week students should see.
3. Also upload `lesson-video.mp4` (Week 1 explainer video) with exactly that name.
The login is checked inside the page, so anyone can read it. Keep private or paid material out of the portal.

## Registration
The registration page on the site saves details on the student's own phone and sends them to you by WhatsApp. A shared database portal is a separate setup (ask Claude for the Supabase package).
