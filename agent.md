# Redesign the mental health platform

Implement a cohesive visual refresh across the existing website. Cover the public site, authentication, patient experience, clinician workspace, admin CRM and every other role present in the repository. A visitor choosing a psychologist and a receptionist managing a busy calendar should recognize the same product. Give the visitor space to consider options and the receptionist room to see the schedule.

## Start with the existing product

1. Read repository instructions. Identify the framework, styling system, shared layouts, UI components, localization and available test commands. Map routes to roles, including nested pages, dialogs, mobile menus and error screens. Use this inventory as a completion checklist.
2. Trace the existing appointment journey from discovery through confirmation and later changes. Identify shared controls and role-specific actions before editing. Use local test data or synthetic fixtures for previews. Never use real patient information in screenshots or create live bookings.
3. Extend the current theme and shared components first. Apply them to one booking flow and one dense CRM view, check both at phone and desktop sizes, then finish the remaining inventory. Implement the changes in the application. Avoid a separate demo or parallel component library.
4. Preserve the brand, working copy, routes, permissions, authentication, session handling, validation, APIs, analytics hooks and data model. Keep existing time zones, availability rules, payment steps and notification behavior intact. The examples below apply where those features exist. Do not introduce new services or workflows for visual symmetry.

## Visual direction

Borrow the reference's luminous powder-blue backgrounds, dark marine typography, soft rectangular panels, pill buttons, circular arrow accents and generous spacing. Give the strongest contrast to the next useful action. Use subtle layering to show which elements belong together.

Leave out the surrounding blue poster, oversized background lettering, creator badges, tilted stickers, anatomy graphics, awards and sample statistics. Keep the site's own identity. Avoid invented outcomes, credentials, testimonials and availability. Use sentence case and reassuring, direct language.

### Color

These are approximate visual matches adjusted for readability. Map them to semantic tokens in the existing theme. Keep color values out of individual page styles.

| Token | Value | Use |
| --- | --- | --- |
| canvas | #F6F8FF | Cool, almost white page background |
| surface | #FFFFFF | Forms, menus, cards and table bodies |
| mist | #E1EFF8 | Grouped content, table headers, hover backgrounds |
| sky | #A4CBE8 | Hero gradient and decorative shapes |
| ink | #19394E | Headlines, labels, body text and icons |
| muted | #466174 | Secondary text on light surfaces |
| primary | #064B86 | Main actions, links, selected slots and focus rings |
| primary-hover | #043962 | Hover and pressed emphasis |
| mint | #67FA94 | Small accent circles and occasional highlighted tags with ink text |
| divider | #D5E4EF | Decorative separators |
| control-border | #68869C | Input boundaries on white or canvas |

Use white text on primary, ink on mint and ink on sky. Never use mint as text on white. Use solid backgrounds behind small text. Retain distinct semantic colors for warnings, errors and success, always paired with words or icons. Reserve mint for emphasis so it cannot be mistaken for a confirmed appointment.

### Type and layout

- Prefer the current sans serif if similar. For a closer match use an available geometric sans such as Manrope or Plus Jakarta Sans, then system-ui, sans-serif. The exact reference font is unknown. Avoid adding remote font requests. Preserve script coverage and existing language direction.
- Public hero heading: 36–64px responsive, weight 700–800, line-height 1.08, tracking -0.03em. Aim for two or three short lines. Use dark ink wherever the reference's white lettering would fade into the background.
- Page title: 28–36px/1.2, weight 700. Section title: 22–28px/1.25. Card title: 18–20px/1.3. Body: 16px/1.55. Table text and labels: 14px/1.4. Use tabular numerals for dates, times and amounts. Allow text to wrap when translated or zoomed.
- Use a 4px spacing base. Typical gaps are 8px within a control, 16px within a group, 24–32px between panels and 64–96px between public sections. Reduce public section gaps to 40–56px on phones.
- Center public content within about 1200px with 16–32px side padding. Let calendars and CRM tables use the available workspace width. Keep reading columns near 65 characters.
- Use 20–24px corners on large panels, 14–18px on cards, 10–12px on fields and fully rounded ends on primary buttons. Use a fine divider or a soft shadow such as 0 8px 24px rgba(25,57,78,.07). Avoid nested cards and heavy shadows.

### Shared controls

- **Primary action** — A deep blue pill, white semibold label, 44–48px high, 20–24px horizontal padding. Prefer specific verbs such as “Find a psychologist” or “Confirm appointment”. Give each decision area one visually dominant action.
- **Arrow detail** — On a featured link, place a small mint circle with a dark diagonal arrow inside the same clickable area. Use one focus stop and hide decorative icons from assistive technology. Omit this detail from routine form submissions and table rows.
- **Secondary actions** — Use white with a visible outline or a clearly identifiable text link. Keep destructive actions distinct and preserve confirmations. Give icon-only controls accessible names and tooltips.
- **Fields** — Use persistent labels above white inputs, 16px input text, comfortable padding and visible boundaries. Keep hints and inline errors associated with their fields. Preserve entered values on validation failure.
- **States** — Define default, hover, focus-visible, active, selected, disabled and pending states. Use a 2–3px focus outline with an offset and a contrasting gap on dark surfaces. Keep loading controls stable in width and prevent duplicate submission. Limit transitions to 150–200ms and respect reduced motion.

