# Changelog
## 1.7.0

<<<<<<< HEAD
* The app pictures on the Juvo site are fetched while the site is built and served as plain files (Ray 2026-12-26: "Why don't those pictures not fetch during build and keep as files not in memory?"). Before, the running site fetched them from GitHub and resized them on the server, and kept the memory it used for that. `scripts/juvo-tour-fetch.mjs` reads each app's guide and pictures at one commit and makes them in the widths the pages ask for; a build that can't get one stops, so the live site keeps what it has. The `/juvo/tour` route and Next's image optimizer are out of these pages. New pictures arrive with the next build. The host must run the script as its npm `prebuild` and have `sharp`. Built by Claude Duet.
=======
* The app pictures on the Juvo site are fetched while the site is built and served as plain files (Ray 2026-12-26: "Why don't those pictures not fetch during build and keep as files not in memory?"). Before, the running site fetched them from GitHub and resized them on the server, and kept the memory it used for that. `scripts/juvo-tour-fetch.mjs` gets each app's newest guide and pictures over git in one transfer and makes them in the widths the pages ask for; a build that can't get one stops, so the live site keeps what it has. The `/juvo/tour` route and Next's image optimizer are out of these pages. New pictures arrive with the next build. The host must run the script as its npm `prebuild` and have `sharp`. Built by Claude Duet.
>>>>>>> rokct/juvo-pictures-at-build

## 1.6.4

* Juvo's "Forgot password" page no longer says that you can't reset a password yourself: the page does that now, with a code by email (found on the live page, 2026-12-23). Built by Claude Duet.

## 1.6.3

* The demo sign-in addresses on Juvo's app pages are hidden from the programs that collect addresses for spam (Ray 2026-12-23: "Hide emails everywhere then so all sites have it hidden to bots"). They show and copy as before. Needs base_sdk 1.82.0. Built by Claude Duet.
## 1.6.2

* The small spinners (pressed buttons, uploads, refresh and saving lines) shimmer instead, in the colour of the text beside them (Ray 2026-12-22: "no spinners, shimmers only"). Uses `ShimmerMark` from base. Built by Claude Duet.

## 1.6.1

* Page and section loading shows shimmers in the shape of what is coming, never a spinner (queue item 375).

## 1.6.0

* platform.juvo.app/landing no longer shows the old generic page ("Last-mile deliveries on a white-label delivery platform"). It sends visitors to the Juvo home at /, which has been the real home page since 1.2.0. Uses base_sdk 1.75.0's landing-redirect registry (needs base_sdk >= 1.75.0). Built by Claude Duet.

## 1.5.1

