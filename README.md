# Meta Minds Elementary School Website (GitHub Pages + Pages CMS)

A joyful small neighborhood elementary school website for **Meta Minds Elementary School** (`LKG to 5th Class`), managed **exclusively by your 2 developers** through **GitHub + Pages CMS** (`https://app.pagescms.org`).

- **No public admin login page** on the website — school teachers and visitors cannot log in or edit anything.
- **No backend server** to maintain — pure static HTML/CSS/JS deployed automatically by **GitHub Actions** to **GitHub Pages**.
- **Separate files for every Event & Photo** in `content/events/*.json` and `content/gallery/*.json`, managed visually without editing HTML code!
- **School Details:** Phone `662255623` • Email `gdlllkkfg@123.com` • Google Map Pin `13.629155, 79.436457` ([Open Google Maps](https://maps.app.goo.gl/Lkk6EudwnwsVwGbN8?g_st=ac))

---

## Setup for Strictly 2 Developers (GitHub + Pages CMS)

### 1. Create a GitHub Repository & Push This Folder
Create a new repository on GitHub (e.g., `meta-minds-school`), then inside this folder run:
```bash
git init
git add .
git commit -m "Initial Meta Minds Elementary website"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/meta-minds-school.git
git push -u origin main
```

### 2. Restrict Access to ONLY 2 Developers
1. On GitHub, open your repository → **Settings → Collaborators**.
2. Invite **only the second developer** (GitHub username/email).
3. Do **not** add teachers or anyone else as collaborators — only you and Developer 2 will have write access.

### 3. Turn On Automatic GitHub Pages Deployment
1. Go to **Settings → Pages → Build and deployment → Source**.
2. Choose **GitHub Actions**.
3. The included workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) runs automatically on every push to `main`, builds `data/events.json` and `data/gallery.json` from your separate Pages CMS files, and publishes your live site!

### 4. Connect Both Developers to Pages CMS (Zero Code Editing!)
1. Both developers sign in at **https://app.pagescms.org** using their **GitHub accounts**.
2. Select your `meta-minds-school` repository (Pages CMS reads [`.pages.yml`](.pages.yml) automatically!).
3. You'll see 3 clean visual editors:
   - **School Events** (`content/events/*.json`) — create, edit, or delete each event as its **own separate file** with date, time, venue, category, cover photo upload, summary, and full story!
   - **Photo Gallery** (`content/gallery/*.json`) — upload photos into `uploads/` and organize them into albums (`Events`, `Classrooms`, `Art & Craft`, `Sports & Play`, `Campus`).
   - **School Info & Map** (`data/site-settings.json`) — update phone, email, address, admissions banner, timings, and Google Maps link/coordinates anytime.
4. Every time either developer clicks **Save** in Pages CMS, it commits to GitHub and GitHub Actions automatically rebuilds & updates the live website in ~30 seconds!

*(Optional security tip: In GitHub → Settings → Rules/Branches, protect `main` if you'd like review history, and keep 2FA enabled on both developer GitHub accounts.)*

---

## Local Preview (Optional)
```bash
python scripts/build_data.py
python -m http.server 8765 --bind 127.0.0.1
```
Then visit http://127.0.0.1:8765/index.html.

## Contact Form Note
GitHub Pages serves static HTML (it does not execute PHP). Currently the admission enquiry form opens the parent's email app pre-addressed to `gdlllkkfg@123.com` (and shows the phone number `662255623`). Whenever you want direct web-form submissions, create a free Formspree endpoint and paste it into `<form action="https://formspree.io/f/...">` inside `contact.html`.

## License
Customized from the MIT-licensed Eduleb template by Bestwpware / ThemeWagon.
