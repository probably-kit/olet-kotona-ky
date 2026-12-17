# Olet kotona Ky

## Review status

Approved for local development. No pushes until user provides GitHub URL. Use localhost for now. Keep main linear. Each numbered task goes to a fresh sol_implementer with this plan, full task and read paths. Sol commits once after all four checks. Architect reviews diff and repeats checks before each `git push origin main`. Stop on push failure. No history rewrites.

## Source and routes

Each row has a prefix /fi, /en or /ru. Inclusive one-based lines in content/about.{fi,en,ru}.txt. Each line owns its trailing CRLF if present. The canonical reading order is story → services → plan reference → payment → objective. Keep the objective at the end of Payment and reuse it on Home as the introduction, as planned. No new marketing copy.

| Page key and suffix | FI | EN | RU |
|---|---|---|---|
| home (empty) | 60–62 | 70–73 | 77–79 |
| about /about | 1–40 | 1–50 | 1–54 |
| services /services | 41–55 | 51–64 | 55–71 |
| services, closing plan reference | 56–57 | 65–66 | 72–73 |
| payment /payment | 58–59 then 60–62 | 67–69 then 70–73 | 74–76 then 77–79 |
| plan /omavalvonta | localized intro and original Finnish PDF in all locales | same | same |
| contact /contact | verified contact fields only | same | same |

Story paragraph starts FI 1,9,15,16,18,25,35 · EN 1,10,18,21,24,32,44 · RU 1,10,18,23,26,35,47. Keep line 40 inside the EN and RU paragraphs. Service lead includes FI 41–42, EN 51, RU 55. Ten original item starts FI 43,46,47,48,49,50,51,52,54,55 · EN 52,55,57,58,59,60,61,62,63,64 · RU 56,59,61,63,64,65,67,68,70,71. Keep the ten full items unchanged in a semantic list, with the original lead and closing reference. Home repeats the complete lead and first item with a Services link.

Contact and footer use Olet kotona Ky, 040 724 0126 (tel:+358407240126), pippuriirina@gmail.com (mailto), Larumonkatu 16, 38700 Kankaanpää and 3668813-4. PDF cover and §1 are the sources. Serve content/Omavalvontasuunnitelma Olet kotona Ky.docx.pdf at /omavalvontasuunnitelma.pdf unchanged. Offer same-tab view and download links.

## Structure and contracts

Use a small typed dictionary. Three fixed languages and six pages require no plural rules or runtime translation library. Plain CSS and native controls keep reading and keyboard behavior predictable.

- src/locales/{fi,en,ru}.json hold exact source strings. src/i18n.ts defines Lang = 'fi' | 'en' | 'ru', Page = 'home' | 'about' | 'services' | 'payment' | 'plan' | 'contact'. Each src/locales/{fi,en,ru}.ts exports an object satisfying Copy. Aggregate with satisfies Record<Lang, Copy>. No partial dictionaries, casts, fallback prose or any.
- Copy requires pages: Record<Page,string> plus string fields hero, skip, nav, language, call, phone, email, address, id, intro, view, download, description. Shared language names use Record<Lang,string>. See exact values below.
- src/passages.ts returns readonly slices typed {start:number, end:number, text:string} using checked line offsets and the ranges above. src/routes.ts owns suffixes and locale validation. src/contact.ts owns the shared constants.
- TS prop interfaces in matching component files. RouteProps {lang:Lang, page:Page}. App() requires no props. LayoutProps extends RouteProps {children:ReactNode}. HeaderProps, LanguageSwitcherProps and HeadProps extend RouteProps. LocaleProps {lang:Lang} for Footer, ContactDetails, CallLink and each page. PassageProps {lang:Lang, start:number, end:number, text:string}. ServiceListProps {lang:Lang, overview:boolean}. Use React text nodes with white-space:pre-wrap and overflow-wrap:anywhere. No HTML injection.

## Site-authored strings

Every cell below is **site-authored**, ordered FI, EN, RU. Keys under pages supply navigation and H1 except Home uses hero for H1. Shared site-authored language links are “Suomi”, “English”, “Русский”, each marked with its own lang. Shared brand and contact data above are sourced. No other visible or accessible labels without review.

