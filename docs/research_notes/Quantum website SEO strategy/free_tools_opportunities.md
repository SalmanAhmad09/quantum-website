# Free client-side privacy and encryption tools: which to build for a new iPhone photo-vault website, and how

Research date: 2026-12-05. Scope: free in-browser tools for a new, zero-authority marketing site whose only goal is App Store installs of an iOS 26+ encrypted photo vault disguised as a calculator.

How to read the numbers in these notes (labels used throughout):
- **"US vol (GAds)"** = US monthly average search volume from the Google Ads API, as shown on seodata.dev keyword pages (each page shows its own "updated" date, between May and Dec 2026). These are Google Keyword Planner-style buckets, and close variants often share one number. Treat them as estimates.
- **"Semrush US vol"** = Semrush's own US estimate, taken from Semrush's public "website overview" pages (data for Oct 2026, pages last updated 11 Nov or 4 Dec 2026). Semrush and Google Ads figures sometimes disagree a lot. Where they conflict, both are given.
- **"Autocomplete"** = Google Autocomplete suggestions (suggestqueries endpoint, hl=en, gl=us), fetched 2026-12-05. These show which queries exist and how they are phrased, not how often they are searched.
- **"Proxy SERP"** = results from this session's US web-search tool. **This is not a live Google top-10 check.** Treat it as an indication of who competes, not as exact positions. The shared web-search budget ran out mid-session, so some candidates have no proxy SERP (listed under Gaps).
- Scores (1–5) and rankings are the analyst's judgement, built on the cited data. They are not measured values.

---

## Overall: the ranked shortlist (search demand × winnability × audience fit × linkability × effort and risk)

### Takeaway
Build **(1) a "Photo Privacy Scanner"**: an EXIF, GPS and HEIC metadata viewer plus remover, framed as "see what your photo reveals". Build **(2) a playable calculator-disguise vault demo**, sitting inside a "hide photos on iPhone" guide hub. Build **(3) an interactive iPhone Privacy Checkup**. These three combine the best audience fit with real, winnable demand. Next comes a cheap **"Password Lab"** (strength checker plus HIBP breach check, an honest crack-time calculator, and generator long-tail pages), valued for links more than for installs. Deprioritise hash, text-cipher, steganography, PDF/ZIP and self-destructing-note tools: their audiences are vanity traffic, the SERPs are unwinnable, or they break the "never leaves your device" promise.

