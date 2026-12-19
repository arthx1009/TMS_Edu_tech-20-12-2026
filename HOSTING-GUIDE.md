# TarvyX: hosting the three websites

| Zip | What it is | Address |
|---|---|---|
| `tarvyx-mind-systems` | Main company website | https://www.tarvyxmindsystems.com |
| `Tarvyx-EDU TECH` | Edu-Tech website (opened by **Education** on the main site) | https://tarvyxedutech.tarvyxmindsystems.com |
| `Tarvyx-App` | The TarvyX app: four portals, **Student is the default** | https://student.tarvyxedutech.tarvyxmindsystems.com<br>https://teacher.tarvyxedutech.tarvyxmindsystems.com<br>https://parent.tarvyxedutech.tarvyxmindsystems.com<br>https://admin.tarvyxedutech.tarvyxmindsystems.com |

How they link:

* Main site > **Education** (and footer > Courses) opens the Edu-Tech website in a new tab.
* Edu-Tech site > **Login** lists the four portals, **Student Portal first** (the default);
  its footer links back to the main site.
* The main website has no portal links. The app opens the right portal on each address
  (Student by default); a page from another portal moves to that portal's address.
* Every address and link uses `https://`.

Each website is its **own GitHub repository** and its **own Vercel project**. Your domain stays at
Zoho; you only add DNS records there. **Never touch the MX / SPF / DKIM / TXT records** that Zoho
Mail uses, or your email stops.

---

## 0. This release (v3.12): Teaching Studio, speed, password-reset email

### Speed: the app and the database now sit in the same place
`vercel.json` now runs the app in **Washington, D.C. (`iad1`)**, the same AWS region as the Neon
database (US East, N. Virginia). Before, every database lookup crossed from Mumbai to the USA
and back (about 0.2 s each, 10-50 lookups per page). Now each lookup is about 1 ms.
Nothing is copied or moved and no data changes.

Check once: **Neon console > your project > Settings > General > Region**.
* **AWS US East 1 (N. Virginia)**: nothing to do.
* Anything else: change `"iad1"` in `vercel.json` to the matching Vercel region:
  US East 2 (Ohio) = `cle1`, US West 2 (Oregon) = `pdx1`, Singapore = `sin1`,
  Frankfurt = `fra1`, London = `lhr1`, Sydney = `syd1`. Then push again.

Also new: each page looks up the signed-in person once instead of 3-4 times; CSS, pictures
and the Teaching Studio are served from Vercel's CDN near the visitor; the Python function
is smaller, so it starts faster.

### Password-reset emails (Zoho, two-factor sign-in on)
Because two-factor sign-in (2FA) is on, the app **cannot** use the mailbox's normal password.
Create an **application-specific password**:

1. Sign in to https://accounts.zoho.in as **no-reply-tarvyxeducation@tarvyxmindsystems.com**.
2. **Security > App Passwords > Generate New Password**, name it `TarvyX app (Vercel)`,
   click **Generate** and copy the 12-character password (shown once).
3. Vercel > TarvyX app project > **Settings > Environment Variables** (Production and Preview):
   ```
   SMTP_HOST=smtppro.zoho.in
   SMTP_PORT=465
   SMTP_USER=no-reply-tarvyxeducation@tarvyxmindsystems.com
   SMTP_PASS=<the 12-character app password>
   SMTP_FROM_EMAIL=no-reply-tarvyxeducation@tarvyxmindsystems.com
   SMTP_FROM_NAME=TarvyX Edu-Tech
   SUPPORT_EMAIL=<a mailbox someone reads, e.g. support@tarvyxmindsystems.com>
   SITE_URL=https://student.tarvyxedutech.tarvyxmindsystems.com
   ```
4. **Deployments > ⋯ > Redeploy**. Then Admin Console > **System > Send test email**.

If the test fails with "535 Authentication failed": the Zoho admin must allow
**SMTP access** for this mailbox (in the Zoho Mail Admin Console, the user's mail settings have an
IMAP / POP / SMTP access switch), and the app password must belong to this same mailbox.

Shared mailbox: anyone who can sign in to it can see and revoke its app passwords. Use one
app password only for the TarvyX app, never paste it anywhere else, and if someone leaves,
revoke it, generate a new one and update `SMTP_PASS` in Vercel.

### School time zone (v3.16)
The app runs on India time by default. Only if the school moves to another time zone,
add in Vercel: `SCHOOL_TIMEZONE=<IANA name>` (e.g. `America/New_York`) and redeploy.
Students and parents in other countries need nothing: they see their own time automatically.

### Teaching Studio
Nothing to set up. After the push, teachers see **Teaching Studio** in the Teacher Portal
sidebar (`/teacher/studio`). The whiteboard table is created automatically the first time a
teacher opens TarvyxBoard. See `studio/web/README.md`.

---

## 1. TarvyX app (already hosted: just update it)

