# AIML Labs Private Limited

Corporate website and administrative CMS for AIML Labs Private Limited. The application uses the Next.js App Router, React, TypeScript, Tailwind CSS, Geist, Motion for React, Lucide, Node.js, PostgreSQL, and Nodemailer.

The [production handover](docs/production-handover.md) covers deployment, environment variables, API contracts, domain cutover, maintenance, and pending approvals. [render.yaml](render.yaml) is the proposed hosting configuration.

## Local development

Use Node.js 24 and pnpm 11, the versions used for verification.

```
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Check the foundation with `pnpm typecheck` and `pnpm build`. After a build, use `pnpm start` to serve it locally.

## Release commands

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
pnpm build
pnpm test:enquiries
pnpm test:admin
```

After a successful build, run `pnpm start` to serve the production build. The local route audit uses `node scripts/test-site.mjs` with `SITE_TEST_ORIGIN` pointing to the running build. Enquiry tests use a loopback SMTP sink, and admin tests use a disposable PostgreSQL-compatible database. The [deployment runbook](docs/production-handover.md#deployment-and-cutover) includes the authorized staging and production steps, the [environment reference](docs/production-handover.md#production-environment) lists required keys, and the [API reference](docs/production-handover.md#backend-api) documents endpoints.
## Structure

| Path | Purpose |
| --- | --- |
| `app/` | Root layout, global theme, and temporary shell preview at `/` |
| `components/layout/` | Responsive header and six-category More disclosure |
| `components/ui/` | Container, card, button, and button link |
| `components/sections/`, `hooks/`, `public/` | Reserved for page sections, shared hooks, and approved assets |
| `data/`, `types/` | Company details, route registry, menu order, and navigation types |
| `lib/` | Shared configuration and future server integration |

The route registry drives the header and prerendered placeholders. Add a static App Router segment at its registered path to develop a page. Get a Quote opens the quotation request page.

The root page is a shell preview. Future Node.js endpoints can use `app/api/<endpoint>/route.ts` with server-only database access in `lib/`. Set up the PostgreSQL connection, schema, migrations, and server-side credentials when the first backend feature needs them.


## Homepage content and imagery

The homepage draws its capability and stack descriptions from the [company website](https://www.ai-mllabs.com/) and [company overview](https://www.ai-mllabs.com/about/). Mission and vision are proposed copy. Industry examples describe possible applications, and project and article cards identify demonstrations and editorial drafts. The milestone uses the supplied incorporation date. The testimonials component renders when its data contains approved quotes.

Homepage imagery in `public/images/home/` was generated with the built-in image tool and prepared as WebP. Final prompts:

- **hero** — Premium abstract corporate AI website hero artwork, portrait-leaning square composition. A sculptural spherical neural network made of luminous fine blue and violet optical fibers with silver-blue nodes suspended in a very deep midnight navy (#0B1220) studio void. Layered sweeping filaments curve around flowing core, precise and modern, highest intensity in center-right, soft black navy at all four edges for blending into dark webpage. Electric royal blue with violet highlights, crystalline texture, cinematic contrast, restrained atmosphere and very high detail. No text, logo, people, frames or UI.
- **industry** — Create one landscape 3-column by 2-row edge-to-edge photo contact sheet for a premium enterprise technology website, exactly equal rectangular cells with boundaries at the thirds and half, no gutters, no borders, no typography or logos. Stylized yet believable editorial photography with consistent restrained cool blue shadows and natural light. Row 1 left: healthcare clinician in a hospital reviewing a tablet; center: banking analyst facing screens in glass office; right: university students collaborating in a modern classroom. Row 2 left: ecommerce worker organizing boxes and laptop in a retail studio; center: automated factory with industrial robotic arms; right: logistics distribution aisle with shelves and warehouse worker. Subjects centered in each cell with safe crop room.
- **editorial** — Create one landscape 3-column by 2-row edge-to-edge illustration contact sheet for a premium corporate AI site, exactly equal rectangular cells with boundaries at the thirds and half, no gutters, borders, words, numbers or logos. Cool blue and violet polished editorial style. Top left: dark enterprise data intelligence dashboard with abstract trend graphs. Top center: orderly stack of translucent documents and a luminous search signal. Top right: connected warehouse stock blocks with glowing forecast line. Bottom left: cloud of blue-violet glowing particles around an AI model core. Bottom center: technical branching blue data pipelines in 3D. Bottom right: bright analytics dashboard on a laptop in a minimal blue-lit studio. Each cell self-contained, centered and safe to crop.

## About Us

The About page uses the [published company overview](https://www.ai-mllabs.com/about/) and [capability descriptions](https://www.ai-mllabs.com/). Mission, vision, and values are proposed company copy. Update the milestone list and approved profile arrays in `data/about.ts` when new details are cleared for publication. Profile photos can be stored under `public/images/about/`.

The built-in image generator created `public/images/about/engineering-studio.webp` as an illustration. Final prompt:

> Photorealistic editorial image for an AI engineering company About page. An inviting, contemporary enterprise engineering studio with a large glass meeting room and a long meeting table, open laptops, a softly glowing wall-mounted visualization in abstract electric blue and violet, soft cool daylight through tall windows, warm material accents, crisp realistic architectural photography. Unoccupied room, no people, no identifying logos, no legible text. Landscape 4:3 composition with the table and display centered and usable in a responsive crop. The scene is illustrative and should feel practical and lived-in rather than futuristic.

## Industries

`data/industries.ts` supplies the sector cards and the ten prerendered detail pages at `/industries/[slug]`. Use cases describe potential applications and the six-step workflow is a proposed approach. Capability descriptions draw on the [published AIML Labs capabilities](https://www.ai-mllabs.com/). Service links use the registered local routes.

The built-in image generator created the four sector illustrations in `public/images/industries/`. The other six sector images are reused from the homepage. Final prompt:

> Wide edge-to-edge 2-column by 2-row editorial photography contact sheet for an enterprise technology website. Four separate equal rectangular photos meeting precisely at the midpoints with no framing, text, borders, or logos. Upper left: modern IT infrastructure workspace with an engineer walking beside blue-lit server racks. Upper right: telecommunications towers on an urban rooftop at blue hour. Lower left: aerial view of agriculture crop rows with a small surveying drone in the foreground. Lower right: professional media production editing suite with wall monitors showing abstract imagery and a seated editor from behind. Consistent professional natural light, cool blue undertones and natural greens, realistic subjects centered within their own quadrant, each framed to allow a 16:10 crop.

## Projects & Portfolio

`data/projects.ts` contains six proposed demonstration case studies, category assignments, and candidate technologies. It feeds the filterable portfolio and the statically generated `/projects/[slug]` detail pages. The demonstrations are concepts for sample data. Client references, measured outcomes, and production deployment claims require approval and supporting evidence before publication. Published technologies are attributed to the [AIML Labs website](https://www.ai-mllabs.com/).

The built-in image generator produced the six illustrative thumbnails in `public/images/projects/`. Final prompt:

> Premium editorial illustration contact sheet for a corporate AI portfolio. Landscape 3 by 2 exact equal cells, all six self-contained, precisely meet at equal thirds and midpoint with no gutters or text. Shared style: refined deep navy background, royal blue and soft violet highlights, high-quality near-photographic compositions with tasteful data overlays, state of the art but realistic, no branding, mockups or legible interface text. Top left: aerial dusk freeway interchange with flowing blue light trails and subtle data overlays. Top center: abstract clustering of customer cohorts and branching retention paths. Top right: angled laptop with sales trend line and bar chart in blue. Bottom left: open study notebook beside a laptop showing abstract academic progress data. Bottom center: clinical operations analytics with an abstract hospital floor grid and data cards, no patient information. Bottom right: online store product tiles moving through a recommendation graph. Keep main subjects centered and usable in a wide card crop.

## Contact and quotation enquiries

Contact Us and Get a Quote use the Node.js route handlers at `POST /api/contact` and `POST /api/quote`. The former proposal URL permanently redirects to `/get-a-quote`. Requests use multipart form data, a same-origin `Origin` header, and an `Idempotency-Key` UUID v4. The response uses `{ ok: true }` when SMTP accepts the message and `{ ok: false, message, errors? }` for failures.

Copy `.env.example` to `.env.local` and configure these server-side settings.

| Variable | Purpose |
| --- | --- |
| `ENQUIRY_ORIGIN` | Public origin without a trailing slash. Match the HTTPS address visitors use. |
| `ENQUIRY_TRUSTED_IP_HEADER` | Optional. Set only when the ingress overwrites this header with one trusted client IP. |
| `SMTP_HOST`, `SMTP_PORT` | SMTP endpoint. Use port 465 for implicit TLS or a STARTTLS port such as 587. |
| `SMTP_USER`, `SMTP_PASSWORD` | SMTP credentials for the company account. |
| `SMTP_FROM` | Sender email address verified with the SMTP provider. |
| `CONTACT_EMAIL` | Recipient for general contact form enquiries. Use the approved business inbox. |
| `BUSINESS_EMAIL` | Recipient for quote requests. Set to the supplied business address, `bharath@ai-mllabs.com`, for production. |
| `HR_EMAIL` | Recipient for Career Enquiry submissions. Set to `hr@ai-mllabs.com` for production. |
| `SMTP_LOCAL_TEST` | Use `0` in production. The value `1` permits unauthenticated SMTP only for `127.0.0.1`, for a local mail sink. |

Email uses the verified sender and the validated submitter address as Reply-To. The server sends HTML and plain-text versions. Quotes can carry one PNG or JPEG of up to 3 MB and 12 megapixels. The server checks the image signature and decodes and re-encodes it as JPEG before mailing. Attachments are processed in memory without exposing a public file URL.

The app applies a 10-minute limit of 60 attempts per form, plus eight per trusted client IP when configured. Accepted idempotency keys are kept in memory for one hour. These limits and receipts apply per running process. For multiple replicas or serverless workers, configure shared rate limiting at the ingress and a shared idempotency store before relying on cross-instance duplicate protection. Configure the ingress to limit upload size and enforce request timeouts.

PostgreSQL can persist submitted details when the CMS is configured. See the CMS setup below for migration and data handling. The draft Privacy Policy requires approval before collecting live enquiries.

Run `pnpm build` and `pnpm test:enquiries` to exercise the production handlers with a loopback SMTP sink and reserved test addresses. The sink captures messages in memory and has no forwarding path. SMTP relay acceptance does not establish inbox delivery.

## Training, internships, and careers

The More menu links to the six learning and career pages. `/training-programs` permanently redirects to `/training`, and the ten routes under `/training/[slug]` are generated from `data/training.ts`. Program, workshop, and internship content is proposed. Student projects are illustrative. Add only HR-approved vacancies to `data/jobs.ts`. The description of company work draws on the [published Careers page](https://www.ai-mllabs.com/careers/).

`POST /api/training-enquiry`, `POST /api/workshop-enquiry`, `POST /api/internship-application`, and `POST /api/career-application` use the existing SMTP settings, same-origin checks, rate limits, and idempotency keys. All four use `HR_EMAIL`, which should be set to `hr@ai-mllabs.com` for production. Internship and career forms collect expressions of interest and require consent and a UTF-8 plain-text (.txt) resume up to 256 KB. The server decodes and re-encodes the resume under a fixed filename, sends it through SMTP, and does not store it in the app. Publish the approved privacy policy before collecting live profiles.

The built-in image generator created the conceptual learning studio illustration at `public/images/learning/technology-studio.webp`. Final prompt:

> Editorial architectural photograph for a professional technology learning and careers page, landscape 4:3, a spacious modern computer learning studio without people, three desks with monitors displaying abstract blue and violet data charts, open notebook, soft neutral daylight, royal blue and muted violet lighting accents, deep navy framing, left and right edges suitable for cropping, polished realistic photography, no readable words, logos or branding.

## Resources

The More menu links to Blog & Insights, Case Studies, Whitepapers, FAQs, the Knowledge Hub, and News & Updates. The old `/news-and-updates` path redirects to `/news`.

- `data/blog.ts` defines articles and sections. Drafts show draft dates and use a noindex directive. Add a publication date and an optional verified author when approved. Article structured data is omitted for drafts.
- `data/case-studies.ts` reuses illustrative portfolio concepts. The detail routes show proposed approaches and learnings.
- `data/whitepapers.ts` exposes downloads only for approved papers backed by real files. Proposed topics have enquiry links.
- `data/news.ts` starts empty. Confirm announcements and publication dates before adding them.
- `data/faqs.ts` and `data/knowledge-hub.ts` provide the categorized questions and resource index.

## Company pages

The Company group in the More menu links to Team, Leadership, Culture, Mission & Vision, Company Timeline, Why Choose Us, and Company Profile. The old `/mission-and-vision` address redirects to `/mission-vision`.

Manage approved employee profiles and verified dated milestones in `data/about.ts`. Add only approved portraits, biographies, designations, background, responsibilities, and expertise. The stand-alone timeline and About page use the same milestone data. The incorporation date comes from `data/company.ts`; published positioning draws on the [company's About page](https://www.ai-mllabs.com/about/).

`data/company-content.ts` holds culture and direction drafts, the leadership-message slot, service links, and the profile PDF path. Update the draft status after management approves the relevant copy. Publish the approved PDF under `public/downloads/` and set its path in `companyPublication.profilePdf` when ready. Until then, the Company Profile page offers a request link.

## Technology

The Technology group in the More menu links to `/technology-stack`, `/artificial-intelligence`, `/machine-learning`, `/data-engineering`, `/cloud-computing`, and `/research-innovation`. The old AI and research addresses redirect to the new routes.

`data/technology-stack.ts` separates tools listed in the [published AIML Labs technology stack](https://www.ai-mllabs.com/) from informational examples. Update the published inventory only when the company confirms a tool. Topic explanations, diagrams, FAQs, and project references live in `data/technology.ts`. The ML and data engineering workflows are illustrative. Research practice descriptions are based on the company website and are separate from the example experiments. The cloud and ML pages link to NIST and Google for definitions and educational context.

## Business and partnerships

The More menu links to the partner directory, partnership form, testimonials, engagement models, business enquiries, and proposal requests. The legacy routes `/client-testimonials` and `/request-a-proposal` redirect to `/testimonials` and `/request-proposal`. The existing Get a Quote form remains at `/get-a-quote`.

`data/business.ts` holds approved partner and testimonial entries, suggested partnership categories, and proposed engagement models. Add names, feedback, partner websites, and logos only after publication approval. Approved testimonials feed the company site and the homepage from the same data.

`POST /api/partnership-enquiry`, `POST /api/business-enquiry`, and `POST /api/proposal-request` use the existing same-origin checks, server validation, process-local rate limits, idempotency keys, and SMTP transport. All three send to the configured `BUSINESS_EMAIL`; set it to `bharath@ai-mllabs.com` for production. Use the existing verified `SMTP_FROM`, `SMTP_*` credentials, and `ENQUIRY_ORIGIN`. The forms require consent and link to the existing Privacy Policy route, which needs approved content before collecting live enquiries. The integration tests use a loopback SMTP sink and reserved test addresses.

## Corporate information and legal review

The Corporate menu includes Certifications, Privacy Policy, Terms and Conditions, Cookie Policy, Compliance, and Downloads. The previous `/compliance-and-policies` URL permanently redirects to `/compliance`.

`data/legal-policies.ts` contains review drafts. Each policy has an independent approval flag in `data/policy-status.ts`. Draft pages display an approval notice and are marked `noindex`; the shared enquiry form identifies the draft Privacy Policy. Before collecting live enquiries, have legal or management confirm the effective dates, deployment and mail providers, hosting and mailbox retention, user request procedures, and the deployed cookie inventory. The draft cookie descriptions refer to the application code, not an audit of CDN or hosting cookies.

`data/corporate-documents.ts` contains the public approval lists for certifications and corporate documents. Keep the lists empty until genuine material is approved. Put approved PDF files directly under `public/downloads/` and register their exact paths. Download and evidence links require a real local PDF with a PDF signature. Certification dates are checked at request time, so a dated credential stops appearing after its configured validity period.

## CMS setup

Set DATABASE_URL to a PostgreSQL connection string and ADMIN_ORIGIN to the site's exact origin. Use HTTPS in production. For local development use http://127.0.0.1:3000 and open that same address. The public site can run without PostgreSQL, with CMS entries disabled and enquiries continuing through the existing email path.

Run pnpm db:migrate before starting the application. The migration creates the aiml_cms schema. Use a migration account with DDL privileges and a separate application database account with the schema and table access required by the CMS. Restrict database and backup access to authorized operators.

Provision the first account with pnpm admin:create-user. Provide ADMIN_BOOTSTRAP_EMAIL and ADMIN_BOOTSTRAP_PASSWORD as temporary process environment variables. Use a unique password of at least 15 characters and no more than 256 bytes. Clear the bootstrap values after the command. ADMIN_BOOTSTRAP_ROLE defaults to admin. The editor role manages content and media, and the staff role manages enquiries. Both can change their own passwords. An operator can deactivate an account in aiml_cms.admin_users to revoke access.

Start the app with pnpm dev and open /admin/login. Use the media library in Settings to upload photos, then select them in the editor. Saving records a draft. Publishing updates the public listing and detail. Existing source entries can be replaced or hidden through the CMS. Editorial links elsewhere on the site are curated separately.

When PostgreSQL is enabled, successful form validation can create a submission record before email delivery. Use the delivery column to monitor failures. Existing mail predating the migration is not imported. Enquiry attachments remain in the delivery mailbox. CSV exports include selected contact and status fields and omit enquiry bodies and internal notes. Confirm the organization's retention policy before enabling this feature with live submissions.

Run pnpm build, then pnpm test:admin for the integration suite using an isolated PostgreSQL-compatible PGlite database and local SMTP sink. Run pnpm test:enquiries for the mail-only regression suite.

Set ADMIN_TEST_CHROME to the path of a local Chrome executable to include the optional headless desktop and mobile browser checks in pnpm test:admin.

## Website audit

Set SITE_ORIGIN to the public HTTPS origin with no trailing slash if it differs from the existing AIML Labs origin. Run pnpm lint, pnpm typecheck and pnpm build. Start the built application and run node scripts/test-site.mjs with SITE_TEST_ORIGIN pointing at that instance. Set SITE_TEST_CHROME to a local Chrome executable for the viewport and axe checks.

Analytics defaults to disabled. After company approval and privacy disclosures, configure ANALYTICS_ENABLED, ANALYTICS_SCRIPT_URL and ANALYTICS_WEBSITE_ID for an approved Umami instance. The website identifier is public. Keep administrator credentials and provider API secrets server-side. The optional integration sends public page paths and omits query strings. Set a TLS-only policy and HSTS at the verified production HTTPS proxy.