## Apply the design by task

### Public navigation and discovery

Use a compact header with the existing logo, a short navigation row, sign-in and the existing booking entry point. On phones keep the main action reachable and move secondary links into an accessible menu.

Create a soft blue hero fading into the page canvas. Start with a radial sky-blue glow near the visual on the right, fading through mist to canvas on the left. Set a concise heading, supporting line and primary action on the left. Place an existing welcoming portrait or an abstract CSS arch on the right. On phones put the message and action first. Keep essential information above decorative elements.

Translate the reference's three illustrated tiles into links to existing services or ways to find care. Use a light surface, short title and one small circular arrow. Let the number of tiles follow the content. Use a deeper blue tile only when one option genuinely deserves priority.

### Specialist directory and booking

- Keep search and filters easy to find. Preserve filter state, result counts and clearing controls. Use consistent portrait sizes and align names, specialties, languages, fees, consultation format and next availability where provided. Keep decision details visible without hovering.
- In a profile, group credentials and approach separately from booking controls. On wide screens use a right-hand booking panel. On narrow screens place it in the reading order, with no sticky layer covering fields or keyboard focus.
- Make date, time zone and selected slot explicit. Available slots use outlined buttons. Selected slots use primary blue, white text and an accessible selected state. Mark unavailable slots clearly. Keep existing keyboard navigation and conflict handling.
- Before submission, make the specialist, date, time, format and applicable cost easy to review. Show confirmation only after success. If a slot becomes unavailable, explain what happened and keep the user close to alternate times.

### Sign-in and patient account

Use a simple centered form about 420–480px wide on a quiet background. Preserve password managers, autofill, recovery links and any multi-step verification. Apply the same treatment to registration and resets.

Make the next appointment the patient's first useful panel. Show the date and time prominently, followed by specialist, format and allowed actions. Keep history and secondary account tools quieter. When there is no upcoming visit, offer the existing discovery action. Keep sensitive notes and reasons for care out of general summaries.

### Clinician workspace and admin CRM

Retain familiar navigation and role boundaries. Use a light sidebar or existing navigation shell, clear active indicator, concise page header and compact toolbar. Carry over the public palette and type hierarchy. Keep large gradients and promotional artwork off operational screens.

- **Schedule** — Prioritize today's date, calendar navigation, view controls and appointment blocks. Keep time labels readable. Distinguish current time, selected day and booking status. Preserve existing scheduling interactions and any list view.
- **Records and appointments** — Use white tables, mist headers, fine row dividers and roughly 48–56px rows. Align search, filters and primary actions above results. Preserve sorting, pagination, bulk selection, exports and row actions wherever available.
- **Detail views** — Group related fields under short headings. Keep save, cancel and validation feedback close to the edited content. Preserve unsaved-change warnings and existing visibility restrictions.
- **Mobile** — Collapse navigation, wrap toolbars and prioritize identifying fields and next actions. Keep secondary details reachable. Allow horizontal scrolling inside genuinely wide tables or calendars only. Avoid page-wide overflow.
- **Privacy** — Retain masking and access checks. Do not surface private details in new previews, notifications, tooltips or logs. Never rely on CSS to enforce permissions.

## Imagery

No image generation. Reuse approved local assets first. If none exist, use a soft CSS gradient, reserved aspect-ratio space or initials for missing portraits. Keep the layout complete without photos. Never present a stock model as a real practitioner or patient. Avoid external image requests on authenticated pages. Give meaningful images useful alt text and decorative images empty alt text.

## Verify before finishing

- Check the route inventory for every existing role. Include loading, empty, error, no-results, permission-denied and success states where applicable.
- Inspect representative screens at 360px, 768px and 1440px, plus 200% zoom. Check long names, translated strings, focus order, dialog focus return, visible labels and keyboard-only booking. Preserve RTL layouts where supported.
- Target WCAG 2.2 AA. Check rendered text contrast of 4.5:1 for normal text and 3:1 for large text, and 3:1 for essential control boundaries and indicators. Aim for 44px touch targets. Check gradients and overlays at their lowest-contrast points.
- Run the project's existing lint, type, test and build commands where available. Verify sign-in, search, booking, appointment changes and role-specific management in a safe test environment. Cover changed interactions with focused tests using existing tooling.
- Report the routes and shared components updated, checks run, any inaccessible roles or unverified flows, and remaining placeholders. Include sanitized before/after screenshots if the project supports them.
