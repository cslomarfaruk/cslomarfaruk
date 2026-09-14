### Hi, I'm Omar Faruk 👋

I'm a **Full-Stack & DevOps Engineer** based in Sylhet, Bangladesh. I graduated in Computer Science & Engineering from Sylhet Engineering College (affiliated with Shahjalal University of Science & Technology - SUST).

I specialize in designing and operating high-reliability web platforms, backend systems, and containerized Linux infrastructure. I care deeply about clean architecture, transactional data integrity, defensive API security, and fast, accessible user interfaces.

---

### 🚀 Flagship Project: Sylhet Engineering College Admission Portal

The complete undergraduate admission management infrastructure built for Sylhet Engineering College.

- **Scale & Impact:** Successfully processed thousands of applicants across 2 consecutive admission cycles with 99.9% uptime and zero downtime during peak deadline traffic.
- **Key Systems Built:** Automated board eligibility verification, time-limited SMS OTP 2FA, SSLCommerz dual-path payment settlement (idempotent IPN webhooks), client-side cropped image pipelines with server-side `sharp` processing, dynamic PDF admit cards & attendance rosters, and an algorithmic exam seat allocation engine.
- **Infrastructure:** Docker Compose on Ubuntu Linux VPS, Traefik v2.11 reverse proxy with automated Let's Encrypt TLS, Cloudflare WAF & Turnstile anti-bot defense, and MySQL 8.0 with connection pooling.
- **Explore:**
  - 🌐 [Live Production Portal](https://admission.sec.ac.bd)
  - 📖 [Technical Architecture Case Study](https://devcsl.tech/projects/sec-admission-portal)
  - 💻 [Showcase Repository](https://github.com/cslomarfaruk/sec-admission)
  - 🎨 [Figma Design Prototype](https://www.figma.com/design/mQLbD97pdbG5IkjiZ3ffme/admission.sec.ac.bd)

---

### 🛠️ Core Technical Stack

```
Frontend:          Next.js (App Router), React, Tailwind CSS, Framer Motion
Backend & APIs:    Node.js, REST APIs, Webhooks, JWT Auth (jose), Sharp
Databases:         MySQL, PostgreSQL, Prisma, Connection Pooling (mysql2)
DevOps & Cloud:    Ubuntu Linux, Docker Compose, Traefik, Nginx, Git CI/CD
Security & Edge:   Cloudflare WAF, Turnstile CAPTCHA, Rate Limiting, SSL/TLS
Tools & Formats:   jsPDF, AutoTable, SheetJS (xlsx), Figma, Git, Bash Scripting
```

---

### 📐 How I Build Software

- **Defensive Engineering:** Assume network requests can drop, clients can disconnect mid-payment, and bad actors will script against public forms. Validate on the client, sanitize strictly on the server, and make all mutating webhooks idempotent.
- **Zero Fluff UI:** Prioritize skeleton screens, clear visual hierarchy, and sub-second interactions over heavy animations and slow external dependencies.
- **Self-Healing Infrastructure:** Containerized workloads with automated pre-flight SQL backups, isolated internal bridge networks, and one-command rollback capabilities.

---

### 📬 Connect & Inquiries

- **Portfolio:** [devcsl.tech](https://devcsl.tech)
- **Email:** [cslomarfaruk@gmail.com](mailto:cslomarfaruk@gmail.com)
- **WhatsApp:** [+880 1839 467728](https://wa.me/8801839467728)
- **LinkedIn:** [Omar Faruk](https://linkedin.com/in/cslomarfaruk)
