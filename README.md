# Mama Njeri's Kitchen

Responsive one-page restaurant website built with HTML, CSS, JavaScript, PHP and MySQL.

## Structure
```
Mama-Njeri-Kitchen/
├── index.php          redirects to html/index.html (XAMPP)
├── index.html         redirects to html/index.html (GitHub Pages)
├── html/index.html    the page
├── css/style.css      styles (responsive)
├── javascript/script.js  form validation + AJAX submit
├── php/               config.php, reserve.php (validates + stores reservations)
├── images/            site photos (+ download scripts)
└── database/mama_njeri.sql
```

## Run locally with XAMPP
1. Copy this folder to `C:\xampp\htdocs\Mama-Njeri-Kitchen`.
2. Open XAMPP Control Panel and start **Apache** and **MySQL**.
3. Open http://localhost/phpmyadmin, choose **Import**, and import `database/mama_njeri.sql`.
4. Visit http://localhost/Mama-Njeri-Kitchen/
5. Submit a reservation, then check the `reservations` table in phpMyAdmin.

Database settings are in `php/config.php` (XAMPP defaults: user `root`, no password).

## Images
Placeholder images are included so the site works straight away. To replace them with the real
Unsplash photos, run `images/download-images.ps1` (PowerShell) or `images/download-images.sh`.

## Publish to GitHub
```
cd Mama-Njeri-Kitchen
git init
git add .
git commit -m "Mama Njeri's Kitchen restaurant website"
git branch -M main
git remote add origin https://github.com/<your-username>/Mama-Njeri-Kitchen.git
git push -u origin main
```
(Create an empty **public** repository named `Mama-Njeri-Kitchen` on GitHub first.)