### Cited Findings
- Demand for the photo-metadata cluster is substantial and spread across many queries. "metadata viewer" has 8,100 US vol (GAds), "exif data" 4,400, "exif data viewer"/"find exif data" 3,600 each, "photo metadata viewer" 2,400 and "metadata remover" 4,400 — [seodata: metadata viewer](https://www.seodata.dev/keyword/metadata-viewer); [seodata: exif data](https://www.seodata.dev/keyword/exif-data); [seodata: metadata remover](https://www.seodata.dev/keyword/metadata-remover). Small tool sites hold top positions: jimpl.com (Authority Score 42, 3.54K referring domains) ranks #2 for "exif data viewer" — [Semrush: jimpl.com](https://www.semrush.com/website/jimpl.com/overview/).
- Hide-photos and vault demand: "how to hide photos on iphone" 12,100 US vol (GAds), with variants at 14,800. "hidden calculator app"/"calculator hide app" are 3,600 each, "calculator vault" 1,600, "photo vault" 2,900 — [seodata: how to hide photos on iphone](https://www.seodata.dev/keyword/how-to-hide-photos-on-iphone); [seodata: calculator vault](https://www.seodata.dev/keyword/calculator-vault); [seodata: photo vault](https://www.seodata.dev/keyword/photo-vault).
- iPhone privacy settings demand: "iphone privacy settings" 1,300 and "iphone security check" 1,300 US vol (GAds) — [seodata: iphone privacy settings](https://www.seodata.dev/keyword/iphone-privacy-settings); [seodata: iphone security check](https://www.seodata.dev/keyword/iphone-security-check).
- The password head term is enormous but held by brands. "password generator" is 201,000 US vol (GAds) — [seodata](https://www.seodata.dev/keyword/password-generator) — and 2,240,000 by Semrush's US estimate, a large conflict. Even passwordsgenerator.net, with 4.35K referring domains, sits at #15 — [Semrush: passwordsgenerator.net](https://www.semrush.com/website/passwordsgenerator.net/overview/).

### Inferences
Scores run 1–5, where higher is better. E = ease and low risk, so 5 means easiest and safest. Product = D×W×A×L×E (maximum 3,125). Evidence for each score is in the sections below.

| Rank | Tool | D: Demand | W: Winnable in 6–12 mo | A: Audience fit | L: Linkability | E: Ease/low risk | Product |
|---|---|---|---|---|---|---|---|
| 1 | **Photo Privacy Scanner**: EXIF/GPS/HEIC viewer, one-tap metadata remover, "what this photo reveals" summary | 4 | 3 | 4 | 5 | 3 | **720** |
| 2 | **Calculator-disguise vault demo** (with decoy-vault and break-in-photo explainers) anchoring a "hide photos on iPhone" guide hub | 4 | 3 | 5 | 3 | 4 | **720** |
| 3 | **iPhone Privacy Checkup** (interactive checklist plus local score, updated per iOS release) | 3 | 3 | 5 | 3 | 4 | **540** |
| 4 | Password strength check plus HIBP breach check (zxcvbn-ts + k-anonymity range API) | 4 | 2 | 3 | 4 | 4 | 384 |
| 5 | "Time to crack" calculator plus an annual table, extended to AES-256 vs quantum (data asset) | 3 | 3 | 2 | 5 | 4 | 360 |
| 6 | Face or region blur, pixelate and redact (on-device face detection; output stripped of EXIF) | 4 | 2 | 3 | 3 | 3 | 216 |
| 7 | Encrypt a photo or file in the browser (age format; passphrase; optional post-quantum hybrid keys) | 2 | 4 | 3 | 3 | 3 | 216 |
| 8 | Private HEIC→JPG converter (no upload; optional "remove location") | 5 | 2 | 3 | 2 | 3 | 180 |
| 9 | Generator long-tail pages (passphrase/EFF diceware, iPhone passcode/PIN, Wi-Fi, by length) | 4 | 2 | 2 | 2 | 5 | 160 |
| 10 | Post-quantum explainer / in-browser ML-KEM demo | 3 | 2 | 2 | 4 | 3 | 144 |
| 11 | Steganography (hide a message in an image) | 2 | 4 | 1 | 2 | 4 | 64 |
| 12 | Text encrypt/decrypt (AES-GCM) | 2 | 3 | 1 | 2 | 4 | 48 |
| 13 | Self-destructing note (needs a server) | 3 | 2 | 2 | 3 | 1 | 36 |
| 14 | Password-protect a PDF / encrypted ZIP | 3 | 1 | 2 | 2 | 3 | 36 |
| 15 | Hash generator | 2 | 3 | 1 | 1 | 5 | 30 |

- Tie-break between #1 and #2: #1 brings more search demand and more links, while #2 converts best because its visitors are already shopping for a vault. Build both first.
- Ranks 4, 5 and 9 should be one "Password Lab" hub with a shared code base: generator → strength check → breach check → crack time. Built together they are cheap and cross-link well. On its own, the hub is a link and authority play, not a big installs driver.
- Suggested sequence: months 0–3 build #2, #1 (viewer and remover MVP) and #3. Months 3–6 build the Password Lab (#4/#5/#9) and publish a first "crack-time table" data page. Months 6–12 build #6, #7 and #8.

### Gaps
- No Google Trends lines, global volumes or live Google top-10 checks were collected (details in the next section). The scores therefore rest on US Google Ads volumes, Semrush estimates and a proxy SERP.
- The volumes of the post-quantum, crack-time and calculator-vault clusters are partly unmeasured: seodata.dev had no page for several of those queries.

---

## Search demand, SERP competition and new-domain winnability, per candidate

### Takeaway
The head terms ("password generator", "heic to jpg", "blur image", "password protect pdf") are too big and too brand-dominated for a new domain within 12 months. The winnable demand sits in mid-volume clusters held by **small single-purpose tool sites** with Semrush Authority Scores of about 33–48 and 1.5K–4.7K referring domains: EXIF/photo location, password strength, Wi-Fi/PIN generators, steganography, and calculator-vault/hide-photos content. A new site can realistically reach page 1 for long-tail and iPhone-modified variants within 6–12 months. Head terms are likely 18–36+ months away or out of reach (estimate).

### Cited Findings

#### Password generator (incl. passphrase, PIN, Wi-Fi)
- Head and close variants, US vol (GAds): "password generator" 201,000; "random password generator" 74,000; "strong password generator" 40,500; "password generator 12 characters" 40,500; "online password generator" 4,400 — [seodata: password generator](https://www.seodata.dev/keyword/password-generator); [seodata: random password generator](https://www.seodata.dev/keyword/random-password-generator); [seodata: wifi password generator](https://www.seodata.dev/keyword/wifi-password-generator).
- Semrush US vol for the same queries: "password generator" 2,240,000, "password generator 15 characters" 27,100, "random password generator" 74,000, "strong password generator" 33,100. Its 2.24M figure conflicts with Google Ads' 201,000 — [Semrush: passwordsgenerator.net](https://www.semrush.com/website/passwordsgenerator.net/overview/).
- Long-tail, US vol (GAds): "passphrase generator" 8,100 — [seodata](https://www.seodata.dev/keyword/passphrase-generator); "diceware" 1,000; "diceware password generator" 110 — [seodata](https://www.seodata.dev/keyword/diceware); "wifi password generator" 480 (CPC $3.38) — [seodata](https://www.seodata.dev/keyword/wifi-password-generator); "pin generator" 880; "random pin generator" 320 — [seodata](https://www.seodata.dev/keyword/pin-generator).
- **Intent trap:** "pin generator" is largely about Pinterest pins. Autocomplete shows "pin generator pinterest", "pin generator vs tailwind" and "pin generator cost", and the related keywords include "pinterest pin generator" and "ai pinterest pin generator" — [Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=pin%20generator); [seodata](https://www.seodata.dev/keyword/pin-generator).
- Autocomplete long-tails: length-specific ("password generator 12/15/16/20/14/8 characters"), "password generator with words" and "password generator lastpass". For iPhone: "does apple have a password generator", "can iphone generate passwords", "password generator shortcut iphone". For Wi-Fi: "wifi password generator words", "...for cafe", "...from qr code" — [Autocomplete: password generator](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=password%20generator); [Autocomplete: password generator for iphone](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=password%20generator%20for%20iphone); [Autocomplete: wifi password generator](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=wifi%20password%20generator).
- Who ranks (Semrush US positions): passwordsgenerator.net (Authority Score 36, 4.35K referring domains) is #15 for "password generator" and #9 for "password generator 15 characters" — [Semrush](https://www.semrush.com/website/passwordsgenerator.net/overview/). strongpasswordgenerator.org (Authority Score 36, 1.5K referring domains, 221K visits) is #5 for "strong password generator", #2 for "password generator with words" (2,400) and #20 for "how to create a strong password" (550,000 Semrush US vol) — [Semrush](https://www.semrush.com/website/strongpasswordgenerator.org/overview/). dinopass.com (kids' passwords; 2.84K referring domains) is #1 for "kids password creator" — [Semrush](https://www.semrush.com/website/dinopass.com/overview/).
- Proxy SERP for "passphrase generator": Malwarebytes, Proton Pass, Bitwarden, RoboForm, ghacks.net, plus very small sites (tools.arantius.com, jsscribe.github.io) — [Malwarebytes](https://www.malwarebytes.com/campaigns/create-a-passphrase); [Proton](https://proton.me/pass/passphrase-generator); [Bitwarden](https://bitwarden.com/passphrase-generator/); [ghacks](https://www.ghacks.net/tools/passphrase-generator/); [arantius](https://tools.arantius.com/password).
- Proxy SERP for "wifi password generator": dominated by small sites and apps — randomkeygen.com, teampassword.com, switchlabs.dev, miniwebtool, rapidtoolset, safepasswordgenerator.net, codaone.ai, plus an App Store app — [randomkeygen](https://randomkeygen.com/wifi-password); [TeamPassword](https://teampassword.com/wifi-hub/wifi/generator); [miniwebtool](https://miniwebtool.com/wpa-key-generator/); [safepasswordgenerator](https://safepasswordgenerator.net/wifi-password-generator/).

#### Password strength checker plus breach check
- US vol (GAds): "password strength test" 6,600; "password checker" 4,400; "how secure is my password" 4,400 (CPC $3.06); "how safe is my password" 4,400; "password strength checker" 3,600; "password tester" 3,600; "measure password strength" 2,900; "how strong is my password" 1,600 — [seodata: password strength checker](https://www.seodata.dev/keyword/password-strength-checker); [seodata: how secure is my password](https://www.seodata.dev/keyword/how-secure-is-my-password); [seodata: password checker](https://www.seodata.dev/keyword/password-checker).
- Breach intent, US vol (GAds): "have i been pwned" 165,000 (navigational); "is have i been pwned safe" 2,400; "password breached" 5,400; "leaked password(s)" 14,800 (likely news-driven); "has my password been leaked" 260 — [seodata: have i been pwned](https://www.seodata.dev/keyword/have-i-been-pwned); [seodata: has my password been leaked](https://www.seodata.dev/keyword/has-my-password-been-leaked).
- Autocomplete shows brand-navigational and student/developer intent: "how secure is my password security.org / .net / password monster / nordpass / game", and "password strength checker python / project / github / project report pdf" — [Autocomplete: how secure is my password](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=how%20secure%20is%20my%20password); [Autocomplete: password strength checker](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=password%20strength%20checker).
- A small site wins here. passwordmonster.com (Authority Score 43, 3K referring domains, 61.5K organic visits a month) ranks #1 for "password tester", #2 for "password checker" and #1 for "password strength" — [Semrush: passwordmonster.com](https://www.semrush.com/website/passwordmonster.com/overview/).
- Proxy SERP for "password strength checker": Bitwarden, Proton, pCloud, Geekflare, TeamPassword, shadcn.io, W3Schools, Open University, Victoria (AU) government — [Bitwarden](https://bitwarden.com/en-gb/password-security-checker.md); [Proton](https://proton.me/pass/password-strength-tester); [pCloud](https://pcloud.com/pass/free-password-strength-checker); [Geekflare](https://geekflare.com/tools/password-strength-checker/); [W3Schools](https://www.w3schools.com/tools/tool_password_strength.php); [service.vic.gov.au](https://service.vic.gov.au/passtester).

#### "How long to crack my password" calculator
- seodata.dev had no volume page for "how long to crack password", "password crack time calculator" or "time to crack password" (HTTP 404 = no data). Autocomplete, however, shows strong **year-stamped, annual** demand: "how long to crack password 2026 / 2025 / chart / table / by length / calculator / test", "time to crack password chart 2026", "password crack time simulator / estimator" — [Autocomplete: how long to crack password](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=how%20long%20to%20crack%20password); [Autocomplete: password crack time](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=password%20crack%20time); [Autocomplete: time to crack password](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=time%20to%20crack%20password).
- AES queries exist in autocomplete: "how long to crack aes 256", "how long to break aes 256 encryption", "how many years to crack aes 256" — [Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=how%20long%20to%20crack%20aes).
- Proxy SERP is mostly editorial coverage of Hive Systems' table plus classic calculators: TechRepublic, CNBC, World Economic Forum, tech.co, labnol, sqmagazine, GRC "Haystack" — [TechRepublic](https://techrepublic.com/article/time-to-crack-your-password-guide/); [CNBC](https://www.cnbc.com/2022/03/20/study-if-your-passwords-are-less-than-8-characters-long-change-them.html); [WEF](https://weforum.org/agenda/2021/12/passwords-safety-cybercrime); [GRC Haystack](https://www.grc.com/haystack.htm); [tech.co](https://tech.co/cybersecurity/how-long-hacker-crack-password).

#### Text encrypt/decrypt
- US vol (GAds): "encrypt text" 1,900; "encrypt message" 2,400; "decrypt text" 590; "aes encryption online" 720 (CPC $8.19); "aes-256 encryption online" 170; "encrypt text online" 110 — [seodata: encrypt text](https://www.seodata.dev/keyword/encrypt-text); [seodata: decrypt text](https://www.seodata.dev/keyword/decrypt-text); [seodata: aes encryption online](https://www.seodata.dev/keyword/aes-encryption-online); [seodata: encrypt text online](https://www.seodata.dev/keyword/encrypt-text-online).
- Autocomplete shows developer and "crack it" intent: "aes encryption online pkcs7 / hex / with padding", "decrypt text without key", "decrypt text ai". It also shows an iPhone messaging angle: "encrypt text messages iphone" — [Autocomplete: aes encryption online](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=aes%20encryption%20online); [Autocomplete: decrypt text](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=decrypt%20text); [Autocomplete: encrypt text](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=encrypt%20text).

#### File encrypt/decrypt
- US vol (GAds): "encrypt file" 1,900; "how to encrypt a file" 1,900; "file encryption" 1,600; "encrypt file online" only 50 — [seodata: encrypt file](https://www.seodata.dev/keyword/encrypt-file); [seodata: encrypt file online](https://www.seodata.dev/keyword/encrypt-file-online).
- The photo-specific autocomplete fits the app well: "encrypt photos on iphone", "encrypt photo with password", "encrypted photo storage app", "encrypted photo app" — [Autocomplete: encrypt photo](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=encrypt%20photo). "encrypt files on iphone" also appears — [Autocomplete: encrypt file](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=encrypt%20file).

#### Photo EXIF/metadata viewer and remover (GPS, HEIC)
- Viewer, US vol (GAds): "metadata viewer" 8,100; "exif data" 4,400; "exif data viewer"/"exif data reader"/"find exif data" 3,600; "exif viewer" 2,900; "photo metadata viewer"/"image metadata viewer" 2,400; "check photo metadata" 720 — [seodata: metadata viewer](https://www.seodata.dev/keyword/metadata-viewer); [seodata: exif viewer](https://www.seodata.dev/keyword/exif-viewer); [seodata: check photo metadata](https://www.seodata.dev/keyword/check-photo-metadata).
- Location, US vol (GAds): "where was this photo taken" 2,400 (Semrush US vol 8,100, a conflict); "get image location" 2,400; "find picture location" 1,900; "photo location"/"image location finder" 1,600; "find location of photo" 880. Semrush also lists "when was this photo taken" at 4,400 — [seodata: where was this photo taken](https://www.seodata.dev/keyword/where-was-this-photo-taken); [seodata: find location of photo](https://www.seodata.dev/keyword/find-location-of-photo); [Semrush: pic2map.com](https://www.semrush.com/website/pic2map.com/overview/); [Semrush: jimpl.com](https://www.semrush.com/website/jimpl.com/overview/).
- Remover, US vol (GAds): "metadata remover"/"delete metadata" 4,400 (CPC $6.51); "erase metadata" 2,900; "remove metadata from photo"/"remove image metadata" 2,400; "exif remover" 1,600; "remove exif data" 1,300; "how to turn off location on photos" 1,000; "how to remove location from photo(s)" 590; "remove location from photo" 210 — [seodata: metadata remover](https://www.seodata.dev/keyword/metadata-remover); [seodata: remove metadata from photo](https://www.seodata.dev/keyword/remove-metadata-from-photo); [seodata: remove location from photo](https://www.seodata.dev/keyword/remove-location-from-photo).
- iPhone modifiers rank high in autocomplete: "remove metadata from photo iphone" and "remove location from photo iphone" are the #2 suggestions. Also suggested: "find location of photo iphone", "find location of photo sent to me", "check photo metadata iphone", "heic metadata viewer / remover / location" — [Autocomplete: remove metadata from photo](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=remove%20metadata%20from%20photo); [Autocomplete: remove location from photo](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=remove%20location%20from%20photo); [Autocomplete: heic metadata](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=heic%20metadata); [Autocomplete: find location of photo](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=find%20location%20of%20photo).
- Who ranks (Semrush US): jimpl.com is #2 for "exif data viewer" and #2 for "when was this photo taken" (Authority Score 42, 3.54K referring domains) — [Semrush](https://www.semrush.com/website/jimpl.com/overview/). pic2map.com is #4 for "where was this photo taken" (Authority Score 41, 2.28K referring domains) — [Semrush](https://www.semrush.com/website/pic2map.com/overview/). pixelpeeper.com is #8 for the same query (Authority Score 34, 3.08K referring domains) — [Semrush](https://www.semrush.com/website/pixelpeeper.com/overview/). metadata2go.com is #2 for "metadata viewer" (Authority Score 48, 4.67K referring domains) — [Semrush](https://www.semrush.com/website/metadata2go.com/overview/).
- Proxy SERP for the viewer: Cloudinary's Photo Location Viewer (reads GPS in-browser; accepts HEIC), Sightengine, Jeffrey's regex.info viewer, pics.io, ezgif (runs ExifTool server-side), t.ly, PixelPeeper, devglan — [Cloudinary](https://cloudinary.com/tools/photo-location-viewer); [Sightengine](https://sightengine.com/exif-metadata-viewer); [regex.info](https://regex.info/blog/other-writings/online-exif-image-data-viewer); [ezgif](https://ezgif.com/view-metadata); [PixelPeeper](https://pixelpeeper.com/exif-data-viewer).
- Proxy SERP for the remover: Cloudinary, **Proton Drive's metadata remover** (photos and PDFs, up to 10 files of 10 MB), ezgif, W3Schools (a canvas re-encode on-device), wallpapers.com, pics.io, plus IONOS and Comparitech guides — [Cloudinary](https://cloudinary.com/tools/remove-metadata-from-image); [Proton Drive](https://proton.me/drive/metadata-remover); [W3Schools](https://www.w3schools.com/tools/tool_exif_remover.php); [IONOS](https://www.ionos.com/digitalguide/websites/web-design/removing-exif-data/).

#### Image blur, redaction and face blur
- US vol (GAds): "blur image" 18,100; "pixelate image" 14,800; "image pixelator" 8,100; "blur photo" 8,100; "blur face"/"blur faces" 5,400; "blurred face" 4,400; "blur a face" 2,900; "face blur" 1,900; "blur face in photo" 1,600 (competition 0.33); "redact image" 480; "redact photo" 170 — [seodata: blur image](https://www.seodata.dev/keyword/blur-image); [seodata: pixelate image](https://www.seodata.dev/keyword/pixelate-image); [seodata: blur face](https://www.seodata.dev/keyword/blur-face); [seodata: blur face in photo](https://www.seodata.dev/keyword/blur-face-in-photo); [seodata: redact image](https://www.seodata.dev/keyword/redact-image).
- Autocomplete iPhone variants: "blur faces on iphone", "blur face in photo iphone", "pixelate face iphone"; app-brand intent: "blur face capcut", "blur face in photo picsart/canva" — [Autocomplete: blur face](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=blur%20face); [Autocomplete: pixelate face](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=pixelate%20face).
- Proxy SERP for "blur face in photo online free": Cloudinary, Adobe Express, iLoveIMG, Kapwing, Fotor, Filmora, img2go, PixelBin, plus smaller redact.dev, onlinetools.com, wavespeed.ai, watermarkly and blurvista.github.io — [Cloudinary](https://cloudinary.com/tools/face-blur-image); [iLoveIMG](https://iloveimg.com/blog/blur-face-in-image); [redact.dev](https://redact.dev/tools/face-redactor); [onlinetools](https://onlinetools.com/image/blur-face-in-image); [blurvista](https://blurvista.github.io/). iLoveIMG alone has an Authority Score of 76, 17.83K referring domains and 40.2M visits a month — [Semrush: iloveimg.com](https://www.semrush.com/website/iloveimg.com/overview/).

#### Steganography
- US vol (GAds): "steganography decoder" 1,900; "steganography online" 480; "stego image decoder" 320 — [seodata: steganography decoder](https://www.seodata.dev/keyword/steganography-decoder); [seodata: steganography online](https://www.seodata.dev/keyword/steganography-online).
- Autocomplete has an education and CTF slant: "steganography meaning / definition / pronunciation / in cyber security / tools", "hidden message in image generator / decoder / finder" — [Autocomplete: steganography](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=steganography); [Autocomplete: hide message in image](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=hide%20message%20in%20image).

#### Hash generator
- US vol (GAds): "md5 hash generator" 1,900; "sha256 hash generator"/"sha256 online" 1,300; "hash generator" 1,000; "md5 generator" 720; "sha256 generator" 590 — [seodata: hash generator](https://www.seodata.dev/keyword/hash-generator); [seodata: md5 generator](https://www.seodata.dev/keyword/md5-generator); [seodata: sha256 generator](https://www.seodata.dev/keyword/sha256-generator).

#### iPhone privacy checkup quiz/score
- US vol (GAds): "iphone privacy settings" 1,300, with close variants ("privacy settings on iphone" etc.) around 1,000 each; "iphone security check" 1,300 (competition 0.45, CPC $5.30); "safety check iphone" 320 — [seodata: iphone privacy settings](https://www.seodata.dev/keyword/iphone-privacy-settings); [seodata: iphone security check](https://www.seodata.dev/keyword/iphone-security-check).
- Autocomplete: "iphone privacy settings to turn off (reddit)", "iphone privacy check / checkup / checklist", "is my iphone hacked (test / how to check / right now)", "iphone security check app / online / free" — [Autocomplete: iphone privacy check](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=iphone%20privacy%20check); [Autocomplete: is my iphone hacked](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=is%20my%20iphone%20hacked); [Autocomplete: iphone security check](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=iphone%20security%20check).
- Proxy SERP is high-authority editorial and NGO checklists, with no interactive tools seen: EFF Surveillance Self-Defense, McAfee, Surfshark, PIRG, Tom's Guide, Aura, Macworld, AllAboutCookies, Techlicious, ExpressVPN — [EFF SSD](https://ssd.eff.org/module/how-to-get-to-know-iphone-privacy-and-security-settings); [PIRG](https://pirg.org/massachusetts/edfund/resources/iphone-privacy-settings/); [Tom's Guide](https://tomsguide.com/phones/iphones/check-your-iphone-right-now-3-privacy-settings-you-need-to-turn-off-immediately); [AllAboutCookies](https://allaboutcookies.org/iphone-privacy-settings).

#### Self-destructing note
- US vol (GAds): "privnote" 6,600; "onetimesecret" 5,400; "one time secret" 3,600; "self destructing message" 260 — [seodata: privnote](https://www.seodata.dev/keyword/privnote); [seodata: one time secret](https://www.seodata.dev/keyword/one-time-secret); [seodata: self destructing message](https://www.seodata.dev/keyword/self-destructing-message).
- Incumbents: privnote.com (715.6K visits a month, Authority Score 43, 7.49K referring domains; its top keyword market shown is Germany, where "privnote" has 22,200 searches) — [Semrush: privnote.com](https://www.semrush.com/website/privnote.com/overview/). onetimesecret.com (653.7K visits, Authority Score 45, 4.75K referring domains) — [Semrush: onetimesecret.com](https://www.semrush.com/website/onetimesecret.com/overview/).

#### Password-protect a PDF / encrypted ZIP
- US vol (GAds): "password protect pdf" 8,100 (and many 8,100 variants such as "how to password protect a pdf"); "encrypt pdf" 1,600; "password protect zip" 2,900; "password protect zip file" 2,400 — [seodata: password protect pdf](https://www.seodata.dev/keyword/password-protect-pdf); [seodata: encrypt pdf](https://www.seodata.dev/keyword/encrypt-pdf); [seodata: password protect zip file](https://www.seodata.dev/keyword/password-protect-zip-file).
- Autocomplete is dominated by platform how-tos: "password protect pdf on mac / on iphone / windows / adobe", "password protect zip file windows 11 / mac / with 7zip" — [Autocomplete: password protect pdf](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=password%20protect%20pdf); [Autocomplete: password protect zip](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=password%20protect%20zip).
- Incumbent PDF tool domains are huge: smallpdf.com has an Authority Score of 83 and 36.76K referring domains; ilovepdf.com has an Authority Score of 92 and 31.16K referring domains — [Semrush: smallpdf.com](https://www.semrush.com/website/smallpdf.com/overview/); [Semrush: ilovepdf.com](https://www.semrush.com/website/ilovepdf.com/overview/).

#### Discovered candidates
- **HEIC→JPG:** "heic to jpg" has 246,000 US vol by both Google Ads and Semrush. "convert heic to jpg" is 60,500 and "heic to jpg converter" 33,100 (GAds); "how to convert heic to jpg" is 18,100 (GAds) but 135,000 by Semrush — [seodata: heic to jpg](https://www.seodata.dev/keyword/heic-to-jpg); [seodata: heic to jpg converter](https://www.seodata.dev/keyword/heic-to-jpg-converter). heictojpg.com ranks #1 for "heic to jpg" with an Authority Score of only 51 and 2.03K referring domains, earning 424K organic visits a month (+37% month on month) — [Semrush: heictojpg.com](https://www.semrush.com/website/heictojpg.com/overview/). Autocomplete includes "heic to jpg without losing metadata", "...without losing quality" and "heic to jpg on iphone" — [Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=heic%20to%20jpg%20without).
- **Hide photos, vaults and calculator apps** (content plus demo), US vol (GAds): "hide pictures" 22,200; "how to hide a photo on iphone" 14,800; "how to hide photos on iphone" 12,100; "hide photos iphone" 8,100; "hide album iphone" 3,600; "app to hide photos" 3,600; "photo vault" 2,900; "calculator vault" 1,600; "hidden calculator app" 3,600; "secret calculator app"/"fake calculator apps" 1,000; "private photo vault" 1,000 — [seodata: how to hide photos on iphone](https://www.seodata.dev/keyword/how-to-hide-photos-on-iphone); [seodata: hide photos](https://www.seodata.dev/keyword/hide-photos); [seodata: calculator vault](https://www.seodata.dev/keyword/calculator-vault); [seodata: secret calculator app](https://www.seodata.dev/keyword/secret-calculator-app); [seodata: private photo vault](https://www.seodata.dev/keyword/private-photo-vault).
- Autocomplete for vault queries: "how to hide photos on iphone 17 / 18 / 18 pro / ios 26"; "hidden album iphone passcode / face id only / not showing / missing"; "secret calculator app how to unlock / for saving pictures and videos / password reset"; "fake calculator app how to open / magic trick"; "calculator vault forgot password / how to open"; "photo vault recovery / forgot password / transfer to computer" — [Autocomplete: how to hide photos on iphone](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=how%20to%20hide%20photos%20on%20iphone); [Autocomplete: hidden album iphone](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=hidden%20album%20iphone); [Autocomplete: secret calculator app](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=secret%20calculator%20app); [Autocomplete: photo vault](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=photo%20vault).
- Proxy SERP for "calculator vault app iphone hide photos": **every result was an App Store listing**, for example "Hide Photos: Calculator Vault", "Calculator Lock - Hide Photos", "Vault - Secret storage", "Photo Vault Secret Calculator" — [App Store: Hide Photos: Calculator Vault](https://apps.apple.com/us/app/-/id6772916093); [App Store: Calculator Lock](https://apps.apple.com/app/id6532595758); [App Store: Vault - Secret storage](https://apps.apple.com/us/app/id1543529533).
- **Finding hidden apps** (a demand the vault both serves and is threatened by), US vol (GAds): "how to unhide apps on iphone" 40,500; "how to find hidden apps on iphone" 18,100 — [seodata](https://www.seodata.dev/keyword/how-to-find-hidden-apps-on-iphone).
- **Break-in photos:** autocomplete has "who tried to unlock my phone app", "see who tried to unlock your phone", "intruder selfie alert iphone". seodata.dev had no volume page for these — [Autocomplete: who tried to unlock my phone](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=who%20tried%20to%20unlock%20my%20phone); [Autocomplete: intruder selfie](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=intruder%20selfie).
- **Post-quantum**, US vol (GAds): "post quantum cryptography" 5,400 (CPC $14.92, B2B); "quantum encryption" 4,400; "post quantum encryption" 2,900; "quantum resistant encryption" 1,300; "harvest now decrypt later" 210; "will quantum computers break encryption" 170 — [seodata: post quantum encryption](https://www.seodata.dev/keyword/post-quantum-encryption); [seodata: harvest now decrypt later](https://www.seodata.dev/keyword/harvest-now-decrypt-later); [seodata: quantum computer break encryption](https://www.seodata.dev/keyword/quantum-computer-break-encryption).

#### Trend direction (limited evidence)
- Annual refresh pattern: crack-time queries carry "2025" and "2026" in autocomplete (cited above), and hide-photos queries carry new device and OS names ("iphone 17 / 18 / ios 26") — [Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=how%20to%20hide%20photos%20on%20iphone).
- Organic traffic change month on month (Semrush, Oct 2026) is domain-level, not keyword-level: heictojpg.com +37% ([Semrush](https://www.semrush.com/website/heictojpg.com/overview/)); theyseeyourphotos.com +11% ([Semrush](https://www.semrush.com/website/theyseeyourphotos.com/overview/)); strongpasswordgenerator.org +100% ([Semrush](https://www.semrush.com/website/strongpasswordgenerator.org/overview/)); passwordmonster.com −4% ([Semrush](https://www.semrush.com/website/passwordmonster.com/overview/)); jimpl.com −6% ([Semrush](https://www.semrush.com/website/jimpl.com/overview/)); pic2map.com −7% ([Semrush](https://www.semrush.com/website/pic2map.com/overview/)); dinopass.com −60%, possibly school seasonality ([Semrush](https://www.semrush.com/website/dinopass.com/overview/)).

### Inferences
- **New-domain outlook, 6–12 months (estimate):**
  - Realistic for page 1–2:
    - EXIF/metadata long-tails, especially iPhone- and HEIC-modified ones ("remove location from photo iphone", "heic metadata viewer", "check photo metadata iphone").
    - Wi-Fi and passcode generator pages, and "passphrase generator with words"-style long-tails.
    - Crack-time "chart/table 2027" queries, if a credible data page is published early.
    - "calculator vault" / "secret calculator app how to unlock"-style informational queries, where the SERP is all App Store listings and a helpful web page can slot in.
    - "iphone privacy checklist/checkup".
  - Unrealistic within 12 months: "password generator", "heic to jpg", "blur image", "password protect pdf", "have i been pwned" (navigational), and probably "metadata viewer" itself.
- The competitors that win the mid-tail are single-purpose domains with roughly 1.5K–4.7K referring domains built over years (passwordmonster, jimpl, pic2map, strongpasswordgenerator). A new site will not match that in 12 months. Its advantage is topical focus (iPhone + photos + privacy), plus a few genuinely linkable assets (next sections).
- "where was this photo taken" mixes privacy intent with OSINT and geolocation curiosity. Autocomplete shows "...ai", "...game" and "find location of photo sent to me". The page should be framed around *your own* photos ("what your photo reveals before you share it") so it attracts the convertible half.
- Because "password generator 12 characters" shares 20/20 SERP overlap with the head term, it is not easier than the head. Long-tails with distinct SERPs are better targets: Wi-Fi, passphrase, iPhone passcode.

### Gaps
- **Global volumes** were not collected. seodata.dev supports other countries, but only US was queried. Semrush showed Germany for privnote and India for iLoveIMG/Smallpdf as top markets, but not volumes for these clusters.
- **Google Trends** trend lines were not accessed (no API access). Trend direction above is indirect.
- **Live Google top-10** was not checked for any query. The proxy SERP engine is not Google. The search budget ran out before proxy SERPs for steganography, hash generators, text encryption, PDF/ZIP, HEIC→JPG, "how to hide photos on iphone" and "how to find hidden apps on iphone" could be run.
- No volume data (seodata.dev 404) for: "how long to crack password", "password crack time calculator", "time to crack password", "how long to crack aes 256", "hidden album iphone", "lock photos iphone", "fake calculator app", "calculator vault app", "intruder selfie", "they see your photos", "random 4 digit pin generator", "password leak checker".
- No keyword difficulty scores (Ahrefs/Semrush KD) were obtained. Winnability is judged from competitors' Authority Scores and referring-domain counts.

---

## Audience fit: which tool users overlap with likely iPhone photo-vault installers (and which traffic is vanity)

### Takeaway
The best-fit traffic comes from people who are **already worried about photos on their iPhone**: hide-photos and vault queries, photo location and metadata, iPhone privacy settings, blurring faces on iPhone, and encrypting photos on iPhone. Password tools bring broad, mostly desktop, password-manager-minded traffic, which is a medium fit. Hash, cipher, steganography, AES-online and "password strength checker python" queries are mostly students and developers. That is vanity traffic for installs, even though it can attract links.

### Cited Findings
- High-fit evidence, where iPhone modifiers rank near the top of autocomplete:
  - "remove metadata from photo iphone" and "remove location from photo iphone" are the #2 suggestions ([Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=remove%20location%20from%20photo)).
  - "encrypt photos on iphone" ([Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=encrypt%20photo)).
  - "blur faces on iphone" ([Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=blur%20face)).
  - "hidden photo vault app iphone" and "secret photo vault" ([Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=hidden%20photo%20vault)).
  - "lock photos iphone app", "lock iphone photos with face id" ([Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=lock%20photos%20iphone)).
- Vault-shopping intent: "app to hide photos" 3,600; "photo vault app" 1,000; "private photo vault app" 590 US vol (GAds) — [seodata: hide photos](https://www.seodata.dev/keyword/hide-photos); [seodata: private photo vault](https://www.seodata.dev/keyword/private-photo-vault).
- Competitor-support intent: "calculator vault forgot password", "photo vault recovery", "photo vault app transfer to computer", "secret calculator app password reset" — [Autocomplete: calculator vault](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=calculator%20vault); [Autocomplete: photo vault](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=photo%20vault).
- Vanity evidence:
  - cryptii.com (5.12K referring domains, 1.29M visits) gets its traffic from "caesar cipher", "binary translator" and "shift cipher" ([Semrush: cryptii.com](https://www.semrush.com/website/cryptii.com/overview/)). dcode.fr does the same from "binary converter", "words with letters" and "prime number checker" ([Semrush: dcode.fr](https://www.semrush.com/website/dcode.fr/overview/)).
  - Student/developer long-tails: "password strength checker python / project / project in cyber security / github" ([Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=password%20strength%20checker)); "aes encryption online pkcs7 / hex" ([Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=aes%20encryption%20online)); "steganography in cyber security / pronunciation" ([Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=steganography)); "sha256 generator tool schneider" (industrial firmware) ([Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=sha256%20generator)); "pin generator pinterest" ([Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=pin%20generator)); "fake calculator app magic trick" ([Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=fake%20calculator%20app)).
- Mixed or adversarial audience: "how to unhide apps on iphone" (40,500) and "how to find hidden apps on iphone" (18,100) include people looking for *someone else's* hidden apps — [seodata](https://www.seodata.dev/keyword/how-to-find-hidden-apps-on-iphone). "secret calculator app how to unlock" suggests the same — [Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=secret%20calculator%20app).
- Competing vault apps advertise similar features (calculator disguise, Face ID, intruder selfies, "AES encryption"). A listing round-up notes that "military-grade encryption" claims are marketing language — [App Store: Hide Photos: Calculator Vault](https://apps.apple.com/us/app/-/id6772916093); [App Store: Calculator Lock - Hide Photos](https://apps.apple.com/app/id6532595758).

### Inferences
- **Audience-fit tiers (estimate):**
  - **Tier A (best):** calculator/vault demo plus hide-photos content; photo metadata/location scanner; iPhone privacy checkup; "encrypt photos on iPhone".
  - **Tier B:** face blur on iPhone; HEIC→JPG (iPhone owners, but often on Windows desktops); password strength/breach; file encryption.
  - **Tier C (vanity for installs):** hash, text cipher, steganography, AES-online, PDF/ZIP, generic password generator, self-destructing notes.
- Device mix matters more than raw volume. The app needs iOS 26+, so desktop and Android visitors cannot install it directly. Tools used mostly on iPhone convert better: hide-photos content, the privacy checkup, mobile photo metadata. Tools used mostly on desktop convert worse: hash, PDF, HEIC conversion on Windows, developer encryption tools. Per-tool App Store campaign tokens (see the cross-sell section) will measure this.
- Tier C tools can still be worth a cheap build if they earn links. cryptii and dcode show that cipher and puzzle tools attract thousands of referring domains. Those links lift the whole domain, but the tools themselves will not drive installs.
- The "find hidden apps" audience is a brand risk and a content opportunity at the same time. Honest pages ("Can someone find a calculator vault on my iPhone?") serve vault users and build trust without coaching anyone to deceive.

### Gaps
- No device-split data (mobile vs desktop share) per query was obtained. The fit tiers rely on query modifiers, not measured device shares.
- No conversion benchmarks for "tool page → App Store install" were found in this session.

---

## Linkability: which tools earn natural backlinks, press and AI-assistant citations

### Takeaway
Two link patterns are proven:
1. **Original-data assets updated every year.** Hive Systems' password-cracking table is re-covered by the tech press every year.
2. **Shareable "see what they see" privacy experiences.** Ente's *They See Your Photos* earned 2.17K referring domains on tiny search demand.

Single-purpose utilities (EXIF viewers, password checkers) accumulate 2K–4K referring domains slowly, mostly from resource lists. Big brands' generator pages earn links mostly because of the brand. For this app, the linkable bets are an on-device "what your photo reveals" scanner and a yearly "time to crack in 2027" data page that includes AES-256 and quantum.

### Cited Findings
- **security.org "How Secure Is My Password":**
  - Security.org added the tool in October 2020. Per the press release (as summarised in search results; the release was not fetched in full), it had been used by more than 20 million people — [GlobeNewswire](https://globenewswire.com/news-release/2020/10/22/2112844/0/en/Security-org-Adds-How-Secure-Is-My-Password-Tool-to-Site-As-Part-of-Cybersecurity-Awareness-Month.html).
  - The page claims "Trusted and used by millions" — [security.org](https://www.security.org/how-secure-is-my-password/).
  - The security.org domain has 26.45K referring domains (domain-level, Semrush) — [Semrush: security.org](https://www.semrush.com/website/security.org/overview/).
  - The tool is recommended by third parties, including Norton LifeLock's password guide, Techopedia's checker list, TechRadar's how-to and Fox News' CyberGuy — [Norton LifeLock](https://lifelock.norton.com/learn/internet-security/password-security); [Techopedia](https://www.techopedia.com/how-secure-is-my-password); [TechRadar](https://www.techradar.com/how-to/test-password-strength); [Fox News](https://foxnews.com/tech/how-secure-my-password-use-test-find-out.print).
- **Hive Systems password table:**
  - Published every year since 2020 (editions 2020 and 2022–2026). The authors claim "over 6 million" people have seen, read and shared it. The page offers a downloadable high-resolution copy and translations, a recommended citation, a BibTeX entry and a report ID (HS-PWD-2026-001) — [Hive Systems](https://www.hivesystems.com/blog/are-your-passwords-in-the-green).
  - The 2025 edition (RTX 5090s against bcrypt) was covered by Tom's Hardware, PC Gamer, TechRadar, TechSpot, HotHardware and heise — [Tom's Hardware](https://www.tomshardware.com/uk/pc-components/gpus/nvidia-rtx-5090-can-crack-an-8-digit-passcode-in-just-3-hours); [PC Gamer](https://www.pcgamer.com/software/security/heres-how-long-it-would-take-12-rtx-5090-gpus-to-crack-your-password-and-a-reminder-that-just-adding-more-characters-still-works); [TechRadar](https://www.techradar.com/pro/security/12-nvidia-rtx-5090-gpus-will-take-14-days-to-crack-a-complex-6-character-password-but-i-dont-think-you-should-care); [TechSpot](https://www.techspot.com/news/107867-geforce-rtx-5090-cracks-passwords-up-twice-fast.html); [heise](https://heise.de/-10373456).
  - Earlier editions were covered by CNBC (2022) and the World Economic Forum (2021) — [CNBC](https://www.cnbc.com/2022/03/20/study-if-your-passwords-are-less-than-8-characters-long-change-them.html); [WEF](https://weforum.org/agenda/2021/12/passwords-safety-cybercrime).
- **Ente's They See Your Photos:**
  - theyseeyourphotos.com has 2.17K referring domains and 24.03K backlinks, but only about 9.8K organic visits a month and an Authority Score of 33 (Semrush, Oct 2026). Its links far exceed its search demand — [Semrush: theyseeyourphotos.com](https://www.semrush.com/website/theyseeyourphotos.com/overview/).
  - It was covered as "Ex-Googler's new site shows how much Google's AI can glean from your photos" — [GetCoAI](https://getcoai.com/news/ex-googlers-new-site-shows-how-much-googles-ai-can-glean-from-your-photos).
- **Single-purpose utility domains** (Semrush referring domains): jimpl.com 3.54K, pic2map.com 2.28K, pixelpeeper.com 3.08K, metadata2go.com 4.67K, passwordmonster.com 3K, passwordsgenerator.net 4.35K, dinopass.com 2.84K, strongpasswordgenerator.org 1.5K — [jimpl](https://www.semrush.com/website/jimpl.com/overview/); [pic2map](https://www.semrush.com/website/pic2map.com/overview/); [pixelpeeper](https://www.semrush.com/website/pixelpeeper.com/overview/); [metadata2go](https://www.semrush.com/website/metadata2go.com/overview/); [passwordmonster](https://www.semrush.com/website/passwordmonster.com/overview/); [passwordsgenerator.net](https://www.semrush.com/website/passwordsgenerator.net/overview/); [dinopass](https://www.semrush.com/website/dinopass.com/overview/); [strongpasswordgenerator.org](https://www.semrush.com/website/strongpasswordgenerator.org/overview/).
- **Cipher/puzzle tools:** cryptii.com has 5.12K referring domains and dcode.fr 8.07K — [cryptii](https://www.semrush.com/website/cryptii.com/overview/); [dcode](https://www.semrush.com/website/dcode.fr/overview/).
- **Brand suites:** Bitwarden links its generator to a passphrase generator, a username generator and a strength tester. Proton's Tools menu lists password, username, passphrase and QR-code generators plus a strength tester — [Bitwarden](https://bitwarden.com/password-generator/); [Proton](https://proton.me/pass/password-generator).
- **Topical hooks other brands use:** Proton's generator FAQ includes "Could quantum computers crack my passwords?", linking to a post-quantum article — [Proton](https://proton.me/pass/password-generator).

### Inferences
- **Most linkable for this brand:**
  - (a) An on-device "What your photo reveals" scanner. It copies Ente's proven hook but keeps the photo on the device, unlike Ente's Google Vision approach. That difference is itself a press angle: "a privacy demo that doesn't send your photo anywhere".
  - (b) An annual "Time to crack in 2027" data page. Publish a methodology, a downloadable chart, a citation block and BibTeX, as Hive does. Extend it with an AES-256 and quantum (Grover) column that quotes NIST.
  - (c) The calculator-disguise demo, as a novelty for app round-ups and parenting/tech explainers.
  - (d) The iPhone Privacy Checkup, as a resource for libraries, schools and consumer-advocacy pages.
- AI-assistant citations are most likely for pages that state clear, sourced facts with a methodology: tables, assumptions, "as of 2026" dates, and quoted NIST/OWASP guidance. Hive's citation block is a model. Tool pages should carry a short, factual explainer and FAQ so they can be quoted.

### Gaps
- No **page-level** referring-domain counts: the Semrush public pages are domain-level. Data for security.org's tool URL, Bitwarden's generator and Proton's generator was not available.
- No data on which pages ChatGPT, Perplexity, Gemini or Google AI Overviews cite for these queries. AI-citation claims above are inference.
- The 1Password, Bitwarden, NordPass and Proton generator pages' own backlink counts were not obtained. NordPass' page returned HTTP 403.
- Ente's own write-up of the campaign (blog) and any Wired-style original coverage were not verified. Only the GetCoAI coverage and the Product Hunt pointer were seen.

---

## Cross-sell patterns: how the best tool pages convert users without hurting usability or rankings

### Takeaway
Every major password-manager tool page follows the same pattern:
1. The tool comes first and is never gated.
2. The tool's own controls contain only "Copy" and "Regenerate".
3. The product pitch sits in the hero (above) and immediately after the tool (below), using a **bridge sentence tied to what the user just did**.
4. A suite of sibling tools is cross-linked, and an FAQ and education section sits below.

Google explicitly recommends small banners, including Safari Smart App Banners, over interstitials for app-install prompts. Apple's campaign links attribute App Store installs per tool. Only Bitwarden clearly claims local generation, so verifiable local processing is a real differentiator.

### Cited Findings
- **1Password:** inside the tool there are only "Copy password" and "Refresh password". The "Start free trial" and "Compare plans" CTAs sit below the tool. The bridge copy reads "Did you know that the 1Password app has this generator, too?" Types offered: Random, Memorable, PIN. The page makes no claim about where generation happens — [1Password](https://1password.com/password-generator).
- **Bitwarden:**
  - Hero buttons "Get Started Today" and "Try the Free Password Generator". Inside the tool, only copy and regenerate.
  - **Popup after copying:** "Get Started with Bitwarden" / "Login to Bitwarden".
  - Directly below the tool: "You just generated a strong password. Don't risk losing it."
  - Footer links to the passphrase generator, username generator and strength tester.
  - The FAQ says passwords "never travel across the internet or get stored on Bitwarden servers". Defaults: 14 characters, range 5–128 — [Bitwarden](https://bitwarden.com/password-generator/).
- **LastPass:**
  - "Try Personal free" and "Try Business free" sit above the tool. "Let LastPass generate your strong passwords, so you don't have to." plus "Get LastPass Free" sit below it.
  - The page says "Free trial for all plans. No credit card required." The FAQ cites the zxcvbn library.
  - The CTA URL carries `experiment_version=Password_Generator_Control`, a sign of A/B testing on the tool page.
  - No local-generation claim — [LastPass](https://www.lastpass.com/features/password-generator).
- **Proton Pass:**
  - Under the tool: "Powered by Proton Pass, secure password manager trusted by 100M+". Beside it, "More passwords", an app-rating badge and "Download".
  - A "Pass Plus" discount modal had a visible price bug ("[object Object]").
  - Free-plan sections, and an FAQ that includes a quantum question.
  - Tools menu: password, username, passphrase and QR-code generators plus a strength tester.
  - No local-generation claim — [Proton](https://proton.me/pass/password-generator).
- **Dashlane:** directly below the tool, "Like our Password Generator? You'll love our app." with "Try free for 14 days". A closing "Buy now and save 65%". No passphrase or PIN modes, and no local-generation claim — [Dashlane](https://www.dashlane.com/features/password-generator).
- **security.org (affiliate model):** discloses "We may earn compensation". A NordVPN banner ("Get 72% Off NordVPN") sits directly under the input, and "Password Tip" panels promote Surfshark, LifeLock and RoboForm through /go/ affiliate links. It claims "Entries are 100% secure and not stored in any way or shared with anyone. Period." without saying where processing happens — [security.org](https://www.security.org/how-secure-is-my-password/).
- **Hive Systems (lead-gen around a data asset):** "Let's Talk", CMMC audit and phishing-simulation CTAs surround the table — [Hive Systems](https://www.hivesystems.com/blog/are-your-passwords-in-the-green).
- **Ente's They See Your Photos (pure brand linkbait):** only "From Ente" in the header and footer, with no product CTA on the page — [theyseeyourphotos.com](https://theyseeyourphotos.com/).
- **Google Search Central:**
  - Dialogs should not interrupt access to content, and this "applies to all kinds of promotional dialogs, including app install prompts".
  - "Instead of full page interstitials, use banners that take up only a small fraction of the screen."
  - For app install banners, "you can use a browser-supported banner, such as Smart App Banners for Safari", or a small HTML banner linking to the app store — [Google: Avoid intrusive interstitials](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials).
- **Apple Smart App Banner:** add `<meta name="apple-itunes-app" content="app-id=myAppStoreID, app-argument=myURL">` to the head. Users "appreciate unobtrusive banners"; the banner has a prominent Close button, and "When the user returns to the webpage, the banner doesn't reappear" — [Apple Developer: Smart App Banners](https://developer.apple.com/documentation/webkit/promoting-apps-with-smart-app-banners).
- **Apple campaign links:**
  - Example format: `https://apps.apple.com/app/apple-store/id123456789?pt=123456&ct=test1234&mt=8`. The campaign token (`ct`) is up to 30 characters; the provider token (`pt`) stays the same across campaigns.
  - App Analytics captures "impressions, product page views, downloads, usage, sales, and subscriptions tied to each campaign token". Metrics appear only above a minimum threshold — [Apple: Campaign links](https://developer.apple.com/help/app-store-connect/view-app-analytics/manage-campaigns/).

### Inferences
- **Recommended pattern for this app (inference):**
  - (1) The tool sits above the fold with no gate and no interstitial.
  - (2) Add the Smart App Banner meta tag sitewide (it shows only in iOS Safari, is dismissible, and Google explicitly endorses it).
  - (3) After the user acts, show a one-line **contextual bridge**. Examples: "This photo carried your home's GPS location. Photos in Secret Photo Vault stay encrypted on your iPhone (no account, no cloud)." or "Your passcode guess-time: 9 minutes. The vault's calculator disguise means nobody knows there is a passcode to guess."
  - (4) Add a small inline app card below the tool with honest terms: "7-day free trial, then $4.99/month or $19.99 lifetime. Requires iOS 26."
  - (5) Give each tool its own `ct=` token (for example `ct=tool-exif`, `ct=calc-demo`) to compare installs per tool.
  - (6) Make CTAs device-aware: on iPhone link straight to the App Store; on desktop or Android show "Open on your iPhone" with a locally generated QR code.
  - (7) Cross-link sibling tools, and keep FAQ and education below the tool.
  - (8) Avoid security.org-style affiliate clutter. It dilutes the "privacy-first" brand.
- Stating verifiably that "processing happens on your device", backed by a strict Content Security Policy and open source code, is a differentiator. Most incumbents (1Password, LastPass, Proton, Dashlane, security.org) do not say where processing happens.

### Gaps
- NordPass' generator page returned HTTP 403, so its CTA pattern was not captured.
- No published conversion rates or A/B results for any of these pages were found. LastPass's experiment parameter shows testing happens, but not the results.
- Whether Apple Smart App Banners or campaign links interact with App Store product-page optimisation or custom product pages was not checked.

---

## Implementation for the top picks: libraries, security pitfalls and truthful privacy claims

### Takeaway
Every top pick can be built fully client-side with maintained, permissively or weakly-copyleft licensed libraries:
- ExifReader for metadata parsing; heic-to or libheif-js for HEIC; ExifTool-in-WASM, lossless segment stripping or a canvas re-encode for removal.
- zxcvbn-ts plus the HIBP range API for passwords.
- WebCrypto AES-GCM with a correct KDF (OWASP: PBKDF2-SHA256 ≥600k, or Argon2id ≥19 MiB/t=2) or the age format (typage) for encryption.
- @noble/post-quantum or typage hybrid keys for post-quantum demos.

The main pitfalls are:
- Unique AES-GCM IVs.
- CSPRNG plus rejection sampling for generators.
- Map tiles or analytics leaking data.
- iOS stripping GPS on web upload.
- LGPL or AGPL obligations.
- Overclaiming ("100% secure").

### Cited Findings

#### Library snapshot (npm registry and GitHub, fetched 2026-12-05)
| Need | Library | Licence | Latest (date) | Size / activity | Notes |
|---|---|---|---|---|---|
| Password strength | [@zxcvbn-ts/core](https://www.npmjs.com/package/@zxcvbn-ts/core) | MIT | 4.3.0 (2026-11-14) | 1.1 MB unpacked; ~3.15M weekly downloads | `@zxcvbn-ts/language-en` 4.1.2 is 5.3 MB unpacked, so lazy-load it. Has async matchers, i18n and a built-in **haveibeenpwned matcher** ([README](https://github.com/zxcvbn-ts/zxcvbn)) |
| (legacy) | [zxcvbn](https://www.npmjs.com/package/zxcvbn) (Dropbox) | MIT | 4.4.2 (2017-02-07) | 16K stars | Unmaintained since 2017, so prefer zxcvbn-ts |
| EXIF read (multi-format) | [exifreader](https://www.npmjs.com/package/exifreader) | **MPL-2.0** | 4.57.0 (2026-11-28) | 1.9 MB unpacked; repo pushed 2026-12-04 | Supports JPEG, JPEG XL, TIFF, PNG, **HEIC**, AVIF, WebP; modular imports such as `exifreader/groups` gps ([README](https://github.com/mattiasw/ExifReader)) |
| EXIF read (fast) | [exifr](https://www.npmjs.com/package/exifr) | MIT | 7.1.3 (**2021-08-05**) | ~3.1M weekly downloads | .jpg/.tif/.png/**.heic**/.avif; lite/mini bundles ([README](https://github.com/MikeKovarik/exifr)). Stale releases |
| EXIF write (JPEG) | [piexifjs](https://www.npmjs.com/package/piexifjs) | MIT | 1.0.6 (**2019-06-21**) | 83 KB | Stale |
| Read **and write** metadata (incl. HEIC) | [@uswriting/exiftool](https://www.npmjs.com/package/@uswriting/exiftool) | Apache-2.0 (wrapper) | 1.0.9 (2025-12-05) | 285 KB plus a runtime WASM download | ExifTool 13.42 running in WebAssembly via zeroperl; "no server requests are made for metadata extraction"; has a `writeMetadata()` API ([README](https://github.com/6over3/exiftool)) |
| HEIC decode | [heic-to](https://www.npmjs.com/package/heic-to) | **LGPL-3.0** | 1.6.7 (2026-10-27) | 25.6 MB unpacked | Tracks libheif 1.23.x; has a `heic-to/csp` build for strict CSP; has `isHeic()` ([README](https://github.com/hoppergee/heic-to)) |
| HEIC decode | [libheif-js](https://www.npmjs.com/package/libheif-js) | **LGPL-3.0** | 1.23.5 (2026-10-04) | 8.8 MB unpacked; ~6M weekly downloads | `wasm-bundle` and ESM builds for browsers ([README](https://github.com/catdad-experiments/libheif-js)) |
| HEIC (legacy) | [heic2any](https://www.npmjs.com/package/heic2any) | MIT | 0.0.4 (2023-03-29) | 2.07M weekly downloads | Stale |
| Hashing / KDF | [hash-wasm](https://www.npmjs.com/package/hash-wasm) | MIT (npm) | 4.13.0 (2026-11-07) | Argon2d/i/id v1.3 is 11 kB gzipped; bcrypt 11 kB; scrypt 10 kB; BLAKE3 9 kB; PBKDF2 ([README](https://github.com/Daninet/hash-wasm)) | Use for Argon2id |
| Hashing (pure JS) | [@noble/hashes](https://www.npmjs.com/package/@noble/hashes) | MIT | 2.4.0 (2026-08-27) | ~154M weekly downloads | — |
| Post-quantum KEM | [@noble/post-quantum](https://www.npmjs.com/package/@noble/post-quantum) | MIT | 0.7.1 (2026-08-27) | ML-KEM is about 7 KB gzipped | FIPS-203 ML-KEM-512/768/1024; README calls it "Auditable & minimal" and warns "ML-KEM is also probabilistic and relies on quality of CSPRNG" ([README](https://github.com/paulmillr/noble-post-quantum)) |
| Post-quantum KEM | [mlkem](https://www.npmjs.com/package/mlkem) | MIT | 3.1.0 (2026-12-04) | 212 KB | Alternative |
| File encryption (interoperable) | [age-encryption](https://www.npmjs.com/package/age-encryption) (typage, by Filippo Valsorda) | BSD-3-Clause | 0.3.1 (2026-08-28) | 91 KB | Passphrase mode (scrypt; `setScryptWorkFactor`), Streams API, **post-quantum hybrid identities**, WebAuthn/passkeys; "all recent browsers" ([README](https://github.com/FiloSottile/typage)) |
| File encryption (reference app) | [hat.sh](https://github.com/sh-dv/hat.sh) | MIT | repo pushed 2024-07-17 | 2.29K stars | XChaCha20-Poly1305 + Argon2id via libsodium; chunked streaming; offline use ([README](https://github.com/sh-dv/hat.sh)) |
| Encrypted ZIP | [@zip.js/zip.js](https://www.npmjs.com/package/@zip.js/zip.js) | BSD-3-Clause | 2.25.1 (2026-11-29) | ~9.3M weekly downloads | Password-protected entries with WinZip AES (AE-1/AE-2) per its type definitions ([index.d.ts](https://github.com/gildas-lormeau/zip.js/blob/master/index.d.ts)) |
| PDF encryption | [@cantoo/pdf-lib](https://www.npmjs.com/package/@cantoo/pdf-lib) | MIT | 2.11.1 (2026-09-15) | 25.7 MB unpacked | `PDFDocument.encrypt()` with "AES-256 revision 6 by default" ([README](https://github.com/cantoo-scribe/pdf-lib)). Upstream [pdf-lib](https://www.npmjs.com/package/pdf-lib) was last released 2021-11-06 |
| PDF (alternatives) | [@neslinesli93/qpdf-wasm](https://www.npmjs.com/package/@neslinesli93/qpdf-wasm); [mupdf](https://www.npmjs.com/package/mupdf) | ISC; **AGPL-3.0-or-later** | 0.3.1 (2026-11-03); 1.28.6 (2026-11-09) | — | mupdf's AGPL is a licensing risk for a closed site |
| Face detection | [@mediapipe/tasks-vision](https://www.npmjs.com/package/@mediapipe/tasks-vision) | Apache-2.0 | 1.3.0 (2026-12-03) | 32.9 MB unpacked (including WASM) | Actively maintained (Google) |
| Face detection (alternatives) | [@vladmandic/human](https://www.npmjs.com/package/@vladmandic/human); [face-api.js](https://www.npmjs.com/package/face-api.js); [@tensorflow-models/blazeface](https://www.npmjs.com/package/@tensorflow-models/blazeface) | MIT; MIT; Apache-2.0 | 3.3.6 (2025-08-26); 0.22.2 (2020-03-22); 0.1.0 (2023-08-08) | — | face-api.js and blazeface are stale |
| On-device vision/AI | [@huggingface/transformers](https://www.npmjs.com/package/@huggingface/transformers) | Apache-2.0 | 4.3.2 (2026-10-27) | 9.8 MB unpacked | For a "what this photo reveals" captioning or labelling layer |
| Steganography | [steganography](https://www.npmjs.com/package/steganography) | MIT | 0.2.0 (2020) | 38 weekly downloads | Effectively unmaintained; write your own LSB-in-PNG instead |

#### Have I Been Pwned Pwned Passwords (k-anonymity)
- "There is no authorisation required for the free Pwned Passwords API." The API "is freely accessible without the need for a subscription and API key" — [HIBP API v3](https://haveibeenpwned.com/API/v3).
- "There is no rate limit on the Pwned Passwords API." — [HIBP API v3](https://haveibeenpwned.com/API/v3)
- With the `Add-Padding: true` header, responses are padded to between 800 and 1,000 results. "Padded entries always have a password count of 0 and can be discarded." — [HIBP API v3](https://haveibeenpwned.com/API/v3)
- Licence: "there is no licencing or attribution requirements on the Pwned Passwords API, although it is welcomed". By contrast, the breach and paste APIs are CC BY 4.0 with "clear and visible attribution" — [HIBP API v3](https://haveibeenpwned.com/API/v3).
- CORS: "CORS is only supported for non-authenticated APIs." APIs needing a key "should not be hit directly from the client side as it exposes the secret", so proxy them instead. A live request to `api.pwnedpasswords.com/range/21BD1` with Add-Padding returned `access-control-allow-origin: *`, `cache-control: no-store` and about 2,070 lines — [HIBP API v3](https://haveibeenpwned.com/API/v3); [range endpoint](https://api.pwnedpasswords.com/range/21BD1).
- Passwords are stored "as both a SHA-1 and an NTLM hash", and an NTLM search mode exists. A user-agent header is recommended but not required for unauthenticated endpoints — [HIBP API v3](https://haveibeenpwned.com/API/v3).

#### Password guidance and crack-time inputs
- **NIST SP 800-63B-4:**
  - Single-factor passwords must be "a minimum of 15 characters". Passwords used only within MFA must be at least 8. Verifiers "SHOULD permit a maximum password length of at least 64 characters".
  - "SHALL NOT impose other composition rules", and "SHALL NOT require subscribers to change passwords periodically".
  - Passwords on "a blocklist of commonly used, expected, or compromised values" must be rejected — [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html).
- **OWASP Password Storage Cheat Sheet:**
  - Argon2id minimum m=19 MiB, t=2, p=1. Equivalent options: 46 MiB/t=1, 12 MiB/t=3, 9 MiB/t=4, 7 MiB/t=5.
  - scrypt N=2^17, r=8, p=1.
  - bcrypt work factor ≥10, with its 72-byte input limit.
  - "If FIPS-140 compliance is required, use PBKDF2 with a work factor of 600,000 or more" and HMAC-SHA-256 — [OWASP Cheat Sheet](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Password_Storage_Cheat_Sheet.md).
- **Hive Systems 2026 methodology** — [Hive Systems](https://www.hivesystems.com/blog/are-your-passwords-in-the-green):
  - bcrypt at work factor 10 ("1024 iterations").
  - Two rented 8×RTX 5090 fleets, 138,675 hashes/second in aggregate.
  - 8-character random passwords mixing numbers, upper, lower and symbols: 132 years in 2026, down from 164 (2025) and 225 (2024).
  - A predictable or breached password ("o#mA24ft" in their example) falls in about 3 seconds on one RTX 5090 when the attacker tries predictable guesses first.
- GRC's Haystack notes that online attacks are limited to "a few hundred guesses per second". Offline cracking of stolen hashes is far faster — [GRC Haystack, via search summary](https://www.grc.com/haystack.htm).

#### Randomness, wordlists and AES-GCM
- **`crypto.getRandomValues`** is a cryptographically suitable PRNG. It throws `QuotaExceededError` above 65,536 bytes per call — [MDN getRandomValues](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues).
- OWASP lists `Math.random()` as insecure for Node.js, and recommends `crypto.randomBytes`/`crypto.randomInt` — [OWASP Cryptographic Storage Cheat Sheet](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Cryptographic_Storage_Cheat_Sheet.md).
- **AES-GCM IV:** it "must be unique for every encryption operation carried out with a given key… never reuse an IV with the same key". It should be 96 bits, typically random. It "does not have to be secret" and can be sent alongside the ciphertext. `tagLength` defaults to 128 — [MDN AesGcmParams](https://developer.mozilla.org/en-US/docs/Web/API/AesGcmParams).
- **EFF wordlists:**
  - The original Diceware list has 7,776 words (6⁵), and "Each additional word will strengthen the passphrase by about 12.9 bits". EFF also publishes short 1,296-word lists — [EFF Deeplinks](https://www.eff.org/deeplinks/2016/07/new-wordlists-random-passphrases).
  - Six words from the EFF list give about 77.5 bits (ghacks implementation) — [ghacks](https://www.ghacks.net/tools/passphrase-generator/).
  - Original EFF material is CC BY 4.0 — [EFF copyright policy](https://www.eff.org/copyright).

#### Photo metadata on iPhone and the web
- **iOS strips metadata when photos are uploaded through the browser:**
  - WebKit bug 207088: "Uploading photos from iOS photo library strips EXIF data".
  - Bug 257534: since iOS 16.4, GPS is removed "regardless of whether the camera format is set to Most Compatible or High Efficiency".
  - Bug 263192: camera captures are stripped too. Chrome on iOS reportedly behaves the same way.
  - Desktop uploads keep GPS — [WebKit 207088](https://bugs.webkit.org/show_bug.cgi?id=207088); [WebKit 257534](https://bugs.webkit.org/show_bug.cgi?id=257534); [WebKit 263192](https://bugs.webkit.org/show_bug.cgi?id=263192); [Apple Developer Forums](https://developer.apple.com/forums/thread/733292).
- Re-encoding through an HTML canvas "keeps the pixels but discards every metadata segment" (W3Schools' remover approach) — [W3Schools EXIF remover](https://www.w3schools.com/tools/tool_exif_remover.php).
- EXIF "is useful context, not proof" of capture time or location, and can be edited (noted by EXIF viewer vendors) — [Sightengine](https://sightengine.com/exif-metadata-viewer).

#### Web platform roadmap
- The WICG "Modern Algorithms in the Web Cryptography API" draft defines ML-KEM, hybrid KEMs, ML-DSA, SLH-DSA, ChaCha20-Poly1305, SHA-3 and **Argon2** for WebCrypto. It "is not a W3C Standard nor is it on the W3C Standards Track" — [WICG draft](https://wicg.github.io/webcrypto-modern-algos/).

### Inferences
**Photo Privacy Scanner (pick #1)**
- Parse with ExifReader. It supports HEIC natively, is MPL-2.0 (file-level copyleft that is fine for a website) and is actively released. Keep exifr as a fast fallback.
- Decode HEIC for preview with heic-to's CSP build, loaded only for HEIC files. LGPL obligations: serve the library as a separate, replaceable file and note it on a licences page.
- Remove metadata in three ways:
  - (a) Lossless stripping for JPEG and PNG: drop APP1 (EXIF/XMP), APP13 (IPTC) and COM segments, and PNG `eXIf`/`tEXt`/`iTXt`/`zTXt` chunks. Keep the ICC profile and correct the orientation.
  - (b) ExifTool-WASM for HEIC and other formats, lazy-loaded.
  - (c) A canvas re-encode as a universal fallback. It loses quality, HDR and Live Photo data.
- **Do not plot GPS with third-party map tiles.** Tile requests reveal the area being viewed to the tile server, which breaks "never leaves your device". Show coordinates, a locally drawn map or outline, and an "Open in Apple Maps" button that the user chooses to tap.
- **Handle the iOS upload-stripping behaviour honestly.** When an iPhone user picks a photo from their library in Safari and no GPS appears, say: "Your iPhone removed the location when you shared this photo with a website. Other sharing routes may not." Offer "pick from Files" to inspect originals. This also gives the "what your photo reveals" framing something truthful to show (device model, capture time, lens, edits).
- An optional "AI sees" layer can use transformers.js or MediaPipe models served first-party (not from a CDN, so the CSP stays tight). It should download on explicit opt-in, with the model size shown, because mobile Safari memory and data are limited.

**Calculator-disguise demo (pick #2)**
- Pure HTML, CSS and JS with no storage: "type your code then = to open a demo vault". Show the decoy-vault and break-in-photo concepts with sample images only. Never request camera access.
- Label it clearly as a demo, and add one campaign-tagged App Store CTA.

**iPhone Privacy Checkup (pick #3)**
- A static, versioned questionnaire for iOS 26 settings, scored locally. A shareable result card can be generated on a canvas.
- Store nothing, or only in localStorage with a "clear" button.
- Cite EFF SSD and Apple, and refresh at each iOS release.

**Password Lab (picks 4, 5 and 9)**
- Generators:
  - Use `crypto.getRandomValues` with **rejection sampling**: discard random values at or above the largest multiple of the alphabet or wordlist size. This avoids modulo bias.
  - Never use `Math.random`.
  - Report generated-password entropy as length × log₂(alphabet size). That figure is valid only because the output is uniformly random.
- Strength checker:
  - Use zxcvbn-ts guess counts for human-chosen passwords, and present several attacker models:
    - an online, throttled attacker (hundreds of guesses per second; GRC);
    - an offline fast hash;
    - offline bcrypt cost 10 at Hive's 138,675 H/s on 16 GPUs.
  - State that predictable or breached passwords fall almost instantly whatever their length (Hive's 3-second example).
- Breach check:
  - Compute SHA-1 with `crypto.subtle.digest`, send only the 5-hex-character prefix with `Add-Padding: true`, and compare suffixes locally.
  - Do **not** offer an email breach check: it needs a paid key and a server proxy, and the email would leave the device. Link to HIBP instead.
- Align the advice with NIST 800-63B-4: length 15 or more, no composition rules, blocklist checking.

**Encryption tools (pick #7 and the text tool if built)**
- Prefer the **age format via typage** over a homemade format. It interoperates with the `age` CLI, supports passphrases (scrypt), streaming for large files and optional post-quantum hybrid keys.
- If you use raw WebCrypto anyway:
  - Use a random 16-byte salt and a fresh random 96-bit IV per message.
  - Derive the key with PBKDF2-HMAC-SHA-256 at ≥600,000 iterations, or Argon2id (hash-wasm) at ≥19 MiB/t=2. Stronger settings are fine client-side.
  - Store a versioned header (algorithm, KDF parameters, salt, IV), and authenticate the header as AAD.
  - Never reuse a (key, IV) pair.
- Single-shot AES-GCM over a whole file needs the whole file in memory. Chunk large files with a streaming construction (as age and hat.sh do) to avoid crashing iOS Safari.

**Face blur (pick #6)**
- Detect faces on-device with MediaPipe. Let the user review the boxes, as redact.dev does.
- Burn in a solid fill or strong blur at full resolution, then re-encode so the output has no EXIF.

**HEIC converter (pick #8)**
- Use heic-to or libheif-js in a Web Worker.
- Default "Remove location" to ON, while keeping a "keep metadata" option for photographers. "heic to jpg without losing metadata" is a real query.

**Privacy claims that can be made truthfully**, once the safeguards below are implemented:
- "Your photos and passwords are processed in your browser and are not uploaded."
- "The breach check sends only the first 5 characters of a one-way hash of your password, padded so the response size reveals nothing."
- "Works offline after first load."
- "Open source — check it yourself in your browser's network tab."

The safeguards these claims depend on:
- A strict Content-Security-Policy whose `connect-src` allows only `'self'` and `api.pwnedpasswords.com` (on the breach-check page), so the page cannot send data elsewhere.
- Subresource Integrity on scripts.
- All models and WASM self-hosted.
- No third-party analytics or session-replay on tool pages; at most cookieless page-view counts that never read inputs.
- A service worker for offline use.

**Claims to avoid:**
- "100% secure", "military-grade" and "unhackable".
- Implying that the tool protects against a compromised device or malicious browser extensions.
- Implying that removing metadata removes what is visible in the pixels (faces, landmarks, screens).

### Gaps
- **Not verified this session:**
  - Whether macOS Archive Utility, Windows File Explorer and the iOS Files app can open AES-256 (WinZip-AES) ZIPs, as opposed to weak ZipCrypto. This decides whether an "encrypted ZIP" tool frustrates users. Test before launch.
  - Safari and iOS 26 native HEIC decoding in `<img>` or canvas, which would let the site skip libheif on iPhones.
  - Which iOS share paths (AirDrop, Messages, Mail, "Options › Location" in the share sheet) keep or strip GPS.
- The AES-GCM random-IV invocation limit per key in NIST SP 800-38D (commonly cited as 2³²) was not re-fetched. MDN only points to §8.2 of SP 800-38D.
- A citable reference on modulo bias (Kudelski Security's guide) redirected and could not be fetched. The rejection-sampling recommendation above is standard practice, stated here without a fetched source.
- Not verified: whether pixelated or blurred **text** can be reversed (for example by depixelisation tools). For text redaction, recommend solid boxes until this is confirmed.
- @uswriting/exiftool's WASM runtime size, ExifTool's underlying licence terms (Perl Artistic/GPL) when bundled, and HEIC write support were not verified.
- Gzipped bundle sizes per library were not measured, except the README figures for hash-wasm and noble-post-quantum. npm "unpacked" sizes overstate what browsers download.
- Whether @noble/post-quantum has had an independent audit: its README says "auditable", but no audit statement was found in the lines checked.

---

## Tools unique to this app's story that no competitor offers

### Takeaway
Three assets fit the brand and appear to have no direct web competitor in the evidence gathered:
1. A **playable calculator-disguise vault demo**. The "calculator vault" SERP showed only App Store listings, with no web demos.
2. An **on-device "What your photo reveals" scanner**. Ente's precedent sends photos to Google Vision; this one would not.
3. A **"Quantum-proof?" data page and visualiser**: an annual crack-time table extended to AES-256, Grover's algorithm and ML-KEM, with a live in-browser ML-KEM or age post-quantum demo.

(1) drives installs, (2) drives links and installs, and (3) builds links and AI citations for the "Quantum" name rather than traffic.

### Cited Findings
- No web-based calculator-vault demo appeared in the proxy SERP. All results were App Store listings for calculator-disguised vaults, several of which advertise intruder selfies and Face ID — [App Store: Hide Photos: Calculator Vault](https://apps.apple.com/us/app/-/id6772916093); [App Store: Calculator Lock - Hide Photos](https://apps.apple.com/app/id6532595758); [App Store: Photo Vault Secret Calculator](https://apps.apple.com/app/id1286725794).
- Calculator and hide intent: "hidden calculator app" 3,600; "calculator vault" 1,600; "secret calculator app" 1,000 US vol (GAds) — [seodata](https://www.seodata.dev/keyword/calculator-vault); [seodata](https://www.seodata.dev/keyword/secret-calculator-app).
- Ente's tool states: "In this experiment, we use the Google Vision API to see how much can be inferred about you from a single photo". The page is branded only "From Ente" — [theyseeyourphotos.com](https://theyseeyourphotos.com/). It earned 2.17K referring domains — [Semrush](https://www.semrush.com/website/theyseeyourphotos.com/overview/).
- Ente's own FAQ says its ML runs "entirely within the Ente app" — [Ente FAQ](https://ente.com/help/photos/faq/security-and-privacy).
- **NIST on quantum and AES:** "it is quite likely that Grover's algorithm will provide little or no advantage in attacking AES", and "both AES 192 and AES 256 will still be safe for a very long time" — [NIST PQC FAQ](https://csrc.nist.gov/projects/post-quantum-cryptography/faqs).
- Libraries already exist for in-browser post-quantum demos: @noble/post-quantum (FIPS-203 ML-KEM, about 7 KB gzipped) — [README](https://github.com/paulmillr/noble-post-quantum); typage, which can "Encrypt and decrypt a file with post-quantum hybrid keys" — [README](https://github.com/FiloSottile/typage).
- Post-quantum demand is real but mostly B2B: "post quantum cryptography" has 5,400 US vol (GAds) at a $14.92 CPC — [seodata](https://www.seodata.dev/keyword/post-quantum-encryption). AES crack-time phrasing appears in autocomplete ("how many years to crack aes 256") — [Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=how%20long%20to%20crack%20aes).
- Proton already answers "Could quantum computers crack my passwords?" in its generator FAQ, linking to a post-quantum article — [Proton](https://proton.me/pass/password-generator).
- The break-in-photo concept has search phrasing ("who tried to unlock my phone app", "intruder selfie alert iphone") — [Autocomplete](https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=who%20tried%20to%20unlock%20my%20phone).

### Inferences
**Calculator-disguise demo** ("Try the vault in your browser")
- A working calculator. Enter a demo code and it opens a sample vault containing a decoy vault, a fake break-in photo record and an "encrypted per-file" visual.
- Ends with a campaign-tagged App Store CTA.
- Pair it with honest explainers: "Can someone tell a calculator is a vault?" and "What happens if I forget my code?" (only state what the app really does).
- It earns links from app round-ups and parenting/tech explainers, and should convert at the highest rate of any tool.

**On-device "What your photo reveals"**
- Combines EXIF (GPS, time, device, lens) with optional on-device labels.
- Headline: "Your photo never leaves your phone or computer — unlike other 'see what AI sees' demos". This is a factual contrast with Ente's Google Vision approach.
- Pitch to privacy journalists with a short methodology note.

**"Quantum-proof?" visualiser and annual table**
- Column A: password guess times under stated hardware (cite Hive's measured bcrypt rate or run your own benchmark).
- Column B: AES-128/256 brute-force time with Grover's square-root speed-up shown, quoting NIST's "little or no advantage" caveat so the page does not overclaim.
- Plus a "harvest now, decrypt later" explainer, and a live button: "Generate an ML-KEM-768 keypair in your browser".
- Publish it yearly with a citation block, like Hive. Its purpose is links, AI citations and making the "Quantum" brand credible, not installs.
- Explain the app's own use of ML-KEM (sealing break-in records) accurately and narrowly. Do not imply photos themselves need post-quantum protection when AES-256 is already considered safe by NIST.

**Lower-priority unique ideas:** an "iPhone passcode guessability" calculator (4-digit vs 6-digit vs alphanumeric, ties to the vault code), and a "Who tried to unlock my phone?" explainer covering iOS's built-in options vs the app's break-in photos.

### Gaps
- No live Google SERP check confirmed that no competitor (for example Keepsafe or Private Photo Vault) has a web demo. Semrush had no public overview for getkeepsafe.com or privatephotovault.com (404), so their web footprint is unknown.
- No volume data for "how long to crack aes 256", "intruder selfie" or "who tried to unlock my phone" (seodata 404).
- No evidence was gathered on press appetite for post-quantum consumer stories in late 2026. The linkability of the quantum visualiser is an inference.