| Key | fi | en | ru |
|---|---|---|---|
| pages.home | Etusivu | Home | Главная |
| pages.about | Meistä | About us | О нас |
| pages.services | Palvelut | Services | Услуги |
| pages.payment | Maksutavat | Payment options | Способы оплаты |
| pages.plan | Omavalvonta | Self-monitoring plan | План самоконтроля |
| pages.contact | Yhteystiedot | Contact | Контакты |
| hero | Kotihoitoa Kankaanpäässä | Home care in Kankaanpää | Уход на дому в Канкаанпаа |
| skip | Siirry sisältöön | Skip to content | Перейти к содержанию |
| nav | Päävalikko | Main menu | Главное меню |
| language | Kieli | Language | Язык |
| call | Soita | Call | Позвонить |
| phone | Puhelin | Phone | Телефон |
| email | Sähköposti | Email | Электронная почта |
| address | Postiosoite | Postal address | Почтовый адрес |
| id | Y-tunnus | Business ID | Идентификатор предприятия |
| intro | Olet kotona Ky:n omavalvontasuunnitelma on saatavilla suomeksi PDF-muodossa. | The Olet kotona Ky self-monitoring plan is available in Finnish as a PDF. | План самоконтроля Olet kotona Ky доступен на финском языке в формате PDF. |
| view | Avaa PDF | Open PDF | Открыть PDF |
| download | Lataa PDF | Download PDF | Скачать PDF |
| description | Olet kotona Ky tarjoaa kotihoitoa Kankaanpäässä. | Olet kotona Ky provides home care in Kankaanpää. | Olet kotona Ky оказывает услуги по уходу на дому в Канкаанпаа. |

Site-authored templates for every locale use `{H1} – Olet kotona Ky` for title, `{H1}. {description}` for meta description and `{call} 040 724 0126` for phone CTA. Reuse pages.plan and pages.services for text links.

## Visual direction and acceptance

Use the PDF cover’s house and heart line and handwritten gold wordmark, cropped above the Finnish tagline and personal details, with a readable dark brand name beside it. Cream #FFFCF3, paper #FFFFFF, ink #28231F, cover gold #D2AD71 for decoration only, deep brown #70471E for links and filled call button with white type, focus #005A65. Use Georgia headings and Arial body with system fallbacks. H1 clamp(2.25rem,5vw,4rem), H2 1.75rem, body 1.25rem/1.65, controls 1.125rem minimum. Space 4/8/12/16/24/32/48/72px. Limit prose to 72ch, shell 1160px, side padding 20px mobile and 48px desktop.

Home pairs the intro and call link with an enlarged decorative house drawing on the right at 900px and above. On mobile keep the mark only in the header. Separate the overview with a fine gold rule. Use a single reading column on interior pages. Avoid card grids, moving content and external fonts.

WCAG AA target. Body contrast ≥4.5:1 and control boundaries ≥3:1. Visible 3px focus ring with 4px offset, underlined links, 48px targets, wrapping navigation, skip link, landmarks, one H1, ordered headings, aria-current, route focus on main, no forced motion. Check keyboard, 320px reflow, 200% zoom and reduced motion. No automatic PDF fetch or third-party requests. Keep JS under 120 KiB gzip and optimized logo under 100 KiB.

URL wins. Root uses valid saved language from localStorage key olet.lang or fi, tolerate storage exceptions. Invalid paths replace to locale home or /fi. Switching preserves page. Set html lang, title, description, canonical and absolute alternate hreflang fi/en/ru plus x-default pointing to corresponding FI page using current origin at runtime and approved production origin at build time. Support direct loads with static HTML for each localized path and root redirect via React Router.

## Integrity

