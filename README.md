# TaskMate PWA – Deployment Guide

## Files in this folder
```
index.html      ← Main app
sw.js           ← Service Worker (offline + notifications)
manifest.json   ← Makes it installable as an app
icon-192.png    ← App icon (home screen)
icon-512.png    ← App icon (splash screen)
```

---

## Deploy to GitHub Pages (5 minutes)

### Step 1 – Create a new GitHub repository
1. Go to https://github.com/new
2. Name it: `taskmate` (or anything you like)
3. Set it to **Public**
4. Click **Create repository**

### Step 2 – Upload files
1. On your new repo page, click **"uploading an existing file"**
2. Drag and drop ALL 5 files from this folder:
   - `index.html`
   - `sw.js`
   - `manifest.json`
   - `icon-192.png`
   - `icon-512.png`
3. Click **Commit changes**

### Step 3 – Enable GitHub Pages
1. Go to your repo → **Settings** tab
2. Scroll down to **Pages** (left sidebar)
3. Under "Source", select **Deploy from a branch**
4. Choose branch: **main**, folder: **/ (root)**
5. Click **Save**

### Step 4 – Wait ~2 minutes, then open your URL
Your app will be live at:
```
https://YOUR_GITHUB_USERNAME.github.io/taskmate/
```

---

## Install on your Android phone
1. Open the URL above in **Chrome**
2. Tap the **"Install App"** banner at the bottom
3. OR tap Chrome menu (⋮) → **"Add to Home screen"**
4. The app icon appears on your home screen like a real app!

## Install on iPhone (iOS)
1. Open the URL in **Safari**
2. Tap the Share button (□↑)
3. Tap **"Add to Home Screen"**
4. Tap **Add**

## Enable Notifications
1. Open TaskMate on your phone
2. Tap **"Enable Alerts"** at the top
3. Allow when your phone asks for permission
4. You will now receive notifications when tasks are overdue!

---

## How reminders work
- The app checks every **60 seconds** for overdue or due-soon tasks
- If a task is due **within 1 hour** → amber warning
- If a task is **overdue** → red alert + phone notification
- Notifications work even when the phone is locked (if you allowed permission)

---

## Tip
For the best experience on Android:
- Use Chrome browser
- Keep "Background activity" allowed for Chrome in phone settings
