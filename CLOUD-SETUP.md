# HotelHub in the cloud: step by step

There are two parts:
1. **Save the project on GitHub**: a private backup of the *code*, with history. You can then open it from any computer, and Claude can work on it in the cloud.
2. **Run the website in the cloud**: everyone opens it in the browser, from anywhere, and this PC no longer needs to be on.

> **Your data stays out of GitHub.** The `data/` folder holds staff, results, signatures and PDFs, and `.gitignore` excludes it. Your data moves to the cloud server with the **full backup** (step 3).

---

## Step 1: Put the code on GitHub (private)

1. Create a free account at **github.com** (if you don't have one).
2. Top right **+** → **New repository** → name e.g. `hotelhub` → select **Private** → *Create repository*. Do **not** tick "Add a README".
3. In PowerShell, in the project folder, run (replace `YOUR-NAME` with your GitHub user name):
   ```powershell
   cd $HOME\Desktop\HOTEL
   git remote add origin https://github.com/YOUR-NAME/hotelhub.git
   git push -u origin main
   ```
   A browser window opens the first time: sign in to GitHub and allow access.
4. Later changes: `git add -A`, then `git commit -m "what changed"`, then `git push`.

---

## Step 2: Choose where the website runs

| | **Render** (recommended to start) | **Hetzner Cloud** (own small server) |
|---|---|---|
| Effort | Click-through, about 15 minutes | About 45 minutes, a few commands |
| Cost | Starter about $7/month + disk about $0.25/GB | CX22 about €4–5/month (+20 % for automatic backups) |
| Location | Frankfurt (EU) | Germany (Falkenstein/Nuremberg) |
| HTTPS | automatic | automatic (Caddy) |
| Backups | daily disk snapshots included | turn on Hetzner backups + `deploy/backup.sh` |

Both run the same container (`Dockerfile`) and keep the data on a persistent disk.

### Option A: Render
1. Create an account at **render.com** and sign in with GitHub.
2. **New** → **Blueprint** → choose your `hotelhub` repository. Render reads `render.yaml` and creates:
   - a web service in **Frankfurt** with a **1 GB disk** at `/var/data`
   - a random **SETUP_TOKEN** (the setup key)
3. Confirm the paid **Starter** plan (a disk needs it) → *Apply*. The first build takes about 3–5 minutes.
4. Open the service → **Environment** → copy the value of **SETUP_TOKEN**. You need it in step 3.
5. Your address is shown at the top (`https://hotelhub-xxxx.onrender.com`). Optional: **Settings → Custom Domain**, e.g. `academy.your-hotel.at`.

### Option B: Hetzner Cloud (own server)
1. Create an account at **hetzner.com/cloud** → new project → **Add server**: location Falkenstein or Nuremberg, image **Ubuntu 24.04**, type **CX22**, tick **Backups**, add your SSH key.
2. Point your domain (e.g. `academy.your-hotel.at`) with a DNS **A record** to the server's IP.
3. Connect and install:
   ```powershell
   ssh root@SERVER-IP
   ```
   Then on the server:
   ```
   curl -fsSL https://get.docker.com | sh
   git clone https://github.com/YOUR-NAME/hotelhub.git /root/hotelhub
   cd /root/hotelhub/deploy
   cp .env.example .env
   nano .env        # set DOMAIN and SETUP_TOKEN (generate one with: openssl rand -hex 24)
   docker compose up -d --build
   chmod +x backup.sh && (crontab -l 2>/dev/null; echo "0 3 * * * /root/hotelhub/deploy/backup.sh") | crontab -
   ```
4. After 1–2 minutes, `https://academy.your-hotel.at` works, with an HTTPS certificate from Caddy.
5. Updates later: `cd /root/hotelhub && git pull && cd deploy && docker compose up -d --build`

---

## Step 3: Move your data from this PC to the cloud

1. On this PC, sign in as admin → **Einstellungen → Backup & templates → Vollständige Sicherung herunterladen**. You get a file `hotelhub-backup-YYYY-MM-DD.json`.
2. Open the new cloud address. You see the **setup screen** (new installation).
3. Enter the **setup key** (SETUP_TOKEN from step 2) in the top field. Then, at the bottom, click **"Vollständige Sicherung wiederherstellen"** and choose the backup file.
4. Sign in with your usual username and password. Everything is there: staff, content, results, shift history, signatures and PDFs.
5. Only then stop using the version on this PC, so nobody keeps working in two places.

> The setup key protects the new installation: without it, nobody else can set up or restore it before you do. Once the platform is set up, the key is no longer needed.

---

## Security and data protection (please read)
- **Strong passwords** for all admins. After 8 wrong attempts, a login is blocked for 15 minutes.
- Only **HTTPS**. Cookies are marked secure automatically.
- **Backups:** Render takes daily snapshots, Hetzner has its backup option plus `deploy/backup.sh`. Also download a full backup from Settings now and then and keep it safe. It contains personal data.
- **GDPR:** with EU hosting (Frankfurt/Germany), sign the provider's **data processing agreement (DPA / AVV)**. Render and Hetzner both offer one in the account settings. Add the platform to your record of processing activities.
- The public **demo** (`/demo/`) stays separate from your real data and is only active if switched on in Settings.

## If something doesn't work
- **Render: "Wrong setup key"** → Environment → copy SETUP_TOKEN exactly, without spaces.
- **Hetzner: the site doesn't load** → is the DNS record correct? `docker compose logs -f` shows the error.
- **Health check:** `https://your-address/healthz` must show `ok`.