Compare UTF-8 bytes from JSON with disk. No trimming, newline conversion, Unicode normalization, entity decoding or punctuation changes. Verify canonical slices rejoin exactly with no skipped or overlapping offsets. Test actual rendered client nodes per route via React server rendering and compare escaped text against source ranges including repeats. Keep raw CRLF intact before browser parsing. Approved display exceptions for English only, applied to text nodes with exact range checks. Decode &amp;quot; and &amp;#39; on lines 29 and 39 to straight quotes, replace the starred word on line 20 with an em element containing lähihoitaja and suppress the final backtick on line 73. Keep stored bytes unchanged. Check PDF SHA-256 at source and compare emitted bytes. Negative tests mutate only in-memory fixtures.

## Implementation tasks

1. Scaffold Vite. Read content/about.{fi,en,ru}.txt, inspect content/*.pdf by hash. At D:/websites create minimal Vite React TypeScript ESM project manually using npm, react-router, strict TS, ESLint flat typescript-eslint recommended with explicit any forbidden. Own only package.json, package-lock.json, tsconfig.json, vite.config.ts, eslint.config.js, index.html, src/main.tsx, src/locales/{fi,en,ru}.json, scripts/check-content.mjs, .gitignore, .gitattributes and stage original content/ unchanged. Render only company name Olet kotona Ky in fi main h1, no demo assets. Provide dev, preview, typecheck, lint, build (typecheck then vite build), check:content scripts. Generate each JSON { "source": string } programmatically from exact UTF8 file, compare Buffer bytes against originals in check:content and pin PDF SHA256 C3F77FE746FD5AFC6D404AA2DE282F8E58AC1C79564B1C9D11F6A459CDED7A08. Set /content/** -text before staging. Ignore node_modules, dist, .env*, logs, tsbuildinfo, .codex, markitdown/, editor files. Run npm run typecheck, npm run lint, npm run build, npm run check:content and verify staged source hashes. Commit only these files as "task 1: scaffold Vite React TypeScript" if all pass. No push.

For each remaining task read PLAN.md, package.json, relevant sources in content/ and the prior contracts imported by the named files. Only edit listed paths. Apply all four gates from task 1 to every commit. Each title below follows the task N prefix.

2. Define localized copy and content ranges. Create src/i18n.ts, src/locales/{fi,en,ru}.ts, src/contact.ts, src/passages.ts. Extend scripts/check-content.mjs via Vite ssrLoadModule for range tests. Verify every key against the table, a missing key fails tsc, and a single changed character or swapped slice fails integrity checking.

3. Add language routing. Create src/routes.ts, src/App.tsx, src/components/{Layout,Header,LanguageSwitcher,Footer,CallLink,ContactDetails}.tsx, src/styles.css and wire src/main.tsx. Use the specified tokens and shell. Initially show page H1 only inside main. Verify 18 routes, back/forward, invalid paths, saved preference, storage failure, keyboard and focus.

4. Publish the self-monitoring plan and contacts. Edit vite.config.ts to serve original bytes during dev and emit the named PDF asset at build. Add src/pages/{Plan,Contact}.tsx, wire src/App.tsx and extend src/styles.css and scripts/check-content.mjs. Verify both links, PDF response type and built hash, all contact values, tel and mailto targets and localized intro.

5. Render story and payment. Add src/components/Passage.tsx and src/pages/{About,Payment}.tsx. Update src/App.tsx, src/styles.css and scripts/check-content.mjs. Mark each passage with data attributes for locale and line range. Verify rendered HTML text per range in all languages against independently escaped source, including blank lines and approved English treatment.

6. Render approved services. After recording the decision here, add src/components/ServiceList.tsx and src/pages/Services.tsx. Update src/App.tsx, src/styles.css and scripts/check-content.mjs. Check lead, all ten items, closing reference and plan link against approved presentation and order. No unapproved availability claims.

7. Build the home page and apply the brand. Add src/pages/Home.tsx, public/brand.webp and public/house.webp from the approved cover artwork. Edit src/components/Header.tsx, src/App.tsx, src/styles.css and scripts/check-content.mjs. Use decorative empty alt with adjacent brand name and explicit dimensions. Verify hero, approved overview, service link, phone CTA, all repeated source slices and mobile layout.

8. Generate localized metadata. Add src/components/Head.tsx and scripts/prerender.mjs, edit src/App.tsx, index.html and package.json. Share metadata generator via Vite SSR and write 18 localized index.html files after build with route-specific head and empty React mount. Read production origin from VITE_SITE_ORIGIN with localhost:4173 for local preview. Test every route and reciprocal language link on direct load and navigation.

9. Verify release. Add tests/site.spec.ts, playwright.config.ts and README.md, update package.json, package-lock.json and tsconfig.json for Playwright and axe checks. Exercise 18 routes in preview, language persistence, keyboard, reduced motion, overflow at 320 and 1280px, metadata, PDF and CTA. Check zoom manually. Record install, dev, check, build, preview, origin configuration and static hosting instructions. Return defects to the owning implementer before acceptance.

10. Integrate supplied photos. Read f/foto Olet kotona Ky/ (review sheet output/playwright/photos.jpg), PLAN.md, src/styles.css, src/pages/{Home,About,Services,Contact}.tsx, tests/site.spec.ts and scripts/check-content.mjs. Own those four pages, src/styles.css, public/photos/*.webp, tests/site.spec.ts and .gitignore. Use local image encoding to create proportional WebP derivatives without EXIF at maximum 1080px width (never upscale), aim under 180 KB each. Ignore /f/ and commit only derivatives. Keep all originals untouched. Use these decorative images with empty alt, intrinsic dimensions, rounded 16px corners, no overlays or added text. Keep header logo and favicon. Replace Home house with 3.jpg as a generous square kitchen photo on right desktop, full width 16:9 after CTA below 900px. Load hero eagerly. About uses IMG_20260530_175559.jpg at natural ratio to right of first story paragraphs on wide screens (float right 29%, 32px gap, keep text readable), below first paragraph on small screens. Preserve every passage and boundary. Services ends with a triptych of IMG_20220730_071105.jpg, IMG_20221225_152215.jpg and IMG_20261004_183117.jpg in that order, equal square tiles with 16px gaps, 8px on phones, lazy loaded. Contact places 1.jpg beside details at 900px and above and below them otherwise. Match existing cream, gold and brown. Add focused Playwright assertions for decoded images and no missing assets. Run all four gates and npm test. Commit as task 10: integrate supplied photography. No push.

11. Deploy to GitHub Pages. User has requested a new GitHub repository and live Pages site, superseding local-only instructions. Read PLAN.md, package.json, vite.config.ts, src/routes.ts, src/App.tsx, src/main.tsx, src/components/{Header,Head}.tsx, src/pages/*.tsx, scripts/*.mjs and tests/site.spec.ts. Own vite.config.ts, src/main.tsx, src/components/{Header,Head}.tsx, src/pages/*.tsx, src/vite-env.d.ts if needed, scripts/prerender.mjs, scripts/check-content.mjs if needed, README.md, .github/workflows/pages.yml. Support VITE_BASE_PATH=/olet-kotona-ky/ and VITE_SITE_ORIGIN=https://probably-kit.github.io at build while preserving root defaults. Use Vite BASE_URL, BrowserRouter basename and consistent URLs including all public assets, PDF, canonical and hreflang, keeping per-route index.html output. GitHub Actions on main push and workflow_dispatch runs npm ci, typecheck, lint, build and content verification on Node 24, deploys only dist via official Pages actions with scoped permissions and github-pages environment. Keep content and client strings unchanged. Verify default gates, tests and a Pages subpath build with real direct loads, switching language, images, PDF and metadata. Commit locally as task 11: deploy site to GitHub Pages. Architect handles push.

12. Refresh navigation, actions and mobile layout. Read PLAN.md, src/styles.css, src/components/{Header,LanguageSwitcher,Layout,CallLink}.tsx, src/pages/*.tsx, scripts/check-content.mjs and tests/site.spec.ts. Own src/styles.css, src/components/Header.tsx, src/pages/Home.tsx if needed, tests/site.spec.ts and stage this architect-authored PLAN.md update. Use existing site-authored nav label for a compact mobile menu button with hamburger that becomes a close icon. Below 900px use small brand plus menu on one row and a centered language switcher below. Menu opens inline, supports aria-expanded/controls, Escape and focus return, closes on route selection and history change. Desktop has open navigation, active warm sand background and strong bottom accent. Style languages as a segmented control, selected dark brown with white type. Remove brand underline. Use a dark warm brown primary rounded phone button with white handset icon, subtle shadow and full width on small phones. Use outline links with right arrow for Services and plan and distinct filled/outlined PDF controls with icons. Keep contact links visibly underlined, focus rings and 48px targets. CSS masks for decorative icons, no new dependencies or words. Mobile Home order heading, photo, introduction, phone, overview. Use 18px minimum mobile body, compact spacing, fluid type, readable single column, stack PDF controls. Animate photo entrance once, menu opening and link/button hover and press gently, only with prefers-reduced-motion no-preference. Preserve every client character and all content checks. Verify menu keyboard, selection, reduced motion and overflow at 320/390/768/1280 in all languages, run all four gates and npm test. Commit as task 12: refresh navigation, buttons and mobile layout.

13. Match the reference navigation. Read the attached reference, PLAN.md, src/components/{Header,LanguageSwitcher,Layout}.tsx, src/{routes,contact,i18n}.ts, src/styles.css and tests/site.spec.ts. Own Header.tsx, LanguageSwitcher.tsx, src/styles.css, tests/site.spec.ts and stage this PLAN.md update. Replace task 12 header styling only. Single centered near-white row with warm thin border, original logo plus name left, Home, Services disclosure, About, Payment, language disclosure showing current native language with globe, dark charcoal Contact link with white diagonal arrow right. 48px controls, 8px radius, subtle gray active fill, warm accent chevron rotates. Services opens full-width white overlay below header with dimmed backdrop over body. Three aligned desktop columns within shell. Use thin section rules, small muted headings Services and Contact, two stacks of three separated rows with distinct small charcoal line icons with gold accents. First links Services, Payment and plan. Second phone, email and postal address with original values and localized labels, address links to Contact. Third shows cropped woodland photo and About link with arrow. Keep links functional, use existing copy only. Language disclosure opens compact native-language links. Mobile below 1100px uses one row brand, Contact and icon-only hamburger/X labelled via nav. Show just logo with accessible brand name at narrowest widths if needed. Open white panel over dimmed page with single-column 56px separated rows Home (arrow), Services accordion with same three page links, About (arrow), Payment and language accordion. Preserve access to all pages. No horizontal overflow. Dismiss via click outside, Escape with focus return, focus leaving header, route/history changes. Keyboard and touch accessible, visible focus, aria-expanded/controls, scrollable panels on short screens, subtle animation only with motion enabled. No new dependencies, no new text or changes to client material. Update tests for genuine new interactions including desktop/mobile disclosures, language switching, navigation, backdrop and Escape. Run four gates and npm test. Commit as task 13: redesign desktop and mobile navigation.

14. Restyle the entire site to match both serene photographic references. Read supplied screenshots, PLAN.md, src/styles.css, src/App.tsx, src/components/*.tsx, src/pages/*.tsx, src/i18n.ts, scripts/check-content.mjs and tests/site.spec.ts. Own src/styles.css, src/App.tsx, src/components/{Layout,Header,Footer}.tsx, src/pages/*.tsx, scripts/check-content.mjs, tests/site.spec.ts and public/photos/{window,birch}.webp. Stage architect's PLAN.md. Keep existing navigation interactions, all routes, photos, content and native language labels. No new copy. No new dependencies. Use existing source strings unchanged.
- Home hero full bleed, height about 90svh (minimum 660px, flexible for mobile), cinematic window.webp cover image, figure on right, contrast gradients. Transparent header overlays Home with white navigation, legible light house logo via a white luminance-to-alpha filter and white name, dark forest contact pill. Preserve accessible contrasting menu panels, keyboard, mobile and focus. Left-aligned large white tight regular sans hero heading near upper third, last location word in elegant Georgia italic on second line, wrap safely in RU. Bottom left two fine line icons with original address and email. Bottom right horizontal pill actions CallLink then Services with arrow. Stack on mobile. First focusable link in main stays phone.
- Warm off-white #f5f5ee roomy editorial two-column section with small brand label, original objective then service lead and first service, paired with existing kitchen photo with delicate corner rules. Follow with full bleed dark birch.webp section, small brand and large localized hero heading with italic accent, three equal translucent dark blurred panels with fine border, large italic decorative 01 02 03, About, Payment and plan links and northeast arrows. Mobile stack. No fake statistics, testimonials or new marketing claims.
- Across pages use ink #172418, forest #213421, cream and sage palette, generous margins and whitespace, fluid regular sans titles with italic serif accent, photo compositions, deep green footer with light readable details, pill actions and quiet motion respecting reduced motion. Interior pages should feel considered and coherent, preserve all verbatim line breaks. No generic card grids beyond the referenced trio. Keep existing content verification equally strict including exact H1 visible text allowing italic markup. Verify root and GitHub subpath, six widths, no clipping, accessible contrasts, all four gates and npm test. Commit as task 14: redesign site with immersive photography and forest palette.

15. Update src/styles.css only for application changes. Read PLAN.md, src/styles.css, src/components/Header.tsx, src/pages/Home.tsx, tests/site.spec.ts. Keep client text and photo assets unchanged.
- Replace green UI throughout including overlays, hardcoded colors and borders with kitchen-inspired linen #f7f5f2, porcelain #fffefd, ink #252631, slate blue #323e53, hover slate #485874, pale blue-gray #e2e6ed, taupe #b3a396. Use cushion burgundy #853247 for header Contact and #682438 for its sliding fill. Retain accessible contrasts and visible photos.
- Single-line hero call icon and label including full number at all widths, alongside Services wherever space permits. Stack buttons when narrow. Enlarge address/email to clamp(1.125rem,1.55vw,1.5rem) with proportional icons and readable spacing, wrap safely on narrow screens. Ensure long translations fit by stacking hero groups before collisions.
- Fully pill-shaped top navigation hover, expanded, current and active states matching Contact on both headers. Slide burgundy fill from left across header Contact on hover/focus-visible with subtle diagonal arrow movement, reverse on exit, respect reduced motion. No layout shifts. Preserve mobile navigation.
- Verify npm run typecheck, lint, build, check:content and npm test. Commit PLAN.md and CSS as task 15: refine hero actions and navigation with a kitchen-inspired palette. Do not push.

16. In src/styles.css give both home hero action links 24px horizontal padding on each side, retaining pill shape, height and unbroken phone label. Allow the pair to stack naturally when necessary. At very small widths only reduce padding as needed to fit Russian at 320px. Square mobile dropdown navigation rows including all active, hover, open and nested states below 1100px. Keep desktop navigation pills, Contact and other controls unchanged. Read PLAN.md, src/styles.css, src/components/Header.tsx, src/pages/Home.tsx. Preserve all client text. Run typecheck, lint, build, check:content and npm test. Commit only PLAN.md and src/styles.css as task 16: increase hero button padding and square mobile menu rows.

## Content issues for the client

- FI 46, EN 55–56 and RU 59–60 list medication and insulin. The Finnish plan updated 3 December 2026 repeats this in §2 on page 3. Section 4 on page 7 says medication services are not currently offered pending qualifications and a responsible nurse. Do not silently remove, rewrite or publish the claim as resolved.
- FI Sergei, EN Sergey, RU Сергей, PDF §9 Siarhei Kliuchnikau. Keep each form.
- Finnish appears machine-translated, including “Saatuaan suuri kokemusta” and “alalta kin”. Lines 31–32 include invisible characters. Keep them.
- EN 20 has literal stars around lähihoitaja, 29 contains &amp;quot; tokens, 39 contains &amp;#39;, 43 capitalizes Mind and 73 ends with a backtick. EN and RU line 40 interrupt sentences. FI 42 is blank.
- EN 14 says “each summer” while FI and RU describe a month in summer without specifying annual repetition. Relative dates may age. No edits made.

## Open questions for me

GitHub URL and production domain deferred. Design and logo approved. Services stay verbatim for local review. Confirm medication availability before public launch.