1. Copy the new version over your project folder (your `.env` and databases are skipped):
   ```powershell
   Remove-Item -Recurse -Force aggie, public\aggie
   robocopy "C:\Users\MB\Downloads\Tarvyx-App-V3.5" "C:\Users\MB\Downloads\Tarvyx-App-V2.0\Tarvyx-App-V2.0" /E /XF .env *.db passwords.txt new_accounts_*.csv
   git add -A
   git commit -m "v3.5: portal addresses"
   git push
   ```
2. Vercel > TarvyX project > **Settings > Environment Variables**, add (Production and Preview):
   ```
   PORTAL_BASE_DOMAIN=tarvyxedutech.tarvyxmindsystems.com
   SITE_URL=https://student.tarvyxedutech.tarvyxmindsystems.com
   ```
3. **Settings > Domains > Add**, one at a time:
   `student.tarvyxedutech.tarvyxmindsystems.com`, `teacher.tarvyxedutech.tarvyxmindsystems.com`,
   `parent.tarvyxedutech.tarvyxmindsystems.com`, `admin.tarvyxedutech.tarvyxmindsystems.com`.
   For each, Vercel shows a **CNAME** record. Add it in Zoho (section 4).
4. Aggie project (`tarvyx-aggie`) > Environment Variables > edit `ALLOWED_ORIGINS`:
   ```
   https://student.tarvyxedutech.tarvyxmindsystems.com,https://tarvy-x-edu-hrwy.vercel.app
   ```
   then **Deployments > ⋯ > Redeploy** the Aggie project.
5. **Deployments > ⋯ > Redeploy** the TarvyX project.
6. Check: open https://admin.tarvyxedutech.tarvyxmindsystems.com, sign in, **System** shows
   **Portal addresses: On** with the four addresses.

The old `tarvy-x-edu-hrwy.vercel.app` address keeps working (all portals on one address).
Each portal has its own sign-in, so after the switch everyone signs in once on their portal's address.

## 2. Edu-Tech website (new Vercel project)

1. Put the `Tarvyx-EDU TECH` folder in a new **private** GitHub repository
   (GitHub Desktop: File > Add local repository > Publish; or `git init`, `git add .`,
   `git commit -m "Edu-Tech site"`, then push to a new repo).
2. Vercel > **Add New > Project** > import that repository.
   Framework Preset **Vite** (picked automatically). Build Command `npm run build`,
   Output Directory `dist`. No environment variables needed. **Deploy**.
3. **Settings > Domains > Add** `tarvyxedutech.tarvyxmindsystems.com` and add the record in Zoho.
4. Brochure links: fill `content/brochure-links.xlsx` (see `README-BROCHURES.md`), push, done.

## 3. Main TMS website (new Vercel project)

1. New private GitHub repository with the `tarvyx-mind-systems` folder, as above.
2. Vercel > **Add New > Project** > import it. Framework **Vite**, Build `npm run build`,
   Output `dist`. **Deploy**.
3. **Settings > Domains > Add** `www.tarvyxmindsystems.com` **and** `tarvyxmindsystems.com`.
   Vercel offers to redirect `tarvyxmindsystems.com` to `www.` (choose that).

## 4. Zoho DNS records

Zoho > your domain `tarvyxmindsystems.com` > **DNS settings** (Zoho Domains or the Zoho Mail admin
console). Add the records **exactly as Vercel shows them**. They usually look like this:

| Type | Host / Name (Zoho adds `.tarvyxmindsystems.com` itself) | Value |
|---|---|---|
| A | `@` | the IP Vercel shows (often `76.76.21.21`) |
| CNAME | `www` | value Vercel shows (e.g. `cname.vercel-dns.com`) |
| CNAME | `tarvyxedutech` | value Vercel shows |
| CNAME | `student.tarvyxedutech` | value Vercel shows |
| CNAME | `teacher.tarvyxedutech` | value Vercel shows |
| CNAME | `parent.tarvyxedutech` | value Vercel shows |
| CNAME | `admin.tarvyxedutech` | value Vercel shows |

* If Vercel asks for a **TXT** verification record (when the domain was used in another Vercel
  account), add that too.
* Records take a few minutes, sometimes a few hours. Each domain in Vercel turns to
  **Valid Configuration** and gets HTTPS by itself.

## 5. Final check

| Open | Expect |
|---|---|
| https://www.tarvyxmindsystems.com | Main site. Services > **Education** opens the Edu-Tech site |
| https://tarvyxedutech.tarvyxmindsystems.com | Edu-Tech site. **Login** opens the portals (Student first) |
| https://student.tarvyxedutech.tarvyxmindsystems.com | Student sign-in (default portal) |
| https://teacher.tarvyxedutech.tarvyxmindsystems.com | Teacher sign-in |
| https://parent.tarvyxedutech.tarvyxmindsystems.com | Parent sign-in |
| https://admin.tarvyxedutech.tarvyxmindsystems.com | Admin sign-in; **System** shows Portal addresses: On |
| Student > AI Tutor > Live class | Aggie connects |

`node_modules` and `dist` are never uploaded: Vercel installs and builds by itself.
On your PC run `npm install` once in each website folder before `npm run dev`.
