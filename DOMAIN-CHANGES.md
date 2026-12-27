# Domain Change Log — vaishnavilanguageacademy.com

All changes made to wire up the production domain `vaishnavilanguageacademy.com`.

---

## 1. CORS Allowlist — `email-service/index.js`

**Commit:** `140f02b`

Replaced open `cors()` with an explicit origin allowlist.

**Before:**
```js
app.use(cors())
```

**After:**
```js
const ALLOWED_ORIGINS = [
  'https://vaishnavilanguageacademy.com',
  'https://www.vaishnavilanguageacademy.com',
  'http://localhost:5173',
  'http://localhost:4173',
]

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || ALLOWED_ORIGINS.includes(origin)) return callback(null, true)
    callback(new Error(`CORS: origin '${origin}' not allowed`))
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}))
```

---

## 2. Production Environment — `frontend/.env.production`

**Commit:** `9eff4ef`

Disabled mock data so the production build calls the real email service.

**Before:**
```
VITE_USE_MOCK=true
```

**After:**
```
VITE_USE_MOCK=false
```

---

## 3. Nginx Proxy Rule — `DEPLOY-UBUNTU.md`

**Commit:** `9eff4ef`

Added a proxy location block so Nginx forwards enquiry form submissions from the domain to the Node.js email service running on port 3002.

**Added to Nginx site config:**
```nginx
# Proxy enquiry form → Node.js email service (port 3002)
location /api/v1/enquiries {
    proxy_pass http://localhost:3002;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}
```

This block must appear **before** the `location /` block in the Nginx config.

---

## Server Steps to Apply

SSH into the server and run:

```bash
cd /var/www/vaishnavi-academy
git pull origin master
```

Update the live Nginx config to add the proxy block:

```bash
sudo nano /etc/nginx/sites-available/vaishnavi-academy
# Add the /api/v1/enquiries location block (see section 3 above)
sudo nginx -t && sudo systemctl reload nginx
```

Rebuild the frontend with mock disabled:

```bash
cd /var/www/vaishnavi-academy/frontend
npm run build
```

Restart the email service to pick up the CORS changes:

```bash
# PM2
pm2 restart email-service

# or systemd
sudo systemctl restart vaishnavi-email
```

---

## Request Flow in Production

```
Browser (vaishnavilanguageacademy.com)
  └── POST /api/v1/enquiries
        └── Nginx proxy_pass
              └── localhost:3002 (Node.js email service)
                    └── Sends email via Gmail SMTP
```

---

## Files Changed

| File | Change |
|------|--------|
| `email-service/index.js` | CORS restricted to production domain + localhost |
| `frontend/.env.production` | `VITE_USE_MOCK=false` |
| `DEPLOY-UBUNTU.md` | Nginx proxy rule for `/api/v1/enquiries` |
