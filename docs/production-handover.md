# AIML Labs production handover

This release is prepared for an authorized staging deployment. The workspace has no Git commits or remote, and this handover does not change live DNS, hosting, or email.

## Routes and features

| Area | Working routes |
|---|---|
| Main | `/`, `/about`, `/services`, `/industries`, `/projects`, `/contact`, `/get-a-quote` |
| Learning and careers | `/training`, `/internships`, `/careers`, `/student-projects`, `/workshops`, `/placement-assistance` |
| Resources | `/blog`, `/case-studies`, `/whitepapers`, `/faqs`, `/knowledge-hub`, `/news` |
| Company | `/team`, `/leadership`, `/culture`, `/mission-vision`, `/company-timeline`, `/why-choose-us`, `/company-profile` |
| Technology | `/technology-stack`, `/artificial-intelligence`, `/machine-learning`, `/data-engineering`, `/cloud-computing`, `/research-innovation` |
| Business | `/partners`, `/become-a-partner`, `/testimonials`, `/engagement-models`, `/business-enquiries`, `/request-proposal` |
| Corporate | `/certifications`, `/privacy-policy`, `/terms-and-conditions`, `/cookie-policy`, `/compliance`, `/downloads` |
| Detail templates | `/blog/[slug]`, `/case-studies/[slug]`, `/projects/[slug]`, `/industries/[slug]`, `/training/[slug]`. Service, internship, and career detail routes require a published CMS entry. |
| Admin | `/admin/login`, `/admin/dashboard`, seven content sections under `/admin`, `/admin/enquiries`, `/admin/settings`. |
| Discovery | `/sitemap.xml`, `/robots.txt`. `/support` and `/gallery` are reachable placeholders and intentionally excluded from the sitemap. |

The app includes a responsive mega menu, project and learning detail pages, blog and resource filtering, accessible forms, and a CMS with separate draft and published content. SEO handles canonical and sharing metadata, breadcrumbs, and eligible structured data. Staff can triage enquiries, add internal notes, and export a summary. Newsletter subscription is outside the current implementation.

## Production environment

| Variable | Purpose |
|---|---|
| `SITE_ORIGIN` | Public HTTPS canonical origin. Use `https://www.ai-mllabs.com` for production. |
| `ADMIN_ORIGIN`, `ENQUIRY_ORIGIN` | Exact origin serving each feature. Match the staging hostname in staging and the canonical hostname at cutover. Leave off trailing slashes. |
| `DATABASE_URL` | Secret PostgreSQL connection string for the application role. Use the private connection route and TLS settings required by your provider. |
| `REQUIRE_CMS_DATABASE` | Set `true` for production readiness checks. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | Authenticated SMTP and verified sender. Use 587 with STARTTLS or 465 with implicit TLS. Keep credentials in hosting secrets. |
| `CONTACT_EMAIL`, `BUSINESS_EMAIL`, `HR_EMAIL` | Owner-approved recipient mailboxes. Set all three to controlled test addresses in staging before testing. |
| `ENQUIRY_TRUSTED_IP_HEADER` | Optional header overwritten by a trusted ingress with a single client IP. |
| `SMTP_LOCAL_TEST` | Leave at `0` outside the isolated loopback tests. |
| `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD`, `ADMIN_BOOTSTRAP_ROLE` | Temporary account provisioning variables for the CLI. Clear them afterwards. |
| `ANALYTICS_ENABLED`, `ANALYTICS_SCRIPT_URL`, `ANALYTICS_WEBSITE_ID` | Optional approved Umami setup. Leave disabled pending company approval and privacy disclosure. |

Authentication uses database-backed sessions with random opaque tokens. Passwords are salted and hashed with scrypt. HTTPS uses Secure, HttpOnly, SameSite cookies. Roles separate content and enquiry access. Administrative mutations require same-origin requests and session-bound CSRF tokens. Database queries bind input parameters and important actions are audited. The app has no independent session signing key to configure.

CMS images are validated and re-encoded, stored in PostgreSQL, and served from generated UUIDs. Enquiry attachments go to the configured SMTP destination. Include the database and approved download assets in the backup plan.

## Backend API

| Method and path | Contract |
|---|---|
| `GET /api/health` | Generic readiness JSON. With a configured database it checks connectivity and the core tables. With `REQUIRE_CMS_DATABASE=true` it returns 503 if the required database is unavailable. |
| `POST /api/contact`, `/api/quote` | General contact and quote. Optional quote image is validated and re-encoded. |
| `POST /api/training-enquiry`, `/api/workshop-enquiry`, `/api/internship-application`, `/api/career-application` | Learning and HR enquiries. Applications support a validated plain-text résumé. |
| `POST /api/partnership-enquiry`, `/api/business-enquiry`, `/api/proposal-request` | Business submissions with required consent. |
| `POST /api/admin/[action]` | Internal UI actions: login, logout, password, content, upload, delete-media, enquiry, and export. Roles apply to every protected action. |
| `GET /api/cms-media/[id]` | Public JPEG when attached to published content. Draft images require an authorized session. |

