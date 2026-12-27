# Deploying Vaishnavi Academy Frontend to Ubuntu Server

> Static React/Vite app served via Nginx on Ubuntu 20.04 / 22.04 / 24.04.

---

## Prerequisites

- Ubuntu server (20.04+) with root or sudo access
- A domain name pointing to your server's IP (e.g. `vaishnavilanguageacademy.com`)
- Port 80 and 443 open in your firewall / cloud security group

---

## Step 1 — Update the server

```bash
sudo apt update && sudo apt upgrade -y
```

---

## Step 2 — Install Node.js (v20 LTS)

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node -v   # should print v20.x.x
npm -v
```

---

## Step 3 — Install Nginx

```bash
sudo apt install -y nginx
sudo systemctl enable nginx
sudo systemctl start nginx
```

---

## Step 4 — Install Git and clone the repo

```bash
sudo apt install -y git

# Clone into /var/www (or any directory you prefer)
cd /var/www
sudo git clone https://github.com/YOUR_USERNAME/vaishnavi-academy.git
sudo chown -R $USER:$USER /var/www/vaishnavi-academy
```

> Replace the GitHub URL with your actual repository URL.

---

## Step 5 — Build the frontend

```bash
cd /var/www/vaishnavi-academy/frontend
npm install
npm run build
```

The production-ready files are now in:
```
/var/www/vaishnavi-academy/frontend/dist/
```

---

## Step 6 — Configure Nginx

Create a new Nginx site config:

```bash
sudo nano /etc/nginx/sites-available/vaishnavi-academy
```

Paste the following (replace `vaishnavilanguageacademy.com` with your actual domain):

```nginx
server {
    listen 80;
    server_name vaishnavilanguageacademy.com www.vaishnavilanguageacademy.com;

    root /var/www/vaishnavi-academy/frontend/dist;
    index index.html;

    # Proxy enquiry form → Node.js email service (port 3002)
    location /api/v1/enquiries {
        proxy_pass http://localhost:3002;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Serve React SPA — all routes fall back to index.html
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets aggressively
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    add_header Referrer-Policy "strict-origin-when-cross-origin";

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml image/svg+xml;
    gzip_min_length 1024;
}
```

Enable the site and test:

```bash
sudo ln -s /etc/nginx/sites-available/vaishnavi-academy /etc/nginx/sites-enabled/
sudo nginx -t          # should say "syntax is ok"
sudo systemctl reload nginx
```

---

## Step 7 — Allow HTTP/HTTPS through firewall

```bash
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status
```

---

## Step 8 — Add SSL with Let's Encrypt (HTTPS)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d vaishnavilanguageacademy.com -d www.vaishnavilanguageacademy.com
```

Follow the prompts. Certbot will:
- Obtain a free SSL certificate
- Automatically update your Nginx config for HTTPS
- Redirect HTTP → HTTPS

Auto-renewal is set up automatically. Test it with:

```bash
sudo certbot renew --dry-run
```

---

## Step 9 — Verify the site

Open your browser and visit:
```
https://vaishnavilanguageacademy.com
```

---

## Updating the site (re-deploy after code changes)

SSH into the server and run:

```bash
cd /var/www/vaishnavi-academy
git pull origin master
cd frontend
npm install          # only needed if dependencies changed
npm run build
```

No Nginx restart needed — the `dist/` folder is served directly.

---

## Useful commands

| Task | Command |
|------|---------|
| Check Nginx status | `sudo systemctl status nginx` |
| Reload Nginx config | `sudo systemctl reload nginx` |
| View Nginx error log | `sudo tail -f /var/log/nginx/error.log` |
| View Nginx access log | `sudo tail -f /var/log/nginx/access.log` |
| Renew SSL certificate | `sudo certbot renew` |

---

## Folder structure on server

```
/var/www/vaishnavi-academy/
├── frontend/
│   ├── dist/          ← served by Nginx
│   ├── src/
│   └── package.json
└── DEPLOY-UBUNTU.md
```
