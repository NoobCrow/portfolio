# Farhan Labib: portfolio

**Live demo:** [https://portfolio-lac-omega-lepimsczrp.vercel.app/](https://portfolio-lac-omega-lepimsczrp.vercel.app/)

A full-stack portfolio: React + Tailwind CSS front end, Vercel-style serverless API, optional MongoDB.

**Features:** live GitHub stats and repos, animated UI (typewriter, scroll progress, counters, project filters, Ctrl/Cmd+K command palette, dark/light theme), a working contact form, an admin dashboard (`/#/admin`) for reading messages and publishing write-ups (`/#/post/<slug>`).

## Run locally

```bash
npm install
npm run dev          # http://localhost:5173
```

`npm run dev` also serves everything in `/api` itself, so no Vercel CLI or account is needed.

- Settings live in `.env` (copy `.env.example`). `ADMIN_PASSWORD` and `SESSION_SECRET` are required for the admin login.
- Without `MONGODB_URI`, messages and write-ups are stored in `.data/store.json` (gitignored). That is for local development only.
- Edit your content in `src/data.js` (profile, skills, projects, `hiddenRepos` for GitHub repos you do not want shown).

## Deploy to Vercel

1. Create a free MongoDB Atlas cluster, make a database user, and allow network access from anywhere (Vercel IPs change). Copy the connection string.
2. Push this folder to a GitHub repo and import it in Vercel (framework: Vite; defaults are fine).
3. In **Project Settings > Environment Variables** add:

| Name | Required | Notes |
| --- | --- | --- |
| `ADMIN_PASSWORD` | yes | Long and unique |
| `SESSION_SECRET` | yes | 32+ random characters |
| `MONGODB_URI` | yes | Atlas connection string. Without it the API returns 503 on Vercel |
| `MONGODB_DB` | no | Default `portfolio` |
| `GITHUB_TOKEN` | recommended | Token with no scopes, raises the GitHub rate limit |
| `GITHUB_USER` | no | Default `NoobCrow` |
| `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` | no | Email alert for new contact messages |

4. Deploy. `vercel.json` adds security headers including a strict Content-Security-Policy.

## Security notes

- Admin session: HMAC-signed `HttpOnly`, `SameSite=Strict` cookie (`Secure` on Vercel), 8 hour lifetime; mutations also require a custom request header.
- Login and contact endpoints are rate limited (best effort, per serverless instance) and the contact form has a honeypot.
- Write-ups render through a small markdown renderer that never injects raw HTML.
- Never commit `.env`. It is gitignored.

---

[My portfolio](https://portfolio-lac-omega-lepimsczrp.vercel.app/) | [GitHub](https://github.com/NoobCrow) | [LinkedIn](https://linkedin.com/in/labibfarhan)
