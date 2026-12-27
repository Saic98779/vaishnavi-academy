require('dotenv').config()

const express    = require('express')
const cors       = require('cors')
const nodemailer = require('nodemailer')

const app  = express()
const PORT = process.env.PORT || 3001

app.use(express.json())

const ALLOWED_ORIGINS = [
  'https://vaishnavilanguageacademy.com',
  'https://www.vaishnavilanguageacademy.com',
  'http://localhost:5173',
  'http://localhost:4173',
]

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. curl, Postman, server-to-server)
    if (!origin || ALLOWED_ORIGINS.includes(origin)) return callback(null, true)
    callback(new Error(`CORS: origin '${origin}' not allowed`))
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}))

/* ─── Request logger ─────────────────────────────────── */
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path} — body keys: ${Object.keys(req.body || {}).join(', ') || 'none'}`)
  next()
})

/* ─── Gmail transporter ──────────────────────────────── */

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

/* ─── Helpers ────────────────────────────────────────── */

const COURSE_LABELS = {
  'naati-ccl-hindi':  'NAATI CCL Hindi',
  'naati-ccl-telugu': 'NAATI CCL Telugu',
  'ielts':            'IELTS',
  'pte':              'PTE',
  'celpip':           'CELPIP',
  'spoken-hindi':     'Spoken Hindi',
}

const MODE_LABELS = {
  'ONE_TO_ONE': '1-on-1 (Private)',
  'GROUP':      'Group Session',
}

function formatDate() {
  return new Date().toLocaleString('en-IN', {
    timeZone:     'Asia/Kolkata',
    day:          '2-digit',
    month:        'long',
    year:         'numeric',
    hour:         '2-digit',
    minute:       '2-digit',
    hour12:       true,
  }) + ' IST'
}

/* ─── Email HTML template ────────────────────────────── */

function buildEmailHtml({ name, phone, email, courseSlug, teachingMode, message, sourcePage }) {
  const course    = COURSE_LABELS[courseSlug]  || courseSlug  || 'Not specified'
  const mode      = MODE_LABELS[teachingMode]  || teachingMode || 'Not specified'
  const userEmail = email || 'Not provided'
  const userMsg   = message || null
  const page      = sourcePage || '/'
  const timestamp = formatDate()

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Demo Request</title>
</head>
<body style="margin:0;padding:0;background:#F6F3F1;font-family:'Segoe UI',Arial,sans-serif;">

  <!-- Wrapper -->
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F6F3F1;padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0"
          style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;
                 overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.10);">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#6B0F1A 0%,#9B1526 100%);
                       padding:32px 36px 24px;">
              <!-- Decorative top bar -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <div style="height:4px;background:linear-gradient(90deg,#D9A62E,#F2C94C,#D9A62E);
                                border-radius:2px;margin-bottom:20px;"></div>
                    <p style="margin:0 0 4px;font-size:12px;letter-spacing:2px;text-transform:uppercase;
                               color:rgba(217,166,46,0.9);font-weight:600;">
                      Vaishnavi Language Academy
                    </p>
                    <h1 style="margin:0;font-size:26px;font-weight:700;color:#ffffff;line-height:1.2;">
                      New Demo Request
                    </h1>
                    <p style="margin:8px 0 0;font-size:14px;color:rgba(255,255,255,0.65);">
                      A student has booked a free demo session
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Alert badge -->
          <tr>
            <td style="padding:0 36px;">
              <div style="background:#FFF8E7;border-left:4px solid #D9A62E;border-radius:0 8px 8px 0;
                          padding:12px 16px;margin-top:24px;margin-bottom:4px;">
                <p style="margin:0;font-size:14px;color:#7A5C00;font-weight:600;">
                  Action required — please follow up within 24 hours
                </p>
              </div>
            </td>
          </tr>

          <!-- Student Details Section -->
          <tr>
            <td style="padding:20px 36px 0;">
              <p style="margin:0 0 14px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;
                         color:#9B9BA8;font-weight:600;">
                Student Details
              </p>

              <!-- Name -->
              <table width="100%" cellpadding="0" cellspacing="0"
                style="border:1px solid #EBEBEF;border-radius:12px;overflow:hidden;margin-bottom:10px;">
                <tr>
                  <td width="140" style="background:#F6F3F1;padding:14px 18px;
                                         border-right:1px solid #EBEBEF;vertical-align:top;">
                    <p style="margin:0;font-size:12px;color:#9B9BA8;text-transform:uppercase;
                               letter-spacing:1px;font-weight:600;">Full Name</p>
                  </td>
                  <td style="padding:14px 18px;vertical-align:top;">
                    <p style="margin:0;font-size:16px;font-weight:700;color:#14213D;">${escapeHtml(name)}</p>
                  </td>
                </tr>
              </table>

              <!-- Phone -->
              <table width="100%" cellpadding="0" cellspacing="0"
                style="border:1px solid #EBEBEF;border-radius:12px;overflow:hidden;margin-bottom:10px;">
                <tr>
                  <td width="140" style="background:#F6F3F1;padding:14px 18px;
                                         border-right:1px solid #EBEBEF;vertical-align:top;">
                    <p style="margin:0;font-size:12px;color:#9B9BA8;text-transform:uppercase;
                               letter-spacing:1px;font-weight:600;">Phone / WhatsApp</p>
                  </td>
                  <td style="padding:14px 18px;vertical-align:top;">
                    <a href="tel:${escapeHtml(phone)}"
                      style="font-size:16px;font-weight:700;color:#6B0F1A;text-decoration:none;">
                      ${escapeHtml(phone)}
                    </a>
                    <span style="display:inline-block;margin-left:8px;font-size:12px;
                                 background:#E8F9F0;color:#1A7F4B;padding:2px 8px;
                                 border-radius:20px;font-weight:600;">
                      WhatsApp
                    </span>
                  </td>
                </tr>
              </table>

              <!-- Email -->
              <table width="100%" cellpadding="0" cellspacing="0"
                style="border:1px solid #EBEBEF;border-radius:12px;overflow:hidden;margin-bottom:10px;">
                <tr>
                  <td width="140" style="background:#F6F3F1;padding:14px 18px;
                                         border-right:1px solid #EBEBEF;vertical-align:top;">
                    <p style="margin:0;font-size:12px;color:#9B9BA8;text-transform:uppercase;
                               letter-spacing:1px;font-weight:600;">Email</p>
                  </td>
                  <td style="padding:14px 18px;vertical-align:top;">
                    ${userEmail !== 'Not provided'
                      ? `<a href="mailto:${escapeHtml(userEmail)}"
                            style="font-size:15px;font-weight:600;color:#6B0F1A;text-decoration:none;">
                           ${escapeHtml(userEmail)}
                         </a>`
                      : `<p style="margin:0;font-size:15px;color:#9B9BA8;font-style:italic;">Not provided</p>`
                    }
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Course Details Section -->
          <tr>
            <td style="padding:24px 36px 0;">
              <p style="margin:0 0 14px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;
                         color:#9B9BA8;font-weight:600;">
                Course &amp; Preference
              </p>

              <table width="100%" cellpadding="0" cellspacing="0"
                style="border-radius:12px;overflow:hidden;margin-bottom:10px;">
                <tr>
                  <td width="50%" style="padding:0 5px 0 0;">
                    <div style="background:linear-gradient(135deg,#6B0F1A,#9B1526);
                                border-radius:12px;padding:18px 20px;text-align:center;">
                      <p style="margin:0 0 4px;font-size:11px;color:rgba(255,255,255,0.6);
                                 text-transform:uppercase;letter-spacing:1px;">Course</p>
                      <p style="margin:0;font-size:17px;font-weight:700;color:#ffffff;">${escapeHtml(course)}</p>
                    </div>
                  </td>
                  <td width="50%" style="padding:0 0 0 5px;">
                    <div style="background:linear-gradient(135deg,#B8860B,#D9A62E);
                                border-radius:12px;padding:18px 20px;text-align:center;">
                      <p style="margin:0 0 4px;font-size:11px;color:rgba(255,255,255,0.75);
                                 text-transform:uppercase;letter-spacing:1px;">Session Type</p>
                      <p style="margin:0;font-size:17px;font-weight:700;color:#ffffff;">${escapeHtml(mode)}</p>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message (if any) -->
          ${userMsg ? `
          <tr>
            <td style="padding:24px 36px 0;">
              <p style="margin:0 0 14px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;
                         color:#9B9BA8;font-weight:600;">
                Student's Message
              </p>
              <div style="background:#F6F3F1;border-radius:12px;padding:18px 20px;
                          border-left:3px solid #D9A62E;">
                <p style="margin:0;font-size:15px;color:#14213D;line-height:1.6;
                           font-style:italic;">"${escapeHtml(userMsg)}"</p>
              </div>
            </td>
          </tr>
          ` : ''}

          <!-- Quick Actions -->
          <tr>
            <td style="padding:28px 36px 0;">
              <p style="margin:0 0 14px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;
                         color:#9B9BA8;font-weight:600;">
                Quick Actions
              </p>
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-right:10px;">
                    <a href="https://wa.me/${(phone || '').replace(/[^0-9]/g, '')}"
                      style="display:inline-block;background:#25D366;color:#ffffff;
                             text-decoration:none;padding:12px 22px;border-radius:10px;
                             font-size:14px;font-weight:700;">
                      WhatsApp ${escapeHtml(name.split(' ')[0])}
                    </a>
                  </td>
                  ${userEmail !== 'Not provided' ? `
                  <td>
                    <a href="mailto:${escapeHtml(userEmail)}?subject=Your Demo Request — ${escapeHtml(course)}&body=Hi ${escapeHtml(name.split(' ')[0])},%0A%0AThank you for requesting a free demo for ${escapeHtml(course)}. I'll be in touch shortly to schedule your session.%0A%0AWarm regards,%0ASwarnalata ma'am%0AVaishnavi Language Academy"
                      style="display:inline-block;background:#6B0F1A;color:#ffffff;
                             text-decoration:none;padding:12px 22px;border-radius:10px;
                             font-size:14px;font-weight:700;">
                      Reply by Email
                    </a>
                  </td>
                  ` : ''}
                </tr>
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:28px 36px 0;">
              <div style="height:1px;background:#EBEBEF;"></div>
            </td>
          </tr>

          <!-- Meta info -->
          <tr>
            <td style="padding:16px 36px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <p style="margin:0;font-size:12px;color:#9B9BA8;">
                      Submitted: <strong style="color:#55555F;">${timestamp}</strong>
                    </p>
                    <p style="margin:4px 0 0;font-size:12px;color:#9B9BA8;">
                      Source page: <strong style="color:#55555F;">${escapeHtml(page)}</strong>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#14213D;padding:20px 36px;border-radius:0 0 16px 16px;">
              <p style="margin:0;font-size:13px;color:rgba(255,255,255,0.5);text-align:center;">
                Vaishnavi Language Academy &nbsp;·&nbsp; This is an automated notification
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
  `.trim()
}

