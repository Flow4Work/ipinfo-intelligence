# IPinfo Intelligence

A data-backed growth workspace built for the **IPinfo - Senior Product Manager** role.

- Live demo: https://ipinfo-intelligence.vercel.app
- Job posting: https://ipinfo.applytojob.com/apply/7SZnLx5aWO/Senior-Product-Manager

> Unofficial portfolio by Leo Park. Not affiliated with IPinfo. Built from public data only; all figures are public estimates and observations collected on 2026-12-22.

## What's inside

| Section | Contents |
| --- | --- |
| Overview | Monthly traffic estimate (2.06M visits, +3.2% MoM) with channel mix, 21 own reviews plus 20 competitor reviews, and a competitor benchmark across MaxMind, IP2Location, Digital Element, IPGeolocation.io, ipdata, IPQualityScore, Spur, proxycheck.io, Ipregistry, BigDataCloud and DB-IP |
| Creator Scout | 85 YouTube creators scored for outreach fit, based on 1,020 sampled uploads |
| Growth Research | 237 tracked keywords, 46 community mentions and 16 partner and channel profiles from the research snapshot |
| Plan | 90-day roadmap for the role in 19 tasks |

IPinfo (ipinfo.io) is an internet data company that sells IP address intelligence - geolocation, ASN/network, privacy and VPN/proxy detection, residential proxy, company, hosted-domain and WHOIS data - through APIs, downloadable databases and cloud-platform integrations.

The live demo is read-only: every visitor gets a viewer session, with no sign-in and no access code. English is the default language; Korean is a toggle.

## Stack

Next.js 16 (App Router) - React 19 - TypeScript - Tailwind CSS 4 - SQLite (node:sqlite)

## Run locally

```bash
npm install
npm run dev     # http://127.0.0.1:6122
```
The database snapshot used by the demo lives in `seed/workspace.sqlite`.

## Notes on data and credentials

- No API keys or credentials live in this repository. Deployment-only settings are documented in `.env.example` and are set through the deployment platform's environment variables.
- Personal contact fields are stripped from viewer responses and from the published seed; the public demo shows aggregate and company data and public channel statistics only.
- Every metric is a public estimate (public review platforms, YouTube public stats, traffic estimates) and is labelled as such in the UI.
- AI-assisted features (Leo chat, the daily summary, review judgement) are closed to visitors on the public demo and run only where a model key is configured server side.

Rules for AI agents working in this repository: see `AGENTS.md`.