Public forms send form data and a UUID `Idempotency-Key`. Retrying the same submission should reuse that key. The API reports validation errors, rate limits, and mail failures as JSON. PostgreSQL preserves idempotency and delivery state across instances when configured. Public rate limits still need shared ingress enforcement for multi-instance deployment. The forms use `data/enquiry-forms.ts` as the field and upload contract.

## Deployment and cutover

1. Review the source and files to be staged before creating the first commit in the owner-approved GitHub repository. Verify ignored secrets and generated files again after staging. Protect the release branch and require the checks below. Keep production secrets in the platform.
2. Use a paid Render Node web service with a managed PostgreSQL database in the same region. The supplied Blueprint selects Singapore and a 1 CPU / 2 GB service as a starting point. Confirm region, sizing and pricing with the owner before provisioning. The Blueprint omits the production domain and disables automatic redeploys and preview environments. [Render Next.js deployment](https://render.com/docs/deploy-nextjs-app) · [SMTP constraints](https://render.com/articles/can-i-send-email-over-smtp-from-render)
3. Provision the database privately. Use an owner/migration role to run `pnpm db:migrate` and create the first admin with `pnpm admin:create-user`. Supply a separate runtime role with schema usage and required table DML and sequence permissions. Restrict external access, enable backups, and test a restore. Run later migrations ahead of the traffic switch. Do not put the migration role or bootstrap password in the hosting service.
4. Deploy to an approved staging hostname. Keep recipient addresses pointed to a controlled inbox or SMTP sandbox. Verify readiness, auth, all form destinations and privacy consent, unpublished content and image access, sitemap, and error handling. Inspect the build and application logs without exposing secrets or personal data.
5. Export current DNS records, inventory old public URLs, and approve a redirect map and rollback target. After authorization, add `www.ai-mllabs.com` to the Render service, apply only the platform-provided web records, and preserve MX and mail authentication records. Confirm TLS issuance, HTTP-to-HTTPS and apex-to-www redirects, correct origins, canonical URLs, sitemap and robots, and operational monitoring. [Render custom domains](https://render.com/docs/custom-domains)
6. If cutover fails, restore the previous web DNS records and previous healthy service release. Preserve the database for investigation. Roll back an incompatible database change only through an approved migration or tested restore plan.

## Approval backlog

| Owner | Approval needed |
|---|---|
| Management | Team and leadership names, biographies, responsibilities, headshots, mission, vision, culture, milestones, differentiators, and profile PDF. |
| Services and engineering | Service catalogue, technology capabilities, research claims, production results, case studies, client permissions, metrics and statistics. |
| HR | Training and workshop content, internship terms and availability, placement wording, and verified job openings. |
| Business | Partners, logo rights, testimonials, engagement terms, approved whitepapers and sales documents. |
| Legal and operations | Privacy, terms and cookies, data retention, certification evidence, compliance statements, analytics disclosures, and approved downloads. |
| Site owner | Hosting spend, repository and DNS authorization, production mail routing and approved test recipient, old URL redirect inventory and readiness sign-off. |

## Maintenance

Run frozen install, TypeScript, ESLint, production build, enquiry and admin tests, and the HTTP/Chrome audit for every release. Review dependency advisories and access logs. Revoke inactive admin accounts, rotate credentials, and periodically test backups. Review failed mail delivery and storage retention under the approved policy. The deployment team should validate the final HTTPS configuration and gather real-user performance data after launch.


## Domain baseline

On 14 December 2026, HTTPS returned 200 and passed local certificate verification for both www.ai-mllabs.com and ai-mllabs.com. Plain HTTP returned 301 to the corresponding HTTPS hostname. The apex HTTPS endpoint did not redirect to www during that check. Verify the apex redirect and review legacy URL mappings after staging approval, before switching traffic. This baseline reflects the existing public site.

## Release verification

The frozen dependency installation, TypeScript, ESLint, and production build passed. The npm advisory check returned zero known vulnerabilities. The Render file passed validation against the official JSON Schema. The source scan found no matches for the checked private-key, token, or credential-bearing connection-string patterns. This workspace had no commit history to scan or remote to verify.

The local production audit inspected 94 public URLs, including 8 redirects, 198 anchor references, and 25 assets. Chrome inspected 86 content pages at 390, 768, 1024, 1440, and 1920 px, and passed the automated axe checks. It exercised desktop and mobile navigation, keyboard FAQ controls, project and resource search, blog pagination, and the technology filter. Desktop and mobile renders of Home, Contact, Projects, and Blog were captured for visual spot checks.

Both backend suites passed using disposable PostgreSQL-compatible storage and a loopback SMTP sink. The readiness endpoint returned 200 with a migrated database and 503 when the application required PostgreSQL and none was configured. The managed production database, actual provider delivery, and post-cutover DNS and TLS remain to be verified during an authorized rollout.