/* ─── Sanitise HTML to prevent injection ─────────────── */

function escapeHtml(str) {
  if (!str) return ''
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

/* ─── Route: POST /api/v1/enquiries ──────────────────── */

app.post('/api/v1/enquiries', async (req, res) => {
  const {
    name, phone, email,
    courseSlug, teachingMode,
    message, sourcePage,
    _honeypot,
  } = req.body

  // Silently discard bot submissions
  if (_honeypot) {
    return res.json({ success: true, message: 'Demo request received.' })
  }

  if (!name || !phone) {
    return res.status(400).json({ success: false, message: 'Name and phone are required.' })
  }

  if (!email) {
    return res.status(400).json({ success: false, message: 'Email is required to send confirmation.' })
  }

  const course = COURSE_LABELS[courseSlug] || courseSlug || 'Not specified'

  const mailOptions = {
    from:    `"Vaishnavi Language Academy" <${process.env.GMAIL_USER}>`,
    to:      process.env.GMAIL_USER,
    replyTo: email,
    subject: `New Demo Request — ${name} | ${course}`,
    html:    buildEmailHtml({ name, phone, email, courseSlug, teachingMode, message, sourcePage }),
  }

  try {
    await transporter.sendMail(mailOptions)
    console.log(`[${new Date().toISOString()}] Email sent for: ${name} (${phone}) — ${course}`)
    res.json({ success: true, message: 'Demo request received.' })
  } catch (err) {
    console.error(`[${new Date().toISOString()}] Email error:`, err.message)
    res.status(500).json({ success: false, message: 'Failed to send notification email.' })
  }
})

/* ─── Health check ───────────────────────────────────── */

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'email-service' }))

/* ─── Global error handler ───────────────────────────── */
app.use((err, req, res, _next) => {
  console.error(`[${new Date().toISOString()}] Unhandled error on ${req.method} ${req.path}:`, err.message)
  res.status(500).json({ success: false, message: 'Server error: ' + err.message })
})

/* ─── Start ──────────────────────────────────────────── */

app.listen(PORT, () => {
  console.log(`Email service running on http://localhost:${PORT}`)
})
