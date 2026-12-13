# CapeRefer store launch

The app stays the website. Both store apps are thin shells that open https://cgermzi.github.io/drainage-referral/,
so every push to GitHub still updates them with no store re-release.

## Progress (14 Dec 2026)

Done, in the repo:
- [x] Manifest checked: name, icons incl. maskable, categories, offline. Nothing needed.
- [x] Privacy page: https://cgermzi.github.io/drainage-referral/privacy.html, linked from the app footer
- [x] Store text (below)
- [x] Screenshots: `store/screenshots/play/` (1080×1920) and `store/screenshots/ios/` (1320×2868, Apple 6.9")
- [x] Play feature graphic: `store/feature-graphic.png` (1024×500). Icon: `icon-512.png`

Your turn (needs your accounts, money or decisions):
- [ ] Google Play developer account (US$25) and a public contact email
- [ ] PWABuilder Android package, keystore backed up
- [ ] OK to create the `CGermzi/cgermzi.github.io` repo for assetlinks (Claude can set it up)
- [ ] 12 testers for 14 days, then production
- [ ] iOS: decide later (Mac + US$99/yr + likely needs an organisation account)

Screenshots are made by headless Chrome with the network blocked (no test hits in the sheet).
Redo after UI changes: ask Claude to "redo the store screenshots".

## Google Play: do first (works from Windows)

1. **Developer account**: play.google.com/console, US$25 once, ID check. Choose *personal*.
2. **Build the package**: pwabuilder.com → paste the live URL → Package for stores → Android.
   - Package ID: `io.github.cgermzi.caperefer` (can never change later).
   - Download the zip. **Back up `signing.keystore` and its passwords somewhere safe.** Lost key = can't update the app.
3. **Remove the browser bar**: the zip has `assetlinks.json`. It must live at
   `https://cgermzi.github.io/.well-known/assetlinks.json` (the domain root, not under /drainage-referral/).
   That needs a second GitHub repo, `CGermzi/cgermzi.github.io`, holding `.well-known/assetlinks.json` and an empty `.nojekyll`.
   After the first upload, also add Play's *app signing key* SHA-256 (Console → Test and release → App integrity) to that file.
   Without this the app still works but shows a URL bar at the top.
4. **Create the app** in Console, upload the `.aab` to **Closed testing**.
   New personal accounts must have **12 testers opted in for 14 days in a row** before production is unlocked.
   Colleagues who already use the app are ideal: add their Gmail addresses, send them the opt-in link.
5. **App content forms** (Console → Policy → App content), answers:
   - Privacy policy: the URL above.
   - Ads: no. Target audience: 18+. Government app: no (don't claim it is).
   - Health apps declaration: *medical reference / clinical decision support for health workers*. Not a medical device.
   - Data safety: collected, optional, not shared, sent over HTTPS, deletion on request:
     Personal info → name, email, phone (only if typed, for replies);
     Messages / other user content → feedback and notes (app functionality);
     App activity → app interactions (anonymous daily counts, analytics).
   - Content rating questionnaire: Reference/utility, no violence etc.
6. **Store listing**: text below, icon 512×512 (`icon-512.png`), feature graphic 1024×500, 2–8 phone screenshots.
7. After 14 days: Apply for production → review takes a few days.

## Apple App Store: hold for now

Three blockers, all real:
- **Needs a Mac with Xcode** to build and upload (PWABuilder's iOS package is an Xcode project). No Windows route.
- **US$99 per year.**
- **Review risk.** Apple rejects apps that are just a website in a shell (guideline 4.2). Apple also expects
  health-care apps to come from an organisation that provides the service, not an individual (5.1.1 ix).
  Publishing under your own name is likely to be rejected.

Better: keep iPhone users on *Add to Home Screen* (already prompted in the app; it also fixes the Safari
7-day memory wipe). Revisit if the hospital or department will publish it under their own developer account.

## Listing text (both stores)

**Name** (30 max): CapeRefer
**Subtitle / short description** (80 max): Which hospital a Cape Town metro address is referred to.

**Full description**
CapeRefer gives health workers the referral pathway for a patient's home area in the Cape Town metro: type a suburb, informal settlement or postcode and see which hospitals it drains to, step by step.

• Based on the 2024 drainage area list and a reviewed drainage map
• Shows the source of every answer and flags areas that are not confirmed yet
• Works offline once opened
• Flag a wrong pathway or suggest a missing area in one tap. Every suggestion is reviewed before it is added
• No account, no adverts, no tracking

Pathways can be wrong or out of date. Always follow your facility's current referral policy.

Don't use Western Cape Government or City of Cape Town names or logos in the listing. Stores reject apps that look official without proof.

**Category**: Medical. **Contact email**: required by both stores and shown publicly. Use one you're happy to publish.