* The site credit's heart is base's red breathing heart (Ray, 2026-12-08: all sites use base's Built with ♥ by CORTEX). The footer no longer passes its own heartClassName or tints the heart. Needs base_sdk >= 1.72.0.

## 1.5.0

- fix(juvo): downloads go through this site's own `/download/<app>/<platform>` (new `app/download` route, a 302 to the newest release file, releases page as fallback), so no page shows a GitHub link (Ray 2026-12-07: every site hides it the way Supacharge does). The app pages' Android and Windows buttons and the landing's app cards use it.

## 1.4.0

- feat(i18n): the Juvo landing, app and auth pages read in Afrikaans when the visitor picks AF, through base_sdk 1.66.0's `tx()` and the new copy file `app/lib/i18n/sdk/delivery.json` (`af.__phrases`). Machine-drafted Afrikaans; needs a fluent skim.

## 1.3.1

- Landing sections rise and fade in as they scroll into view (CSS scroll-driven, no JS, off under reduced motion).

## 1.3.0

- The Juvo login and register pages meet the hosting_sdk 1.21.0 (Cortex) standard. Before, the auth card sat alone inside JuvoFrame. Now a brand panel sits beside it (`components/custom/juvo-auth/`): a kicker, a display title (the register page uses the home page's "Your own delivery platform."), a lede and three points taken from the home page (the three apps, USD billing monthly or yearly, the 14-day trial on the yearly plan). The panel copy follows the route through a small client component, and the scoped CSS (`.jv .ja*`) sets the card in the home page's type and controls: the wide display heading, mono labels and the orange pill submit. Light and dark follow juvo.css. The existing `.jv-auth` token map stays. Presentation only: auth_sdk's views, actions and fields are untouched.
- `PLATFORM_NAME` in Juvo-platforms is "juvo", so the card reads "Welcome to juvo". A one-line PR there sets it to "Juvo Platforms".
## 1.2.2

- The auth card under the Juvo shell is styled properly: juvo.css resets now sit in `:where(.jv)` so Tailwind utilities win inside the card, `.jv-auth` maps every shadcn token (`--card`, `--primary`, `--input`, `--border` ...) to the Juvo palette in light and dark, and `bg-primary`/`text-primary` are routed through `--primary` (the shell tailwind.config pins primary to green).
- `SiteShellLogo` renders the Juvo mark above the card, the same one the header shows.

## 1.2.1

* fix(site): the login, register and forgot-password pages sit inside the
  Juvo header and footer. delivery_sdk installs
  `components/custom/site-shell.tsx` (auth_sdk >= 1.12.0's `SiteShell`),
  which wraps the auth card in `JuvoFrame`; as the home SDK its copy replaces
  auth_sdk's generic default.

## 1.2.0

* feat(site): the home page is the Juvo Platforms site, built from the
  approved v2 concept, instead of a redirect to `/landing`. The whole site
  lives in `templates/components/custom/juvo/` and is scoped to a `.jv`
  root, with its own header (desktop menu plus a phone panel, both carrying
  base_sdk 1.60.0's `HeaderAuthSlot` for Log in / Sign up), light and dark
  tokens, the brand orange `#FF6600`, a primary-coloured scrollbar,
  Remixicon icons, self-hosted Archivo and IBM Plex Mono (OFL), and motion
  that stops under `prefers-reduced-motion`. The footer is the site credit
  alone ("© 2026 Juvo Platforms · Built with ♥ by ROKCT"), with no wordmark.
* feat(site): one page per app at `/apps/customer`, `/apps/manager` and
  `/apps/driver` (`templates/app/apps/[app]/page.tsx`), each with its real
  features, the full guided tour as a gallery, a demo block with that app's
  `@demo.rokct.ai` login, and Android and Windows downloads. The manager
  page shows the tablet beside the phone and says the app runs a store on
  its own; the driver page names no Tasks SDK and no plans.
* Pictures come from each paas repo's tour output on `main`
  (`marketing/tour/feature-guide.md`, `screenshots/`, `tablet/screenshots/`
  and the code-generated `svg/*.clean.svg`), read at build time and
  revalidated hourly, with the step titles and captions taken from the live
  guide. They are served through `app/juvo/tour/[app]/[device]/[file]`,
  which only accepts tour file names, checks the bytes are a PNG or an SVG
  under 4 MB and sends them with `nosniff`. No screenshot is committed.
* Downloads come from each repo's latest GitHub release: the `app-v*.apk`
  and the `*-windows-setup-v*.exe` assets, never the debug APK, the `.aab`
  or the update bundle. Without a readable release the button opens the
  repo's latest-release page instead of a guessed file. An optional
  `JUVO_GITHUB_TOKEN` lifts the API rate limit.
* `landing/delivery-apps.ts` gains `DELIVERY_DEMO_LOGINS` (the three demo
  addresses auth_sdk's demo sign-in accepts), used when the
  `NEXT_PUBLIC_JUVO_DEMO_*_LOGIN` variables are unset, and shows the
  customer and driver Windows builds. `landing/delivery-site-metadata.ts`
  names the site "Juvo Platforms" at https://platform.juvo.app.
* The manifest installs the new directories and requires the base seams the
  site imports (`header-auth-slot.tsx`, `landing/header-auth.ts`,
  `site-credit.tsx`, `landing/site-credit.ts`, `theme-provider.tsx`).
* tests: `tests/test_juvo_site.py`; `test_location_types_page.py` follows
  the manifest version.

## 1.1.2

* fix(icons): the location-types page, the delivery and delivery-admin
  navs and the apps section import their icons from `@remixicon/react`
  (which the host shell carries) instead of lucide-react. Still no
  dependency of its own.

## 1.1.1

* The storefront hero no longer offers a call to action that goes nowhere.
  `components/custom/landing/delivery-hero-form.tsx` draws "See pricing"
  only when the pricing section is on the page, reading base_sdk 1.48.0's
  `HeroFormProps.nav` - the page's live section list. The pricing section
  already turns itself down when there are no plans to price
  (`delivery-pricing-section.tsx` `meta.renders`), which is every render
  while the platform's plan catalog cannot be read, and until now the
  hero's PRIMARY button pointed at the `#pricing` anchor that the page then
  did not have. With pricing off the page, "Log in to your portal" takes
  the primary style, so the hero still leads somewhere that works. A host
  that hands no `nav` over keeps the button exactly as before.

## 1.1.0

* The tenant admin panel gains a Location types page: the kinds of place a
  driver files a point of interest as, and which of them a customer sees on
  the map. The vocabulary was only editable from the Frappe desk, and the
  words a driver types when nothing fits were only visible there too.
  * `templates/app/admin/logistics/location-types/page.tsx` at
    `/admin/logistics/location-types`, where base_sdk's admin nav already
    keeps the delivery pages (zones, vehicles, deliveryman settings). Two
    tables, one decision each. The vocabulary: every Location Type with its
    industry, the active points filed under it, a shown-to-customers switch,
    a Seeded badge on the types the platform ships (they come back if they
    are deleted) and one on the type that carries the driver's own words.
    Above it, an add-a-type form - the text is stored as typed, because the
    type is named after it, and adding one that exists changes nothing.
    Below it, "Typed by drivers": the free texts filed under the catch-all
    type, busiest first with when each was last used, and a Promote action
    per row that makes a recurring one a kind of its own. The target name
    defaults to the driver's words and can be changed before promoting; the
    answer's re-typed count is what the page reports, because promoting
    moves the points that used the text. A promoted type starts hidden from
    customers, the default the backend takes, and the switch above is how it
    is shown. Loading, could-not-load and nothing-here states are distinct:
    an admin has to be able to tell an empty vocabulary from a tenant site
    that did not answer.
  * `templates/app/actions/delivery/admin/location-types.ts`: the five
    server actions, each one of map's `api.poi.admin_*` whitelisted defs
    through base_sdk >= 1.3.0's kernel `paasCall` -
    `admin_list_location_types`, `admin_create_location_type`,
    `admin_set_type_visibility`, `admin_list_custom_types` and
    `admin_promote_custom_type` - with the defs' own parameter names as the
    payload keys and the visibility flag sent as 1 or 0, the Check the
    backend stores. The defs assert the roles themselves (System Manager or
    Administrator), so the page adds no gate of its own. The reads log and
    re-throw where base_sdk's admin reads answer `[]`, so that the page can
    tell a failed call from an empty vocabulary.
  * `templates/components/custom/nav/delivery-admin-nav.tsx`: the sidebar
    group for the admin pages this SDK adds, registered by two
    `integrations` lines on base_sdk's `components/custom/app-sidebar.tsx`
    (an import beside the `DeliveryNav` import this SDK already owns, and
    the role-gated render after `<SidebarContent>`, both literals read from
    base_sdk 1.47.0) rather than by shipping a copy of base's 380-line
    `nav/admin-nav.tsx`, which would go stale the first time base adds a
    page. The gate names the two roles the defs accept. The installer skips
    an integration whose placeholder is absent, so an older or rearranged
    sidebar draws no group and the page stays reachable by URL. Its labels
    are plain English, as base_sdk's admin pages are: the host shell's i18n
    dictionary carries `nav.*` keys for the groups it shipped with and has
    none for a page this SDK adds.
  * `tests/test_location_types_page.py`: stdlib static contract tests over
    the templates and the manifest, the shape crm_sdk's
    `tests/test_gateway_calls.py` established - the cmd of every gateway
    call is a positional string literal, the five cmds are map's alias names
    verbatim, every payload key is one of the defs' parameter names, no
    `/api/method/` URL and no browser-side `frappe.call`, and the manifest
    installs, requires and integrations say what this entry says. Run from
    the repository root: `python3 -m unittest discover -s
    delivery/nextjs/tests -v`.
  * The page calls only methods map adds; until they are on the site every
    call fails at the gateway and the page shows its could-not-load state.
    No behaviour of the storefront, the landing seams or the deliveryman's
    own sidebar group changes.

## 1.0.1

* The header shows the wordmark only. Ray, 2026-09-09: "i saw supacharge
  got a s logo in header, let home sdk declare if it needs logo there or
  not. supacharge text is the logo right now until i design an icon". The
  image beside the wordmark was the host shell's own
  `components/custom/brand-logo.tsx`, an asset-free placeholder that draws
  the platform's first letter on a dark square, which base_sdk's header
  rendered because nothing told it not to; juvo has no icon yet.
  * `components/custom/landing/delivery-header-menu.ts` declares
    `brand: { logo: "none" }` (base_sdk >= 1.21.0's `HeaderMenu.brand`, the
    declaration lms_sdk 1.13.0 makes): no image in the brand slot, the
    wordmark (`branding.tsx`) alone. Nothing else about the menu changes.
    When an icon is designed, the declaration becomes its path.
  * `manifest.json` names the floor: base_sdk >= 1.21.0, and
    `components/custom/landing/header-menu.ts` in `requires` at the same
    floor. Against 1.14.0-1.20.0 the field is a type error in the
    registry's `HeaderMenu`.
  * This changelog's 1.0.0 entry wraps its bare `juvo.app` URL in angle
    brackets (markdownlint MD034); the words are unchanged.

## 1.0.0

* First release: the Next.js half of the delivery product, the home SDK of
  the delivery-platform shell (RokctAI/delivery-frontend). Ray, 2026-09-09:
  the landing "will be selling a delivery platform not selling to merchants,
  his portal is the one that sell to merchants" - so this SDK is the
  storefront that sells the platform and the door to the tenant portal a
  tenant's own domain opens, and nothing else.
  * `templates/app/(chat)/page.tsx` owns `/`, on the path where the
    delivery-frontend shell keeps its holding copy (its comment: an
    `app/page.tsx` would leave two "/" routes at compose time). A signed-in
    session goes to base_sdk's manager shell at `/manager`; a visitor naming
    a tenant (`?site_name=`) or arriving on a tenant's own domain (base's
    tenant-host lookup) gets auth_sdk's `PaaSLogin`; everyone else goes to
    the composed landing at `/landing`.
  * `app/paas/dashboard/page.tsx` and `app/paas/admin/page.tsx` keep the
    paas-era portal paths answering - auth_sdk 1.6.0's `auth.config.ts`
    still falls back to them for a PaaS login whose backend names no
    `homePage` - by forwarding to base_sdk's `/manager` and `/admin`.
  * `components/custom/landing/delivery-plans-query.ts` registers at
    `// @rokct-sdk-plans-query-start`: `LANDING_CONFIG.plansQuery` with one
    filter laid over its payload, `["plan_category", "=", "paas"]`, the
    inclusive mirror of agent_sdk 1.10.0's `agent-plans-query.ts`. No plan
    id or name is in the filter; the category is the one the PaaS plan
    fixtures spell.
  * `delivery-hero-copy.ts` (`// @rokct-sdk-hero-copy-start`) and
    `delivery-hero-form.tsx` (`// @rokct-sdk-hero-form-start`): the headline
    cycles the two delivery services the delivery docs name - last-mile
    deliveries, intercity parcels - and driver dispatch, over the plan
    fixtures' white-label line; the body is two calls to action with no
    input, the pricing section and the login, since the base hero draws no
    call to action without a registered body.
  * `delivery-features-section.tsx` and `delivery-pricing-section.tsx`
    (`// @rokct-sdk-page-sections-start`, copy in
    `landing/delivery-page-sections.ts`): what the platform does, one card
    per capability with its source named beside it, and the live plan rows
    the control site returns (name, price, term, trial, feature lines with
    the fixtures' inline markup stripped, a sign-up button per plan). The
    pricing section declares `meta.renders` over the prefetched rows so it
    and its Pricing nav stop drop together when there are none.
  * `delivery-header-menu.ts` (`// @rokct-sdk-header-menu-start`): two
    anchors, `features` and `pricing`, resolved against the page's live nav.
    No groups; no actions, because base's header already draws Log in and
    Sign up.
  * `delivery-site-metadata.ts` (`// @rokct-sdk-site-metadata-start`): the
    title, tagline, description and keywords, every claim a source fact. It
    declares its own shape rather than importing base's, as hosting, lms and
    agent do, and registers no `icon`, so base_sdk >= 1.17.0's generated
    letter favicon applies.
  * `components/custom/nav/delivery-nav.tsx`: the deliveryman's sidebar
    group, taken from the delivery-frontend shell - the file base_sdk's
    `app-sidebar.tsx` imports and role-gates and names in its `requires` as
    the delivery frontend's to take. Its entries sit under `/manager`, the
    move merchants_sdk 1.1.0 made for `merchant-nav.tsx`.
  * `app/lib/paas-gateway.ts`: the paas-era tenant gateway seam at its
    import path, a one-line hand-off to base_sdk >= 1.3.0's kernel
    `paasCall` (session site first, then the request host's tenant, then
    the configured default).
  * Not shipped, because base_sdk 1.19 or auth_sdk 1.6 own the file: the
    shell's `app-sidebar.tsx` (base's has the same gating and imports this
    nav), `nav/admin-nav.tsx` (base's, pointing at its `/admin` pages),
    `nav/merchant-nav.tsx` (merchants_sdk's), `app/paas/dashboard/layout.tsx`
    (base's `app/manager/layout.tsx`), `app/lib/session.ts`,
    `session-provider.tsx`, `middleware.ts` and
    `app/services/control/global_settings.ts` (auth_sdk's), and the shell's
    seeded rokct.ai header and landing copies (base's).
  * Every word rendered comes from `zones/delivery/docs`,
    `zones/delivery/frappe`, the PaaS plan fixtures in
    `commerce/merchants/frappe/src/tenant/fixtures/Subscription_Plan`, or the
    paas_driver and paas_manager feature guides; colours route through the
    shell's theme tokens, never a literal brand colour.
  * The storefront is juvo. Ray, 2026-09-09: "deliveryplatform will be
    juvo so i will point juvo.app to it" - `delivery-site-metadata.ts`
    names the site "juvo", exactly as he wrote it (no wordmark, no
    capitalisation invented; paas_customer's own README already titles the
    customer app "Juvo"), and sets `url` to <https://juvo.app> so base's
    canonical and social-card URLs resolve there. The title leads with it.
    Nothing else on the page spelled a brand.
  * The apps section, `delivery-apps-section.tsx` (`meta.order` 50, nav
    stop "Apps", registered at `// @rokct-sdk-page-sections-start`). Ray,
    2026-09-09: "deliveryplatform will show off three apps paas_customer,
    paas_manager, paas_driver as customer, manager, delivery apps with
    downloads and demo account details for potentials to try them". Its
    data is `landing/delivery-apps.ts`, lms 1.12.0's `LMS_APPS` /
    `LMS_SHOWN_APPS` shape: `DELIVERY_APPS`, one entry per app in Ray's
    order (Customer app - paas_customer, "Juvo"; Manager app -
    paas_manager, "Manager"; Delivery app - paas_driver, "Driver"), each
    with its own feature-guide line and a `shown` flag per build, and
    `DELIVERY_SHOWN_APPS`, the filtered view every surface reads.
    * Downloads, from what each repo's RELEASE lane publishes
      (`.github/workflows/release.yml`), every href the repo's
      `releases/latest` page since assets are named per version: Android
      APK shown for all three (`build_android: true` in each; paas_manager
      and paas_driver v1.2.9 carry `app-v1.2.9.apk`); Windows shown for
      paas_manager only (`build_windows: true`, `app-windows-v1.2.9.zip`).
      Gaps, kept as `shown: false` with a `// gap:` note: paas_customer's
      release lane declares no Windows build (its CI `build.yml` does, but
      publishes no release asset); paas_driver's release lane declares
      `build_android` and `build_hms` only, although its v1.2.9 release
      still carries a Windows zip; iOS is `shown: false` everywhere ("ios
      is demoted for now") and no repo has an iOS lane or a store listing
      (`marketing/store/listing/en-US/*.txt` hold only template comments;
      `play-deploy.yml` pushes to the Play internal track, which has no
      public URL). No store URL is invented.
    * The try-it block, the one place on the page that says "demo
      account". The mechanism exists in the apps - users_sdk 1.3.8 marks a
      real production account `is_demo_account`
      (`users/frappe/fixtures/custom_field_user_is_demo_account.json`),
      auth_sdk 1.11.0 and base_sdk 1.61.0's `DemoSession` switch the app
      to its in-app demo data when that account signs in, delivery 1.22.0's
      driver facades follow it - but nothing seeds an account (an operator
      ticks the box on a User form), the login screens show no credentials
      hint, and the tour's `*@demo.rokct.ai` addresses exist only in
      auth_sdk's `MockAuthRepository`, compiled out of release builds. So
      no source spells a login and none is written here: the block reads
      `NEXT_PUBLIC_JUVO_DEMO_SITE` (the site the accounts are marked on,
      shared by the three) and, per app,
      `NEXT_PUBLIC_JUVO_DEMO_CUSTOMER_LOGIN` /
      `NEXT_PUBLIC_JUVO_DEMO_CUSTOMER_PASSWORD`,
      `NEXT_PUBLIC_JUVO_DEMO_MANAGER_LOGIN` /
      `NEXT_PUBLIC_JUVO_DEMO_MANAGER_PASSWORD`,
      `NEXT_PUBLIC_JUVO_DEMO_DRIVER_LOGIN` /
      `NEXT_PUBLIC_JUVO_DEMO_DRIVER_PASSWORD` (names in
      `DELIVERY_DEMO_ENV`; NEXT_PUBLIC_ values are inlined at build time,
      so set them where the shell is built), draws the site, login and
      password rows that are set, and draws nothing for an app whose login
      is unset - a shell built without them shows the downloads alone.
  * `delivery-header-menu.ts` gains the `apps` anchor and ONE group, "Get
    the apps", the way lms 1.12.0 added its "Get the app" cards: three
    cards from `DELIVERY_SHOWN_APPS` (label, the app's line, the releases
    page, a phone or box glyph), drawn as cards by base_sdk >= 1.18.0's
    groups panel and as plain links by 1.14.0-1.17.0. The
    `HeaderMenuIcon` names are typed locally (`DeliveryAppIcon`) rather
    than imported, as the metadata module declares its own shape.
  * Floors: base_sdk >= 1.19.0 (the home_sdk composer, protocol #390, and
    the base that shipped with it), auth_sdk >= 1.6.0, telemetry_sdk.
    auth_sdk composes before this SDK because the root route renders its
    `PaaSLogin` and the landing's login and sign-up links are its routes.
    The register page stays auth_sdk's; the delivery registration is the
    follow-up once auth_sdk 1.7.0's register registry lands.
