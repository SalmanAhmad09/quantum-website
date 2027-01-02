# Verified facts ledger

Facts we have checked word for word against a primary source, with the source and the date we checked it.
Writers (human or automated) may state these without re-checking. Anything not here must be checked against a
primary source before it goes on the site (see CONTENT-STYLE.md §5). When Apple changes something, update the
entry and every page that relies on it (search the repo for the phrase).

App facts live in BRIEF.md §2 ("Verified app details"); this file covers Apple, iOS and the web.

## Apple Photos on iPhone (iOS 27)

Source: Apple iPhone User Guide, iOS 27 editions (URLs ending `/27/ios/27`), checked 2026-12-05.

- **Hide:** open the photo, tap the More button, then Hide. For several photos, tap Select, tap the items, then More › Hide. Hidden items go to the "Hidden collection" and aren't shown anywhere else.
- **See or unhide:** Collections › Hidden (below Utilities) › View Album, unlock, open the item › More › Unhide.
- **Locked by default:** the Hidden and Recently Deleted collections are both locked. The setting is Settings › Apps › Photos › Use Face ID (or Use Touch ID / Use Passcode).
- **Hide the Hidden collection:** Settings › Apps › Photos › turn off Show Hidden Album.
  - Apple's Personal Safety guide words this as "Tap Albums under App Settings" › Show Hidden Album.
- **iCloud Photos:** with it on, hiding or deleting applies on every device. Recently Deleted keeps items for 30 days.
- **Lock or hide an app:**
  1. Touch and hold the icon until Quick Actions opens, then tap Require Face ID.
  2. Tap Require Face ID again to lock it. To hide it, tap Hide and Require Face ID, authenticate, then tap Hide App.
- **Hidden apps:**
  - They go to the Hidden folder at the bottom of App Library and don't appear in search. Settings › Apps › Hidden Apps lists them.
  - A locked app's content stays out of search, notifications, Siri suggestions, CarPlay and call history.
  - The lock doesn't sync through iCloud. Preinstalled apps can't be hidden. Children under 13 in Family Sharing can't lock or hide apps.

### Locking and hiding apps: details and limits (iOS 27)

Sources, checked 2026-12-14:
- iPhone User Guide, "Lock or hide an app on iPhone" (iOS 27; links use `/27/ios/27`), https://support.apple.com/guide/iphone/lock-or-hide-an-app-iph00f208d05/ios (read as a summary through the fetcher, not word for word);
- Apple Personal Safety User Guide, "Lock or hide apps on your iPhone" (October 2025), https://support.apple.com/guide/personal-safety/ipsd0be4c185/web;
- iPhone User Guide, "Remove or delete apps from iPhone" (iOS 27), https://support.apple.com/guide/iphone/remove-or-delete-apps-iph248b543ca/27/ios/27;
- Apple Support, "Hide and unhide apps in your App Store purchase list" (published September 17, 2026), https://support.apple.com/en-us/108091;
- iPhone User Guide, "Set up Screen Time for yourself on iPhone" (iOS 27), https://support.apple.com/guide/iphone/set-up-screen-time-for-yourself-iphbfa595995/ios;
- Apple Newsroom, "Apple extends its privacy leadership with new updates across its platforms" (June 10, 2024).

- **Open a locked app:** tap it and authenticate; it relocks after you quit it. Locked-app content stays out of CarPlay, notification previews, search, Siri suggestions and call history.
- **Remove the lock:** touch and hold › Don't Require Face ID (or Touch ID / Passcode) › authenticate.
- **Find a hidden app:** App Library › Hidden folder at the bottom › authenticate › tap the app › authenticate again. Settings › Apps › Hidden Apps lists them (behind authentication, per the Personal Safety guide).
- **Unhide:** open the Hidden folder, authenticate, touch and hold the app › Don't Require Face ID (or Touch ID / Passcode) › authenticate. It returns near the top of App Library.
- **Can't be hidden:** preinstalled apps (only App Store apps can be hidden); an app set as the default web browser; in the EU, an app set as the default app marketplace.
- **Can't be locked (Personal Safety guide, October 2025):** Calculator, Camera, Clock, Contacts, Find My, Maps, Shortcuts, Settings. Not re-checked against an iOS 27 page.
- **Family Sharing:** under 13 can't lock or hide apps; 13–17 can, but a parent or guardian can still see downloads and usage time and restrict with Screen Time. Ages vary by country or region.
- **Where a hidden app's name can still appear (Personal Safety guide, October 2025):** Settings › Apps › Hidden Apps; Screen Time; Settings › Battery › Battery Health & Charging; App Store purchase history. Not re-checked against iOS 27 menu names; don't put the Screen Time or Battery paths in a `<Path>`.
- **Remove from Home Screen (iOS 27):** touch and hold › Remove App › Remove from Home Screen; "it moves to App Library—it isn't deleted."
- **Hide an App Store purchase (108091):** App Store › photo, initials or My Account › Apps & Purchase History › Your Apps › swipe left › Hide. Unhide: photo or initials › your name › Hidden Purchases › Unhide. It still appears in the full purchase history in Settings, and isn't deleted from any device.
- **Newsroom (2024):** "Users can lock an app to protect its contents from view, or hide an app to help prevent others from seeing it." Authentication is Face ID, Touch ID or a passcode.
- **No per-app passcode:** no Apple page describes a passcode for one app separate from the device passcode.
- **Screen Time in iOS 27:** the user guide is organized around Screen Time Schedule and Time Allowances ("use Time Allowances to balance time across entertainment, games, and social media apps"). The old App Limits + Screen Time passcode "lock one app" workaround was not found in Apple's iOS 27 pages; don't give steps for it.
- **Not verified:** whether the Hidden folder appears when no app is hidden; whether hidden apps deliver notifications or calls at all (only third-party iOS 18 reports); hiding Home Screen pages on iOS 27 (the guide mentions the feature but the steps weren't read).

### Finding hidden photos, and when they seem to vanish

Sources, checked 2026-12-09:
- Apple iPhone User Guide, "Delete or hide photos and videos on iPhone" (iOS 27), https://support.apple.com/guide/iphone/delete-or-hide-photos-and-videos-iphb4defbde9/27/ios/27;
- Apple Support, "Hide photos on your iPhone, iPad, Mac, or Apple Vision Pro with the Hidden album" (published March 16, 2026), https://support.apple.com/en-us/104987;
- Apple Support, "About the Recovered album in Photos" (published September 15, 2025), https://support.apple.com/en-us/120347;
- Apple iCloud User Guide, "Set up iCloud Photos on all your devices", https://support.apple.com/guide/icloud/mm7e90c1ba48.

- **Only one place:** "Hidden photos are moved to the Hidden collection. You can't view them anywhere else." Not in the Library, other albums or the Photos widget (104987). On iPad, "you may need to open the sidebar first."
- **Unlock:** the iOS 27 guide says the Hidden and Recently Deleted collections are locked by default and unlock with "Face ID, Touch ID, or your passcode". (104987 names only Face ID or Touch ID for iPhone and iPad; the user guide is the one that names the passcode.)
- **Show Hidden Album off:** hidden photos and videos aren't visible in Photos (104987).
- **Recover a deleted item:** Collections › Recently Deleted (below Utilities) › View Album › unlock › Select › choose items › More › Recover (or Delete). Kept 30 days. "If an item isn't in Recently Deleted, it may be in the Recovered collection" (iOS 27 guide).
- **Recovered collection:** iOS 18, iPadOS 18, macOS Sequoia 15.1, visionOS 2.4 and later; Collections › Utilities › Recovered; unlocks with Face ID, Touch ID or Optic ID. Appears only when the device finds photos or videos stored on it but not in the library. Per item: Restore to Library or Permanently Delete (skips Recently Deleted, can't be undone). Restored items sync with iCloud Photos (120347).
- **iCloud Photos:** "any photos you delete or hide are deleted or hidden on all your devices" (iOS 27 guide). Turn on: Settings › [your name] › iCloud › Photos › Sync this [device]; sign in to the same Apple Account on each device; with iCloud Photos off, "you won't be able to access your photos and videos on the device" (iCloud guide).
- **Not verified:** whether Photos search can find hidden items. No Apple page for iOS 27 says so either way; don't claim it.

### Hiding photos on iPad, and turning off iCloud Photos on one device

Sources, checked 2026-12-24 (user-guide pages read through the fetcher past the navigation; their links use `/27/ipados/27`, and the pages don't print a version):
- Apple iPad User Guide, "Delete or hide photos and videos on iPad" (iPadOS 27), https://support.apple.com/guide/ipad/delete-or-hide-photos-and-videos-ipad4c96c1b6/27/ipados/27;
- Apple iPad User Guide, "Lock or hide an app on iPad" (iPadOS 27), https://support.apple.com/guide/ipad/lock-or-hide-an-app-ipad4026f2de/27/ipados/27;
- Apple Support, "How to turn off iCloud Photos" (published September 14, 2026), https://support.apple.com/102179.

- **Hide on iPad:** "Tap [the Actions button], then tap Hide" (the iPad guide names it **Actions**, the iPhone guide **More**). Several: Select, choose, Actions › Hide. Hidden items "can't be viewed anywhere else".
- **View / unhide on iPad:** Collections › Hidden (below Utilities) › View Album › unlock the iPad; open the item › Actions › Unhide. The iPad guide doesn't mention a sidebar (104987 does: "you may need to open the sidebar first").
- **Lock and Show Hidden Album on iPad:** Hidden and Recently Deleted are locked by default and unlock with Face ID, Touch ID or the passcode; Settings › Apps › Photos › Use Face ID / Use Touch ID / Use Passcode, and Show Hidden Album. Same paths as iPhone. **Not verified:** whether these two switches sync between devices (the site tells readers to set them on the iPad itself).
- **iCloud Photos on iPad:** "any photos you delete or hide are deleted or hidden on all your devices"; Recently Deleted keeps items 30 days "before being permanently removed from all devices".
- **Lock an app on iPad:** touch and hold › Require Face ID (or Touch ID or Passcode); "The locked or hidden status of an app doesn't sync with iCloud", "it's only locked or hidden on that iPad"; built-in apps can't be hidden.
- **Turn off iCloud Photos on one device (102179):** download originals first; Settings › [your name] › iCloud › under Saved to iCloud, Photos › deselect "Sync this [Device]"; then **Download Photos & Videos** (a copy of the iCloud photos saved to the device) or **Remove from iPhone** (removes them without a copy; the iPad label wasn't seen, so the site says "the option that removes them"). Afterwards "uploads of new photos, edits, and deletions no longer sync between that device and other devices". The page doesn't say outright that removing from one device leaves iCloud and other devices untouched; turning iCloud Photos off everywhere deletes the iCloud copies 30 days later.

### Keeping certain photos off iCloud: iCloud Photos, iCloud Backup, turning off and deleting (checked 2026-12-29)

Sources, checked 2026-12-29 (read through the fetcher, as summaries with short quotes; the user-guide page past its navigation):
- iPhone User Guide, "Back up and sync your photos and videos with iCloud on iPhone" (links use `/27/ios/27`), https://support.apple.com/guide/iphone/use-icloud-photos-iph961b96c4d/27/ios/27;
- Apple Support, "How to turn off iCloud Photos" (published September 14, 2026), https://support.apple.com/102179;
- Apple Support, "Hide photos … with the Hidden album" (published March 16, 2026), https://support.apple.com/en-us/104987;
- Apple Support, "What does iCloud back up?" (published December 17, 2026), https://support.apple.com/en-us/108770;
- Apple Support, "Manage your iCloud storage on your Apple device" (published December 14, 2026), https://support.apple.com/108922;
- Apple Support, "Manage your photo and video storage" (published December 17, 2026), https://support.apple.com/en-us/105061.

- **No per-photo choice (iOS 27 guide):** "iCloud automatically uploads every photo and video you take to iCloud." No Apple page describes excluding a photo or album; 102179 covers only turning iCloud Photos off for a device or the account.
- **Turn on / originals (iOS 27 guide):** Settings › your name › iCloud › Photos › Sync this iPhone. "Optimize iPhone Storage is turned on by default"; it keeps full-resolution originals in iCloud "with storage-saving versions kept on your iPhone". Turn off: Photos › iPhone Storage › **Download and Keep Originals**. Sync Immediately › For Today prioritizes new items and turns off after one day; pauses in Low Power Mode or Low Data Mode (not a way to stop uploads).
- **Hidden photos (104987):** "If you use iCloud Photos, the photos that you hide on one device are hidden on your other devices too."
- **Turn off on all devices (102179):** download originals; if you own a Shared Photo Library, delete it; Settings › your name › iCloud › **Storage** (iOS 17 or earlier: Manage Account Storage) › iCloud Photos › **Turn Off and Delete Photos** (iOS 17 or earlier: Turn Off & Delete from iCloud). "Photos and videos stored in iCloud delete 30 days after you stop using the service"; **Undo Delete** on iOS before then.
- **iCloud Backup and photos (108770):** with iCloud Photos off, "iCloud Backup may include photos and videos"; with it on, they aren't part of the daily backup. Backup includes "App data for downloaded apps", including Apple apps that don't sync with iCloud; it doesn't include data already in iCloud or in iCloud Drive.
- **Leave an app out of iCloud Backup (108922):** Settings › your name › iCloud › Storage or Manage Account Storage › Backups › the device › turn off the app › **Turn Off**; this "removes all of its information from iCloud". Some apps are always backed up. "If you don't use iCloud Photos, your Photos Library is part of your iCloud Backup"; the page shows its size as **Photo Library** and says to "turn off Photos in Backup". **Not device-checked:** the switch's exact label on iOS 27.2, and whether a given third-party app (a vault) appears in the list.
- **Storage (105061):** 5 GB free; deleting on one device deletes everywhere you use iCloud Photos.
- **Not documented:** deleting at icloud.com after iCloud Photos is off on the iPhone leaving the iPhone's copies alone (implied by 102179's "deletions no longer sync", not stated); a Photos share-sheet "Save to Files" step for iOS 27 (not found on an Apple page; the site doesn't give it).

### Memories, featured photos, the Photos widget and Photo Shuffle

Sources, checked 2026-12-21 (user-guide pages read through the fetcher past the navigation, as summaries rather than word for word; their links use `/27/ios/27`, and the pages don't print a version):
- iPhone User Guide, "Hide people, memories, and holidays in Photos on iPhone", https://support.apple.com/guide/iphone/hide-people-memories-and-holidays-iph10a9dd2a1/ios;
- iPhone User Guide, "Share or delete memories in Photos on iPhone", https://support.apple.com/guide/iphone/share-or-delete-memories-iph2af67b000/ios;
- iPhone User Guide, "View your memories in Photos on iPhone", https://support.apple.com/guide/iphone/view-your-memories-iphd4f70e68f/ios;
- Apple Personal Safety User Guide, "Feature a person, a place, or a memory less often in Photos" (September 2026), https://support.apple.com/guide/personal-safety/ipsa4c9edc62/web;
- iPhone User Guide, "Add, edit, and remove widgets on iPhone", https://support.apple.com/guide/iphone/add-edit-and-remove-widgets-iphb8f1bf206/ios;
- Apple Support, "Change your iPhone wallpaper" (published February 2, 2026; mentions iOS 26, not iOS 27), https://support.apple.com/en-us/102638;
- iPhone User Guide, "Change notification settings on iPhone", https://support.apple.com/guide/iphone/change-notification-settings-iph7c3d96bab/ios;
- iPhone User Guide, "Use iCloud Shared Photo Library on iPhone", https://support.apple.com/guide/iphone/use-icloud-shared-photo-library-iph1a6c849ab/ios.

- **Turn off (iOS 27):** Photos › Collections › your account (top-right corner) › Show Featured Content off "to stop automatic featured photos and memories"; Show Holiday Events off stops holiday memories and featured content. Older pages and third-party guides give Settings › Photos; the iOS 27 user guide starts from Collections.
- **Resets:** Photos › Collections › your account › Reset Suggested Memories, or Reset People & Pets Suggestions. The Personal Safety guide (September 2026) gives Settings › Apps › Photos › Featured Content for the same two buttons. Not device-checked which path iOS 27.2 shows; both may exist.
- **One person:** open a photo of them › More › Don't Feature a Person (iOS 27 user guide; the Personal Safety guide says "Don't Feature This Person") › if several people, tap the person › Next › Feature This Person Less or Never Feature This Person › Confirm. Personal Safety guide: this applies to "memories, featured photos, and the Photos widget".
- **A day or place:** Collections › swipe left under Memories or tap Memories › touch and hold a memory › Feature Less › Feature This Day Less, Feature This Place Less or Feature a Person Less (depends on the memory).
- **Delete a memory:** Collections › Memories › touch and hold › Delete Memory. The page doesn't say whether photos in it are affected; don't claim either way.
- **Not documented on iOS 27:** a per-photo "Remove from Featured Photos" option (third-party iOS 14-era guides only); whether Show Featured Content syncs between devices (iDownloadBlog 2024 says set it on each device); a memories-only notification switch.
- **Widgets:** touch and hold a widget › Edit Widget (Edit Stack for a Smart Stack) › Done; most widgets can be adjusted. In a Smart Stack, the Remove button in a widget's upper-left corner while editing. The iOS 27 page doesn't name a single-widget remove button and doesn't describe the Photos widget's options. Today View works while locked only if Settings › Face ID & Passcode › Today View and Search is on.
- **Photo Shuffle (102638):** Settings › Wallpaper › Add New Wallpaper › Photo Shuffle (top row) › categories (examples: People, Nature, Cities) or an album › frequency On Tap, On Lock, Hourly or Daily › Use Album or Use Featured Photos. Manually: Select Photos Manually › choose › checkmark button › ellipsis button for frequency › Add. Delete a wallpaper: touch and hold the Lock Screen › swipe up on it › trash button.
- **Notifications:** Settings › Notifications › tap the app below Notification Style › Allow Notifications off.
- **Shared Library:** "Content in a shared library is also added to everyone's memories, featured photos, and the Photos widget."

## Locked notes (Notes app, iOS 27)

Sources, checked 2026-12-06:
- Apple iPhone User Guide, "Lock your notes on iPhone", https://support.apple.com/guide/iphone/lock-notes-iphf177bb154/27/ios/27
- Apple iPhone User Guide, "Add photos, video, and more to notes on iPhone", https://support.apple.com/guide/iphone/iph23f4d9aa9/27/ios/27
- Apple Platform Security, "Secure features in the Notes app" (published 2024-12-19), https://support.apple.com/guide/security/secure-features-in-the-notes-app-sec1782bcab1/web

- **Two ways to lock:** the device passcode (iOS 16 or later) or a custom password (iOS 9.3 or later). Set it in Settings › Apps › Notes › Password › Use Custom Password (choose the account first if there are several). Face ID or Touch ID can be turned on too; Apple says "Don't rely on Face ID or Touch ID as the only means of unlocking your notes."
- **Lock a note:** open it, tap the Note Actions button, tap Lock. Remove: Note Actions › Remove. Open: tap the note, tap the Lock button or View Note, then authenticate.
- **Stays unlocked:** opening one locked note opens all locked notes in that account "for several minutes". Tap Lock Now at the top of the notes list to re-lock.
- **Title:** "When a note is locked, the title remains visible in the notes list."
- **Can't be locked:** notes with video, audio, PDF or file attachments, notes with tags, Quick Notes, notes that sync with other accounts, notes shared in iCloud. Photos aren't excluded.
- **Forgotten custom password:** if you also can't use Face ID or Touch ID, "Apple can't help you regain access to those notes." Reset Password applies only to notes locked from then on.
- **Accounts:** a custom password works on all devices signed in to that account; each iCloud or On My iPhone account can have its own.
- **Adding photos:** in a note, tap the Attachments button, then choose an option (Apple's iOS 27 page doesn't name the library option). Photos and videos taken in Notes go to Photos too when Settings › Apps › Notes › Save to Photos is on.
- **Encryption (Platform Security):** a 16-byte key is derived from the user's passphrase with PBKDF2 and SHA-256; the note and its attachments are encrypted with AES-GCM. Supported attachments include images, sketches, tables, maps and websites. Encrypted records sync through CloudKit.

Added 2026-12-22 (for guides/lock-notes-on-iphone), sources:
- Apple Support, "How to lock or unlock notes on your iPhone or iPad" (published 2025-12-11), https://support.apple.com/en-us/102537
- Apple Support, "If you're missing notes on your iPhone, iPad, or iPod touch" (published 2026-05-12), https://support.apple.com/en-us/102476
- Apple iPhone User Guide, "Change Notes settings on iPhone" (iOS 27), https://support.apple.com/guide/iphone/change-notes-settings-iph92579feda/27/ios/27
- The iOS 27 "Lock your notes" page and Platform Security page above, rechecked 2026-12-22.

- **Can't be locked (iOS 27 user guide, rechecked):** also notes that "use features from a newer version of Notes". 102537 adds Keynote, Pages or Numbers documents, IMAP accounts (Yahoo, Gmail, Hotmail), Managed Apple Accounts, and shared notes (stop sharing first).
- **Device passcode lock (102537):** needs iCloud Keychain. Each device uses its own passcode (Mac: login password). Switch: Settings › Apps › Notes › Password › Use Device Passcode, authenticate with the previous Notes password.
- **Open and re-lock (102537):** tap the note › View Note › authenticate. Notes stay unlocked for several minutes and lock again when you close Notes or the device sleeps. Remove (Note Actions/More › Remove) applies on all devices with the same Apple Account. 102537 calls the button "More"; the iOS 27 guide calls it "Note Actions".
- **Change (102537):** Settings › Apps › Notes › Password › account › Change Password (old password, then new password and hint).
- **Reset (102537):** Settings › Apps › Notes › Password › account › Reset Password › Apple Account password › confirm › new password or Use Device Passcode. Doesn't unlock old notes. Entering an old password on a note can prompt to update that note to the current password.
- **Hint (Platform Security):** shown after three incorrect attempts. Older notes stay viewable if the old passphrase is remembered.
- **Missing notes (102476):** Recently Deleted (shown only if there are recently deleted notes; restore with Edit › select › Move); Notes search with All Accounts selected checks only the titles of locked notes; Settings › Apps › Notes › Notes Accounts › account › Notes on; browse each folder. The page doesn't say how long Recently Deleted keeps notes.
- **Notes settings (iOS 27 guide):** Password ("Lock important notes"), "On My iPhone" Account, Auto Convert to Tag ("#text" to a tag when typing a space), Save to Photos, Access Notes from Lock Screen (Always Create New Note or Resume Last Note, or off), Search.
- **Not documented on iOS 27:** a lock for a folder or for all notes at once. 9to5Mac reports Siri gaining lock/unlock actions in iOS 27.3 (not yet `IOS.current`; not used).

## Digital ID in Apple Wallet (US passport)

Sources, checked 2026-12-17:
- Apple Support, "Use your Digital ID in Apple Wallet" (published 2026-10-26), https://support.apple.com/en-us/123719
- Apple Support, "Remove your ID cards from Apple Wallet" (published 2025-11-12), https://support.apple.com/en-us/118265
- Apple Newsroom, "Apple introduces Digital ID…" (2025-11-12), https://www.apple.com/newsroom/2025/11/apple-introduces-digital-id-a-new-way-to-create-and-present-an-id-in-apple-wallet/
- TSA, "Digital ID" (undated), https://www.tsa.gov/digital-id

- **Requirements (123719):** iPhone 11 or later or Apple Watch Series 6 or later, iOS / watchOS 26.1 or later; Face ID or Touch ID on; Bluetooth on; two-factor authentication; stable Wi-Fi or cellular; an authentic, unexpired US passport; "Your device region set to United States."; passport holder 13 or older. One iPhone and one Apple Watch per Apple Account at a time.
- **Create (123719):** Wallet › Add Card button › Driver's License or ID Cards › Digital ID › iPhone only or iPhone and Apple Watch › scan the photo page › place the iPhone on the passport chip › selfie › Face ID or Touch ID › onscreen steps. Voice Control, Switch Control or AssistiveTouch users can use the passcode instead.
- **Present (123719):** double-click the side button › Digital ID › optional Present menu (Requested ID Information, Age & ID Photo, With Review) › hold the top of the iPhone near the reader › double-click to consent if asked.
- **Where (123719, newsroom):** select TSA checkpoints for domestic travel (launched in beta at more than 250 US airports, November 2025); some businesses; apps with a "Verify with Apple Wallet" button; Safari websites that offer Verify Identity; on iPad or Mac with a nearby iPhone on the same Apple Account. Not a passport; "can't be used for international travel and border crossing".
- **TSA:** "all passengers must still carry an acceptable compliant physical ID". TSA's page names Apple Wallet among Digital ID platforms but describes the passport-based option only for Google Wallet's ID pass.
- **Privacy (123719, newsroom):** data encrypted; passport data stored on the device; "Apple can't see when and where you use your Digital ID"; only the information a transaction needs is presented, approved with Face ID or Touch ID.
- **Remove (118265):** Wallet › the ID › Info button › scroll down › Remove Driver's License or Remove This ID › confirm (the page doesn't say which label a Digital ID shows). Apple Watch: Watch app › My Watch › Wallet & Apple Pay › the ID. Unpairing removes IDs from the watch. Erasing a lost device (Find My or iCloud.com) removes every card and ID.
- **New iPhone (123719):** Setup Assistant › Wallet › select the ID › Continue; on an older iOS version you may need to remove it first.
- **Not documented:** any non-US passport in Apple Wallet; iOS 27 changes (123719 doesn't mention iOS 27; MacRumors, 2026-08-26, reported menu changes and beta deactivations fixed by removing and re-adding).

## Location in photos

Source: Apple Personal Safety User Guide, "Manage location metadata in Photos" (published September 2026),
https://support.apple.com/guide/personal-safety/manage-location-metadata-in-photos-ips0d7a5df82/web, checked 2026-12-05.

- **How photos get a location:** when Location Services is on for Camera, each photo and video has its coordinates embedded. People you share it with "may be able to access the location metadata and learn where it was taken."
- **See it on iPhone:** open the photo, then swipe up or tap the Info button. Collections › Map (below Pinned) shows only photos that have location data.
- **Remove it from one photo:** open the photo, tap the More button, tap Adjust Info › Adjust Location › No Location.
- **Remove it on Mac:** Image › Location › Hide Location (or Revert to Original Location).
- **Stop tagging new photos:** Settings › Privacy & Security › Location Services › Camera › Never.
- **Share without location:** in the share sheet tap Options and turn off Location. "Location Not Included" shows above the Options button.

Rechecked 2026-12-26 for guides/remove-location-from-photos-on-iphone (the Personal Safety page above still says September 2026), plus:
- iPhone User Guide, "See photo and video information on iPhone", https://support.apple.com/guide/iphone/see-photo-and-video-information-iph0edb9c18f/ios (iOS 27 guide; the article text names no version);
- iPhone User Guide, "Share photos and videos on iPhone", https://support.apple.com/guide/iphone/share-photos-and-videos-iphf28f17237/ios;
- iPhone User Guide, "Control the location information you share on iPhone", https://support.apple.com/guide/iphone/control-the-location-information-you-share-iph3dd5f9be/ios.

- **Info panel (User Guide):** swipe up or tap Info; shows people and pets, caption, Visual Look Up, the capturing device, date and time, camera metadata (lens, shutter speed, file size), where it was taken, who shared it, albums.
- **Adjust (User Guide):** More › Adjust Info › Adjust Date & Time or Adjust Location. Batch: tap Select, tap the thumbnails, then the same steps. **Revert** in the same step restores the original date, time or location. The User Guide doesn't name No Location; the Personal Safety guide does (single photo). Intego (2026-11-04) describes No Location on a multi-selection; not on an Apple page.
- **Personal Safety:** the camera-side Location Services setting is the only way location metadata gets collected ("only when Camera has access"); share steps start in Photos or the camera roll. No multi-photo steps for iPhone or iPad.
- **Sharing (User Guide):** "Sharing a photo or video includes sharing its associated metadata, such as date and time, location, device, and captions." Options lists Keywords, the file format (Automatic, Current, Most Compatible) and All Photos Data ("the original file with edit history and metadata", AirDrop only). The fetched text did **not** list a Location switch under Options; the Personal Safety guide (September 2026) does. Neither says whether the switch stays off for the next share.
- **Location Services (User Guide):** Settings › Privacy & Security › Location Services; "If you turn off Location Services, many important iPhone features stop working." Precise Location off shares an approximate location; the page doesn't say how that affects photos, so don't claim it does.
- **Not documented:** a one-tap way to clear location from the whole library; whether No Location syncs through iCloud Photos; whether Messages, Mail or other apps strip location from photos attached inside them. Digital Trends (updated 2024-03-10) says No Location leaves the location in the original's EXIF, visible when the original is copied over USB; secondary source, describe it as theirs.

## iPhone privacy settings (iOS 27)

Checked 2026-12-05 for the iPhone Privacy Checkup (`src/lib/tools/privacy-checkup.ts`), which cites each page below. Re-check them, and the checkup, at every iOS release.

### Passcode

Source: iPhone User Guide, "Set a passcode on iPhone", https://support.apple.com/guide/iphone/set-a-passcode-iph14a867ae/ios.

- **Set or change it:** Settings › Face ID & Passcode (Touch ID & Passcode on iPhones with Touch ID) › Turn Passcode On or Change Passcode. Passcode Options lists the formats; Apple says "the most secure options are Custom Alphanumeric Code and Custom Numeric Code."
- Setting a passcode turns on data protection, which encrypts iPhone data with 256-bit AES.
- **Auto-Lock:** Settings › Display & Brightness › Auto-Lock.
- **Erase Data:** at the bottom of the Face ID & Passcode screen. It erases the iPhone after 10 failed passcode attempts in a row.

### Stolen Device Protection

Source: Apple Support, "About Stolen Device Protection for iPhone" (published December 1, 2026), https://support.apple.com/en-us/120340.

- **Turn it on:** Settings › Face ID & Passcode (or Touch ID & Passcode) › enter the passcode › Stolen Device Protection › on. Apple says it "might be turned on by default."
- **Needs:** iOS 17.3 or later, two-factor authentication, a passcode, Face ID or Touch ID, Significant Locations (Settings › Privacy & Security › Location Services › System Services › Significant Locations & Routes) and Find My, which can't be turned off while it's on. It must be on before the iPhone is lost or stolen.
- **Away from familiar locations** such as home or work, Face ID or Touch ID, with no passcode alternative, is needed to use passwords and passkeys saved in Keychain, use payment methods saved in Safari, turn off Lost Mode, open a locked app, erase all content and settings, and a few more actions.
- **Security Delay:** an hour's wait, then a second Face ID or Touch ID check, before changing the Apple Account password or the passcode, adding or removing Face ID or Touch ID, turning off Stolen Device Protection, and more.
- **Always:** Stolen Device Protection › Require Security Delay › Always applies the delay, and the Face ID or Touch ID requirement, even in familiar locations.

### Locked apps with Stolen Device Protection

Sources, checked 2026-12-06:
- Apple Support, "Use locked apps with Stolen Device Protection" (published June 11, 2026), https://support.apple.com/en-us/125690;
- Apple Support, "About Stolen Device Protection for iPhone" (published December 1, 2026), https://support.apple.com/en-us/120340.

- With Stolen Device Protection on, opening a locked app needs Face ID or Touch ID, with no passcode fallback, when the iPhone is away from familiar locations such as home and work. Apple's example: locking Mail keeps a thief who knows the passcode from reading two-factor codes.
- With **Always** chosen under Require Security Delay, "actions that require biometric authentication always require Face ID or Touch ID (with no passcode alternative)", familiar locations included. "Open a locked app" is on that list.
- Neither page mentions the Photos Hidden album. Don't claim the Hidden album's own unlock prompt changes under Stolen Device Protection.

### The Hidden album has no separate passcode

Source: Apple Support, "Hide photos on your iPhone, iPad, Mac, or Apple Vision Pro with the Hidden album" (published March 16, 2026), https://support.apple.com/en-us/104987, checked 2026-12-06.

- iPhone and iPad: "use Face ID or Touch ID to unlock your Hidden album" (locked by default in iOS 16, iPadOS 16.1 and later). Mac: Touch ID or the login password. Vision Pro: Optic ID or the passcode. No page offers a password of the album's own.

### How hidden photos can leak (apps, Apple Account, spyware)

Sources, checked 2026-12-09:
- Apple Developer Documentation, "includeHiddenAssets" (PHFetchOptions), https://developer.apple.com/documentation/photos/phfetchoptions/includehiddenassets;
- Apple Developer Documentation, "Delivering an enhanced privacy experience in your photos app", https://developer.apple.com/documentation/photokit/delivering-an-enhanced-privacy-experience-in-your-photos-app;
- Apple Personal Safety User Guide, "App privacy features in Apple products" (October 2025), https://support.apple.com/guide/personal-safety/app-privacy-features-ipsd4dac4a2c/web;
- Apple Support, "If you think your Apple Account has been compromised" (published December 5, 2025), https://support.apple.com/en-us/102560;
- Apple Newsroom, "Apple Media Advisory" (September 2, 2014), https://www.apple.com/newsroom/2014/09/02Apple-Media-Advisory/;
- Apple Support, "About Lockdown Mode" (published September 14, 2026), https://support.apple.com/en-us/105120.

- **Apps can fetch hidden photos:** `includeHiddenAssets` "determines whether the fetch result includes assets marked as hidden." Default `false`; when `true`, "fetches include all assets regardless of their hidden state." Available since iOS 8. No Apple page says the Hidden album's Face ID lock applies to other apps. Not tested on a device; describe it as what the framework allows, not as something every app does.
- **Limited access:** since iOS 14 a person can share selected photos; "your app can only access these assets." The system photo picker (PHPickerViewController) runs in a separate process and needs no photo-library permission.
- **Review app access:** Settings › Privacy & Security › select a data type such as Photos to see which apps have access; "For photos you can also change access given to apps." Apple's iOS 27 user pages don't name the access options (Full Access, Limited Access and so on); don't put those labels in bold as menu names.
- **Compromised Apple Account signs:** activity you don't recognize, a two-factor code you didn't request, a password that no longer works, a device locked or put in Lost Mode by someone else. Steps: change (or reset) the password; at account.apple.com select Devices and remove any you don't recognize; confirm you control the email addresses and phone numbers. Apple suggests two-factor authentication, considering Security Keys against phishing, a passcode and Stolen Device Protection.
- **2014 celebrity photo leak:** Apple said it was "a very targeted attack on user names, passwords and security questions" and that none of the cases it investigated came from a breach of Apple's systems.
- **Lockdown Mode:** for "the very few individuals" who face "extremely rare and highly sophisticated cyber attacks", such as mercenary spyware. Settings › Privacy & Security › scroll down › Lockdown Mode › Turn On Lockdown Mode › Turn On & Restart.

### Apple Account security, phishing, threat notifications and image exploits

Sources, checked 2026-12-20 (Apple pages read through the fetcher, quotes as returned):
- Apple Support, "Two-factor authentication for Apple Account" (published August 13, 2026), https://support.apple.com/en-us/102660;
- Apple Support, "About Security Keys for Apple Account" (published November 4, 2026), https://support.apple.com/en-us/102637;
- Apple Support, "Recognize and avoid social engineering schemes including phishing messages, phony support calls, and other scams" (published June 15, 2026), https://support.apple.com/en-us/102568;
- Apple Support, "If you think your Apple Account has been compromised" (published December 5, 2025), https://support.apple.com/en-us/102560 (re-read);
- Apple Support, "About Apple threat notifications and protecting against mercenary spyware" (published August 13, 2026), https://support.apple.com/en-us/102174;
- Apple Support, "About Lockdown Mode" (published September 14, 2026), https://support.apple.com/en-us/105120 (re-read);
- Apple Support, "About the security content of iOS 16.6.1 and iPadOS 16.6.1" (released September 7, 2023), https://support.apple.com/en-us/106361;
- The Citizen Lab, "FORCEDENTRY" (September 13, 2021) and "BLASTPASS" (September 7, 2023), citizenlab.ca.

- **Two-factor authentication (102660):** designed so "you're the only one who can access your account" even if someone knows the password. Turn on: Settings › your name › Sign-In & Security › two-factor authentication › onscreen steps. Codes appear on trusted devices or are sent to the trusted phone number.
- **Security keys (102637):** "extra protection ... against phishing attacks". At least two keys, up to six; iOS 16.3, iPadOS 16.3 or macOS Ventura 13.2 or later on every signed-in device. Steps start in Settings › your name › Sign-In & Security (the fetcher gave Two-Factor Authentication › Security Keys after that; not quoted word for word, so don't put the rest in a `<Path>`).
- **Phishing (102568):** fake websites that look like Apple's sign-in page; messages that copy real companies. Apple will "never ask you to log in to any website, or to tap Accept in the two-factor authentication dialog", and never asks you to turn off a security feature. Never share passwords or verification codes.
- **Compromised account (102560):** signs include activity or sign-ins you don't recognize, a two-factor code you didn't request, unrecognized devices, purchases or account details, a password that stops working, a device locked or put in Lost Mode by someone else. Steps: change or reset the password; fix personal and security information at account.apple.com; remove unrecognized devices under Devices; confirm you control every email address and phone number, and that SMS forwarding isn't set up; if locked out, iforgot.apple.com (account recovery, with a waiting period).
- **Threat notifications (102174):** sent since 2021, "to users in over 150 countries in total", multiple times a year. Delivered as an alert on the Lock Screen and in Settings, an email to the account's addresses, and a banner at account.apple.com. Apple says they never ask you to click links, open files, install apps or profiles, or give passwords or codes. The vast majority of users will never be targeted. Advice: Lockdown Mode, update devices, expert help such as Access Now's Digital Security Helpline.
- **Lockdown Mode (105120):** "Most message attachment types are blocked, other than certain images, video, and audio." Some complex web technologies blocked. Path as in "How hidden photos can leak" above.
- **FORCEDENTRY (Citizen Lab, 2021):** zero-click iMessage exploit by NSO Group that "targets Apple's image rendering library" (CVE-2021-30860, a crafted PDF reaching CoreGraphics); fixed in iOS 14.8, released September 13, 2021.
- **BLASTPASS (Citizen Lab, 2023; 106361):** "PassKit attachments containing malicious images" sent through iMessage, zero-click; CVE-2023-41064 (ImageIO, "Processing a maliciously crafted image may lead to arbitrary code execution", "may have been actively exploited") and CVE-2023-41061; fixed in iOS 16.6.1, released September 7, 2023. Citizen Lab: "Lockdown Mode blocks this particular attack."

### Lock Screen notification previews

Source: iPhone User Guide, "Change notification settings on iPhone", https://support.apple.com/guide/iphone/change-notification-settings-iph7c3d96bab/ios.

- **All apps:** Settings › Notifications › Show Previews › Always, When Unlocked or Never.
- **One app:** tap the app below Notification Style, then Show Previews, where the app offers it.
- Previews can include text from Messages and Mail, and the details of Calendar invitations.

### Photos in Messages: Shared with You, deleting attachments, effects, Sensitive Content Warning (iOS 27)

Sources, checked 2026-12-15 (user-guide pages read through the fetcher past the navigation; their links use `/27/ios/27`, the pages don't print a version):
- Apple Support, "Use Shared with You on your iPhone and iPad" (published September 2026), https://support.apple.com/102197;
- iPhone User Guide, "Share content in Messages on iPhone", https://support.apple.com/guide/iphone/share-content-iphb66cfeaad/ios;
- iPhone User Guide, "Sort and filter the photo library on iPhone" and "Browse your photo library", https://support.apple.com/guide/iphone/sort-and-filter-the-photo-library-iph2e66e2f2c/ios;
- iPhone User Guide, "Delete messages and attachments", https://support.apple.com/guide/iphone/delete-messages-and-attachments-iph2c9c4bfcb/ios, and "Recover deleted messages", https://support.apple.com/guide/iphone/recover-deleted-messages-iph16ecebf48/ios;
- iPhone User Guide, "Unsend or edit messages", https://support.apple.com/guide/iphone/unsend-or-edit-messages-iphe67195653/ios;
- iPhone User Guide, "Format text and animate messages", https://support.apple.com/guide/iphone/format-text-and-animate-messages-iphe5c5af4d4/ios;
- Apple Support, "About Sensitive Content Warning on Apple devices" (published September 14, 2026), https://support.apple.com/105071.

- **Shared with You:** content sent in Messages appears in a Shared with You section of Music, Apple TV, News, Photos, Podcasts and Safari, only from senders in your contacts. Photos can be saved to the library (Save Photo button beside the photo or its stack) but not pinned.
- **In the Photos library:** Shared with You photos and videos appear in the library by default. Hide them: Photos › Sort and Filter button › View Options › Shared with You (tap again to show). Same menu: Screenshots, From My Mac, Shared Library Badge.
- **Turn off:** Settings › Apps › Messages › Shared with You › Automatic Sharing, or a single app. Per person: conversation › contact or group icon › Info › Show in Shared with You (102197's name; the user guide says "turn off Shared with You"). Mac: Messages › Settings › Shared with You › Turn Off, or deselect apps. With it off you can still pin content.
- **All photos in a chat:** conversation › contact or group icon › a category such as Photos; Filter button › Screenshots, Videos or Photos. Delete: Edit › Select › tap items › Delete button › confirm the count. One item: touch and hold › More › select › Delete button.
- **Delete a conversation:** swipe left › Delete button, or touch and hold › Delete. With Messages in iCloud, deleting on iPhone "deletes it from all your devices where Messages in iCloud is turned on."
- **Recently Deleted (Messages):** conversation list › Filter button › Recently Deleted; recoverable "for up to 30 days"; select › Recover › Recover Messages. You "can't recover messages, attachments, and conversations on anyone else's device." The iOS 27 page doesn't describe emptying the list; don't name that button.
- **Keep Messages:** Settings › Apps › Messages › Keep Messages (below Message History); 30 days or 1 year instead of Forever removes older conversations automatically.
- **Undo Send:** up to 2 minutes after sending; iMessage with iOS 16, iPadOS 16.1, macOS 13, visionOS 1 or later; "You can't edit or unsend SMS, MMS, or RCS text messages." On older recipient software the message stays. The page doesn't say whether photos can be unsent.
- **Bubble effects:** add text or a photo, touch and hold Send, choose a bubble effect, Send. Apple's illustration shows a photo sent with Invisible Ink. Everyone must use iMessage; "Otherwise, messages appear in plain text."
- **Sensitive Content Warning (105071):** Settings › Privacy & Security › Sensitive Content Warning. Blurs nudity (iOS 17 or later) and gore and violence (iOS 27 or later) before viewing, in Messages, AirDrop, Contact Posters, FaceTime video messages, shared photo albums and some third-party apps. Analysis on device; Apple doesn't get access to the content, except nudity reported in an iMessage or FaceTime video call. The page doesn't say whether it's on by default for adults.
- **Not verified:** whether a Lock Screen notification shows a photo thumbnail; whether Messages search can find objects inside photos (the page names only the "Photo" filter); whether Hidden album photos appear in the Messages photo picker (forum reports conflict).

### Advanced Data Protection for iCloud

Source: Apple Support, "How to turn on Advanced Data Protection for iCloud" (published April 17, 2026), https://support.apple.com/en-us/108756.

- **Turn it on:** Settings › your name › iCloud › scroll down › Advanced Data Protection › Turn on Advanced Data Protection, then follow the onscreen steps to review recovery methods.
- **Needs:** two-factor authentication, a device passcode, iOS 16.2 or later on iPhone (and matching versions on the account's other devices), and a recovery contact or a 28-character recovery key. Managed Apple Accounts and child accounts can't turn it on.
- Apple can't help recover end-to-end encrypted data. iCloud Backup, Photos and Notes are among the data it end-to-end encrypts. Web access to the data at iCloud.com is turned off, and can be allowed for a short time.
- **Sharing:** a Shared Library stays end-to-end encrypted only if every participant has Advanced Data Protection on. Shared Albums and "anyone with the link" sharing aren't covered.

### Where iPhone photos are encrypted (device, iCloud, Messages, backups)

Sources, checked 2026-12-14:
- Apple Support, "iCloud data security overview" (published January 5, 2026), https://support.apple.com/en-us/102651;
- Apple Platform Security, "Data Protection overview" (published August 3, 2026), https://support.apple.com/guide/security/data-protection-overview-secf6276da8a/web (read through the fetcher's summary with quotes);
- Apple Support, "Apple can no longer offer Advanced Data Protection in the United Kingdom to new users" (published September 23, 2025), https://support.apple.com/en-gb/122234;
- Apple Support, "What is the difference between iMessage, RCS, and SMS/MMS?" (published May 11, 2026), https://support.apple.com/en-us/104972;
- Apple Newsroom, "End-to-end encrypted RCS messaging begins rolling out today in beta" (May 11, 2026);
- Apple Support, "About encrypted backups on your iPhone, iPad, or iPod touch" (published September 21, 2026), https://support.apple.com/en-us/108353.

- **Standard data protection (102651):** keys "are secured in Apple data centers"; Apple "can decrypt your data on your behalf". Photos, iCloud Backup, iCloud Drive, Notes: "In transit & on server", keys held by Apple. With Advanced Data Protection: "End-to-end", keys on trusted devices.
- **Messages in iCloud (102651):** end-to-end under both levels, but under standard protection "your backup includes a copy of the Messages in iCloud encryption key"; with Advanced Data Protection that key is end-to-end encrypted inside iCloud Backup.
- **Metadata (102651):** even with Advanced Data Protection, items such as "dates and times when a file or object was modified" and "The raw byte checksum of the photo or video" are encrypted with keys Apple stores.
- **iCloud.com (102651):** with Advanced Data Protection on, web access "is disabled by default".
- **Device (Data Protection overview):** each new file gets a new 256-bit per-file key, used by the hardware AES Engine as the file is written to flash. A14 and later (and M1 or later): AES-256 in XTS mode; A9 through A13 (and S5 or later): AES-128 in XTS mode. "Certain system apps (such as Calendar, Contacts, Mail, Messages, Photos) use Data Protection by default." The page doesn't say what happens with no passcode set; don't claim either way.
- **Hidden album:** no Apple page describes extra encryption for hidden photos; the album is a lock (Face ID, Touch ID or passcode). State it as "Apple's pages describe none".
- **UK (122234):** Apple can no longer offer Advanced Data Protection to new UK users; existing UK users "will be given a period of time to disable the feature themselves to keep using their iCloud account". iMessage and FaceTime "remain end-to-end encrypted globally, including in the UK", as do the iCloud categories end-to-end encrypted by default (examples: iCloud Keychain, Health).
- **Messages (104972):** iMessage is "encrypted end-to-end". "SMS/MMS messages aren't end-to-end encrypted." RCS: from iOS 26.5, end-to-end encrypted RCS (Beta) with supported carriers, "when all participants have carriers that support encryption"; encrypted conversations show "Encrypted" with a lock icon. Newsroom: "Encryption is on by default". No settings path given; don't name one.
- **Computer backups (108353):** "Your backup isn't encrypted by default." Finder (Mac) or Apple Devices app (Windows) › the device › General or Summary tab › Backups › Encrypt local backup › create a password. Forgotten password: "You won't be able to use previous encrypted backups." iCloud backups: "You can also make a backup in iCloud, which encrypts your information."

### What Apple can access: policy, law enforcement, scanning, Apple Intelligence, repairs, Family Sharing (checked 2026-12-28)

Sources, checked 2026-12-28 (read through the fetcher, as summaries with short quotes):
- Apple, "Photos & Privacy" (dated 2025-12-12), https://www.apple.com/legal/privacy/data/en/photos/;
- Apple, "Legal Process Guidelines: Government & Law Enforcement outside the United States" (no date; © 2026), https://www.apple.com/legal/privacy/law-enforcement-guidelines/outside-us-en.html (the US PDF wasn't readable through the fetcher);
- Apple, "About Apple's Transparency Report", https://www.apple.com/legal/transparency/about.html;
- Apple Support, "About Enhanced Visual Search in Photos" (published September 15, 2025), https://support.apple.com/en-us/122033;
- Apple, "Apple Intelligence & Privacy" (dated 2026-12-14), https://www.apple.com/legal/privacy/data/en/intelligence-engine/;
- Apple Security Research, "Private Cloud Compute" (June 10, 2024), https://security.apple.com/blog/private-cloud-compute/;
- Apple, "ChatGPT Extension & Privacy" (dated 2026-12-14), https://www.apple.com/legal/privacy/data/en/chatgpt-extension/;
- Apple Support, "Prepare your iPhone or iPad for a service appointment" (published November 18, 2026), https://support.apple.com/en-us/109519;
- Apple Support, "How to use Ready for Repair or Trade In" (published November 30, 2026), https://support.apple.com/en-us/122189;
- Apple Support, "Prepare your iPhone for Express Replacement Service" (published October 15, 2026), https://support.apple.com/en-us/102781;
- Apple Support, "Share iCloud+ with your Family Sharing group" (published September 15, 2026), https://support.apple.com/108783;
- Apple Support, "How to set up Family Sharing …" (published November 9, 2026), https://support.apple.com/en-us/108380;
- MacRumors, "Apple Abandons Controversial Plans to Detect Known CSAM in iCloud Photos" (December 7, 2022), and "Apple Agrees to Multimillion-Dollar Settlement After iPhone Repair Technicians Post Customer's Private Photos Online" (June 7, 2021, following The Telegraph of June 6, 2021).

- **Policy (Photos & Privacy):** "Apple does not access your photos or videos, and does not use them for research and development." Photos uses on-device machine learning for Memories, the People & Pets album, Featured Photos and sharing suggestions. iCloud encrypts each file and its metadata in transit and at rest. The page doesn't mention Apple Intelligence, Shared Albums or Advanced Data Protection.
- **Law enforcement (guidelines outside the US):** iCloud content "may include email, stored photos, documents, contacts, calendars, bookmarks, Safari browsing history and iOS device backups"; Apple retains the iCloud encryption keys in its US data centers; for iOS 8.0 and later "Apple is unable to perform an iOS device data extraction" because Apple doesn't possess the key; "Apple does not have access to a user's passcode." The page doesn't name Advanced Data Protection (its effect on keys comes from 102651). **Transparency report:** "Any U.S. government agency seeking customer content data from Apple must obtain a search warrant…".
- **Enhanced Visual Search (122033):** lets you search for landmarks; "works without sending your photos or videos to Apple"; only an encrypted mathematical representation is sent, matched with homomorphic encryption, plus differential privacy and an OHTTP relay that hides the IP address. Off: Settings › Apps › Photos › scroll down › Enhanced Visual Search. Since iOS 18; not in every country or region. The page doesn't say whether it's on by default (press reports say it is; not stated on the site).
- **CSAM detection:** Apple told Wired on December 7, 2022 it had "decided to not move forward with our previously proposed CSAM detection tool for iCloud Photos"; announced August 2021, postponed after feedback from customers, advocacy groups and researchers; Apple said it was deepening its investment in Communication Safety (first available December 2021).
- **Apple Intelligence:** when possible models "run entirely on device"; Private Cloud Compute data "is not stored or made accessible to Apple" (privacy page); PCC user data isn't available "even to staff with administrative access" (security blog). No Photos-specific section and no path to turn Apple Intelligence off on the privacy page.
- **ChatGPT extension:** "This extension is off by default"; you "will be asked before any of your information is shared"; requests and attachments, photos included, are sent. Signed out: OpenAI must not store information unless required by law. Signed in: OpenAI "may log your request, attachments, and session history" and may use them to train models. IP address obscured. Off: Settings › Siri › ChatGPT › Use ChatGPT.
- **Service (109519):** back up; check Saved to iCloud is green; turn off Apple Cash; remove Wallet cards; check Parts and Service History. iOS 27 or later: Find My app › your device › More button › Repair or Trade In › Enable (iOS 26 or earlier: turn off Find My). "Never give your Apple Account password, device passcode, or account security details to anyone else." "For some software support, you might be asked to enter your device passcode or Apple Account password." "Always remain present while the technician has access to your device." On return, "your device might have been erased." The page doesn't describe what a technician may see. 102781 (Express Replacement) has the same steps and doesn't say to erase.
- **Ready for Repair or Trade In (122189):** version 27 or later; Find My app › select the device › More button › under Settings, Repair or Trade In › Enable › Apple Account password; or icloud.com/find. "Keeps Find My on throughout the repair or trade in process"; turns off automatically when the technician marks the work complete; Mac only for trade-in. Says nothing about data or technician access.
- **Repair incident (MacRumors, 2021):** in 2016, technicians at a California repair facility run by Pegatron, an Apple supplier, posted a customer's photos and a video online; a "multimillion-dollar" settlement, amount undisclosed. A press report, not an Apple statement.
- **Family Sharing (108783):** when you share iCloud+, "your photos, documents, and other information stay private, even though you're sharing access to the service." 108380 doesn't mention photos or a family album.
- **Not verified:** whether Apple Support agents can view an iPhone screen remotely; whether Enhanced Visual Search is on by default on iOS 27; anything about Apple scanning iCloud Mail or other services.

### Preparing an iPhone for repair: passcode, erase, Repair Assistant, Diagnostics mode, repair terms (checked 2027-01-02)

Sources, checked 2027-01-02 (read through the fetcher, as summaries with short quotes):
- Apple Support, "Prepare your iPhone or iPad for a service appointment" (published November 18, 2026), https://support.apple.com/en-us/109519;
- Apple Support, "How to use Ready for Repair or Trade In" (published November 30, 2026), https://support.apple.com/en-us/122189;
- Apple, "Apple Inc. Repair Terms & Conditions" (US; no date shown), https://www.apple.com/legal/sales-support/terms/repair/retail_repair_us_terms_conditions.html;
- Apple Support, "When and how to use diagnostics mode with iPhone and iPad" (published September 18, 2026), https://support.apple.com/en-us/101944;
- Apple Support, "Use Repair Assistant to finish an iPhone or iPad repair" (published November 5, 2026), https://support.apple.com/en-us/120579;
- iPhone User Guide, "Erase iPhone" (iOS 27), https://support.apple.com/guide/iphone/erase-iphone-iph7a2a9399b/27/ios/27;
- Apple Support, "What to do before you sell, give away, or trade in …" (published December 17, 2026), https://support.apple.com/en-us/109511;
- Apple Support, "About Stolen Device Protection for iPhone" (December 1, 2026), https://support.apple.com/en-us/120340, and "Use locked apps with Stolen Device Protection" (June 11, 2026), https://support.apple.com/en-us/125690;
- Apple Platform Security, "Passcodes and passwords" (December 19, 2024), https://support.apple.com/guide/security/passcodes-and-passwords-sec20230a10d/web;
- Samsung Canada, "Use Maintenance mode on your Galaxy phone or tablet" (updated July 28, 2026).

- **Passcode (109519):** besides the lines above, "Neither Apple nor Apple Authorized Service Providers will ask for this information" (the passcode, Apple Account password and security details). Also says Parts and Service History with **Finish Repair** pending can mean an out-of-warranty fee or a service denial; if Find My can't be changed on the device, use another device or icloud.com/find.
- **Ready for Repair (122189):** "secure and findable in the Find My app"; turn off before sending: **Turn Off** next to Repair or Trade In.
- **Repair terms (US):** "it is your sole responsibility to back up"; "recommended that you back up your device and wipe it"; "Data loss during service is always a possibility." Nothing about passcodes or what technicians may view.
- **Diagnostics mode (101944):** part of Recovery Assistant; iPhone 14 models and later (plus some iPads), Wi-Fi; turn off, then hold the side button while it starts, tap Diagnostics Mode. Test photos "appear only during the test and aren't saved". Doesn't say whether the passcode is needed.
- **Repair Assistant (120579):** update iOS; Settings › General › About › Parts & Service History › **Restart & Finish Repair**; Wi-Fi (no captive or 802.1X networks), more than 20% battery, latest iOS. Passcode not mentioned.
- **Erase (iOS 27 User Guide):** Settings › General › Transfer or Reset iPhone › Erase All Content and Settings › passcode or Apple Account password if asked › **Continue**. Keep or erase the eSIM (erased: call the carrier). Computer: Restore iPhone needs Find My signed out. **109511:** erasing with Erase All Content and Settings turns off Find My and Activation Lock; iCloud content isn't deleted.
- **Stolen Device Protection:** needs Find My on, and Find My can't be turned off while it's on; "Open a locked app" is on the Face ID-only list away from familiar locations (125690: "with no option to use your passcode"); changing the passcode and turning the feature off are behind the hour's Security Delay. The pages don't describe what happens when Face ID hardware doesn't work.
- **Data Protection (Platform Security):** setting a passcode "automatically enables Data Protection"; the passcode is "entangled with the device's UID"; brute force must happen on the device.
- **Samsung Maintenance mode:** "conceals your personal data, including photos, videos, contacts, and messages"; separate profile; One UI 5 or later; mandatory for Samsung repairs from September 1, 2024.
- **Not verified:** whether any Apple technician step needs the passcode typed in (beyond "some software support"); whether a vault's "this device only" Keychain secret comes back when the *same* iPhone is restored from a backup after an erase (the site says to export first and not count on it); independent shops' policies (Apple doesn't document them).

### App Privacy Report

Sources:
- Apple Support, "About App Privacy Report" (published December 19, 2025), https://support.apple.com/en-us/102188;
- iPhone User Guide, "Control access to information in apps on iPhone", https://support.apple.com/guide/iphone/control-access-to-information-in-apps-iph251e92810/ios.

- **Turn it on:** Settings › Privacy & Security › scroll down › App Privacy Report › Turn on App Privacy Report. Needs iOS 15.2 or later.
- It gathers data only once it's on. The data is encrypted and stored only on the device, and turning the report off clears it.
- **Data & Sensor Access** shows which apps accessed Location, Photos, Camera, Microphone, Contacts and more in the past 7 days.
- **Change an app's access:** Settings › Privacy & Security › a category, such as Photos › the app.

### App Privacy Report network activity, Data Protection defaults, privacy-label definitions

Sources, checked 2026-12-12:
- Apple Support, "About App Privacy Report" (published December 19, 2025), https://support.apple.com/en-us/102188;
- Apple Platform Security, "Data Protection classes" (published December 19, 2024), https://support.apple.com/guide/security/data-protection-classes-secb010e978a/web;
- Apple Developer, "App privacy details on the App Store", https://developer.apple.com/app-store/app-privacy-details/.

- **App Network Activity:** "shows domains that have been contacted either directly or from content within an app." Website Network Activity shows domains contacted by websites visited within apps. Turn on: Settings › Privacy & Security › scroll down › App Privacy Report › Turn on App Privacy Report (iOS 15.2 or later).
- **Default class for app files:** Protected Until First User Authentication (`NSFileProtectionCompleteUntilFirstUserAuthentication`) is "the default class for all third-party app data not otherwise assigned to a Data Protection class." In this class the decrypted class key "isn't removed from memory" when the device is locked; Apple compares it to desktop full-volume encryption. Complete Protection discards the key shortly after locking (10 seconds with Require Password set to Immediately).
- **Privacy labels:** "Tracking" is linking data from the app about a user or device with third-party data for targeted advertising or advertising measurement, or sharing it with a data broker. "Collect" means transmitting data off the device so the developer or partners can access it longer than needed to serve the request in real time; data processed only on device isn't collected. Developers are "responsible for keeping your responses accurate and up to date."

### Safety Check

Sources:
- iPhone User Guide, "Manage information sharing with Safety Check on iPhone", https://support.apple.com/guide/iphone/manage-information-sharing-with-safety-check-iph42f0b2d53/ios;
- Apple Personal Safety User Guide, "Safety Check for an iPhone with iOS 16 or later" (September 2026), https://support.apple.com/guide/personal-safety/safety-check-iphone-ios-16-ips2aad835e1/web.

- **Review sharing:** Settings › Privacy & Security › Safety Check › Manage Sharing & Access › Continue.
- **Stop all sharing at once:** Safety Check › Emergency Reset › Start Emergency Reset.
- It can stop Find My location sharing, remove access to shared Photos, Notes and Calendar, reset app privacy permissions and limit Messages and FaceTime to the iPhone in hand.
- It can't review accounts and passwords, what's shared on social media, or what's shared from another device.
- Needs iOS 16 or later and two-factor authentication. Quick Exit sits at the top right of every Safety Check screen. Apple advises planning for your safety and considering the possible impact before you change what you share.

### Guided Access

Sources:
- Apple Support, "Use Guided Access on iPhone or iPad" (July 24, 2026), https://support.apple.com/en-us/111795;
- iPhone User Guide, "Lock iPhone to one app with Guided Access", https://support.apple.com/guide/iphone/lock-iphone-to-one-app-iph7fad0d10/ios.

- **Set up:** Settings › Accessibility › Guided Access › on. Passcode Settings sets a Guided Access passcode, or turns on Face ID or Touch ID for ending a session.
- **Start:** open the app and triple-click the side button (the Home button on iPhones that have one). If the Accessibility Shortcuts menu appears, tap Guided Access. Circle parts of the screen to disable them, or turn off Touch in Options, then tap Start.
- **End:** triple-click the side button (or Home button), enter the Guided Access passcode or use Face ID or Touch ID, then tap End.
- Crash Detection and Emergency Services aren't available during a session.
- **Re-checked 2026-12-16 (111795, published July 24, 2026):** the session menu is called "Session Settings (or Options)" on Apple's page. Its switches: Side/Top/Home Button, Volume Buttons, Motion, Software Keyboards, **Touch** ("ignores all screen touches") and Time Limit. If Guided Access was set up for an app before, the next session there starts with the previous settings. Setup also has Time Limits, Accessibility Shortcut and Display Auto-Lock. The page says "on iOS 18, iPadOS 18, or earlier, double-click instead" for pausing; on iOS 27 it's a triple-click.

### Lending an iPhone: no guest mode, Assistive Access, Focus, Private Browsing, Shared iPad (checked 2026-12-27)

Sources, checked 2026-12-27 (read through the fetcher, as summaries with short quotes):
- Apple Support, "Use Guided Access on iPhone or iPad" (published July 24, 2026), https://support.apple.com/en-us/111795;
- Apple Assistive Access User Guide, "Set up Assistive Access on iPhone" (links point to iOS 27), https://support.apple.com/guide/assistive-access-iphone/devcd5016d31/ios;
- Apple Assistive Access User Guide, "Understand certain differences in Assistive Access on iPhone" (links point to iOS 27), https://support.apple.com/guide/assistive-access-iphone/dev473e94873/ios;
- iPhone User Guide, "Turn a Focus on or off on iPhone" (iOS 27), https://support.apple.com/guide/iphone/turn-a-focus-on-or-off-iph5c3f5b77b/27/ios/27;
- iPhone User Guide, "Browse the web privately in Safari on iPhone" (iOS 27), https://support.apple.com/guide/iphone/browse-the-web-privately-iphb01fc3c85/27/ios/27;
- Apple Platform Deployment, "Shared iPad overview" (published December 16, 2026), https://support.apple.com/guide/deployment/dep9a34c2ba2;
- Android Help, "Delete, switch, or add users", https://support.google.com/android/answer/2865483.

- **No guest mode on iPhone:** no Apple iOS 27 page found describes a guest mode, guest account or second user on iPhone (a negative claim; the site words it as "Apple's iOS 27 guides describe no …"). iOS 27.2.1's "guest key" (MacRumors) is a Home key for visitors, not a user profile.
- **Guided Access (111795):** "With Guided Access, you can temporarily restrict your device to a single app." Time Limit shows "Time Expired … Triple-click to enter the Guided Access passcode." The page says nothing about notifications or incoming calls during a session; don't claim either way.
- **Assistive Access setup:** Settings › Accessibility › Assistive Access › Set Up Assistive Access › Continue; confirm the Apple Account belongs to the person who'll use it (or Change Apple Account); choose apps; Rows or Grid; confirm the device passcode; set an Assistive Access passcode, optionally a recovery Apple Account ("Without one, forgetting the passcode means resetting the iPhone"); Start Using Assistive Access. Later: Start Assistive Access in the same menu. Built to make it "easier for people with cognitive disabilities to use iPhone independently."
- **Assistive Access exit:** "triple-click the side button (on an iPhone with Face ID) or the Home button (on other iPhone models), tap Exit Assistive Access, then enter the Assistive Access passcode."
- **Assistive Access differences:** "there is no Settings app or notifications in Assistive Access"; apps don't prompt for permissions, which are set during setup; "To review or change an app's permissions, you must exit Assistive Access." Not stated: whether apps that weren't added can be reached.
- **Focus (iOS 27):** "Open Control Center, tap Focus, then tap the Focus you want to turn on (for example, Do Not Disturb)"; tap the Focus that's on to turn it off (also by touching and holding the Focus icon on the Lock Screen). People who message you "will see that you've silenced notifications", but "they can still notify you if something is urgent."
- **Private Browsing (iOS 27):** Safari › Tabs button › swipe right along the tab bar to Private Browsing (tap Unlock if locked). Private tabs "don't appear in History" and aren't shared with your other devices. Lock: Settings › Apps › Safari › Require Face ID to Unlock Private Browsing (supported models).
- **Shared iPad:** "multiple users can sign in to the same device with their Managed Apple Account"; "requires a device management service and Managed Apple Accounts that an organization issues and owns"; "at least 32 GB of storage and be supervised"; only iPad models listed. Temporary Session (iPadOS 13.4 or later) needs no user name or password; "When a guest logs out, all their data—including browsing history—is removed."
- **Android guest profile:** "for someone using your device for a short time"; each profile has its own storage; files and messages (texts, email, photos, music) aren't shared between profiles.

### Locking photos and albums (iOS 27)

Sources, checked 2026-12-16:
- iPhone User Guide, "Delete or hide photos and videos on iPhone" (iOS 27), https://support.apple.com/guide/iphone/delete-or-hide-photos-and-videos-iphb4defbde9/27/ios/27;
- Google Photos Help, "Hide sensitive photos & videos in Locked Folders" (iPhone & iPad), https://support.google.com/photos/answer/10694388?co=GENIE.Platform%3DiOS;
- MacRumors, "What's New in the iOS 27 Photos App" (August 4, 2026), https://www.macrumors.com/guide/ios-27-photos-app/.

- **No per-photo or per-album lock:** Apple's iOS 27 page says "The Recently Deleted and Hidden collections are locked by default" and describes no lock for any single photo or other album. MacRumors' iOS 27 Photos round-up lists no new lock feature.
- **Google Photos Locked Folder on iPhone:** Collections › Locked › Set up Locked Folder; needs iOS 15 or later. "People who have access to the Face ID, Touch ID, or device passcode can unlock Locked Folder" (no separate password). Backup is optional; without it, items are saved only on that device and are lost if you uninstall Google Photos.

### iCloud Shared Photo Library and the Camera

Source: iPhone User Guide, "Add content to an iCloud Shared Photo Library on iPhone", https://support.apple.com/guide/iphone/add-content-to-an-icloud-shared-photo-library-iphc6c5d25ce/ios.

- **Stop the Camera sharing:** Settings › Apps › Photos › Shared Library › Sharing from Camera › off.
- With it on, a Shared Library button at the top of the Camera switches where new photos go. Share Automatically and Share When At Home are in Photos › Collections › your account (top right) › Shared Library › Sharing from Camera.
- **Take back a photo you added:** open it › More › Move to Personal Library.
- Everything in a Shared Library is visible to every participant.

### Leaving or deleting a Shared Library

Sources, checked 2026-12-11:
- iPhone User Guide, "Set up or join an iCloud Shared Photo Library on iPhone" (iOS 27 edition), section "Delete or leave an iCloud Shared Photo Library", https://support.apple.com/guide/iphone/set-up-or-join-an-icloud-shared-photo-library-iph28ac9ea81/ios;
- Apple Support, "Leave iCloud Shared Photo Library" (published September 14, 2026), https://support.apple.com/en-us/111758;
- Apple Support, "How to use iCloud Shared Photo Library on iPhone or iPad" (published September 17, 2026), https://support.apple.com/en-us/HT213248;
- Apple Personal Safety User Guide, "Manage Photos sharing settings on Apple devices" (October 2025), https://support.apple.com/guide/personal-safety/manage-photos-sharing-settings-ips129f51353/web.

- **Leave (iOS 27 guide):** Photos › Collections › your account (top right) › Manage › Leave Shared Library (participants) or Delete Shared Library (organizer). Leaving: "you can copy everything from the shared library into your own library, or just the content you contributed." The exact button labels for that choice when leaving aren't quoted on Apple's pages; don't bold them.
- **Leave (111758):** Settings › Apps › Photos › Shared Library › Leave Shared Library (Settings › Photos on iOS 17 or earlier). Stay signed in to iCloud with iCloud Photos on "until the process is complete."
- **Organizer:** Settings › Apps › Photos › Shared Library › tap the participant › Remove from Shared Library; or Delete Shared Library › Keep Everything or Keep Only What I Contributed. The person removed (or every participant, on delete) gets a notification. A participant can't remove other participants (Personal Safety guide).
- **7 days:** a participant removed, or in the library when it's deleted, gets everything copied to their Personal Library if a member for more than 7 days, only what they contributed if fewer (111758, HT213248, iOS 27 guide).
- **Not documented:** whether the photos a leaving participant contributed stay in the Shared Library for the others. Don't claim either way.

### Shared Albums (iOS 27)

Sources, checked 2026-12-11:
- Apple Support, "How to use Shared Albums in Photos on your iPhone, iPad, or Apple Vision Pro" (published October 6, 2026), https://support.apple.com/108314;
- iPhone User Guide, "Create shared albums in Photos on iPhone", https://support.apple.com/guide/iphone/create-shared-albums-iph3d2676c9/ios.

- **Delete a photo (iOS 27):** open the shared album › tap the photo or video › Delete button › Delete From All Devices (iOS 26 and earlier: Trash button › Delete Photo). It's deleted from the album on all devices. The owner can delete anything; other participants can delete what they added.
- **Sharing Options:** People You Choose or Anyone with the Link; people with a link can request access, which you approve or decline. iOS 27 lets people join on the web without an Apple Account.
  - **Corrected 2026-12-16** (iPhone User Guide, iOS 27 edition, read through the fetcher): "If you select People You Choose and turn on Access Requests, anyone with the link can request access". Access Requests is a switch under People You Choose; the guide doesn't describe approval for Anyone with the Link. 108314 (published December 14, 2026): "choose whether to invite and approve participants, or share the album with a link"; "Friends and family can join and contribute their own photos on the web, even without an Apple Account or Apple device."
- **iOS 27 changes (checked 2026-12-16):**
  - 108314 (published December 14, 2026): "Starting in iOS 27, iPadOS 27, macOS 27, Shared Albums adds support for full-resolution sharing." On iOS 27, iCloud Photos must be on (Settings › [your name] › iCloud › Photos, then Shared Albums); "iCloud Photos is not a requirement to create a temporary shared album." On iOS 26 or earlier, "Shared Albums upload a copy of your data."
  - Apple Support, "Shared Albums limits" (published December 14, 2026), https://support.apple.com/148868: on 27 or later, items in albums you own are stored "in their original formats at full resolution" and count toward the owner's iCloud storage, including what participants add; up to 100 participants including the owner; no item limit beyond storage. Temporary albums use no storage, up to 5,000 items. Albums created on iOS 26 or earlier: reduced to 2,048 pixels on the long edge, don't count toward storage, 99 subscribers, 5,000 items.
  - iPhone User Guide: "The organizer of a shared album provides the iCloud storage space for its content." "Albums set to expire don't use any iCloud storage."
  - MacRumors (August 20, 2026, iOS 27 beta) reports an "Upgrade Shared Album" option for older albums; not on Apple's pages, so not stated on the site.
- **Not documented (still, 2026-12-16):** a Hide option for photos inside a shared album, a way to hide or turn off one shared album's collection, what turning off the Shared Albums switch does to albums you're in, and whether location metadata is kept in iOS 27 full-resolution shares. iOS 26's 121870 (Collections › scroll to bottom › Reorder) wasn't confirmed for iOS 27, so it isn't on the site.
- **Remove someone (iOS 27):** tap the album › Manage Shared Album button › tap the participant › Remove Participant. Only the owner or someone with Can Manage Album and Photos.
- **End it:** Delete Shared Album (creator) or Leave Shared Album (participant). The user guide shows the button as "…"; 108314 calls it the More button for Delete. Deleting "permanently deletes all of its photos" from everyone's devices. iOS 27 offers Make Album Temporary instead: deleted in 30 days.
- **Saved copies:** photos saved or downloaded from a shared album "stay in your library even if the shared album is deleted."
- **Not documented:** a way to hide one shared album from view while staying in it, or what deleting or hiding the original in your own library does to its copy in a shared album.

### Deleting photos permanently, and the copies that remain (checked 2026-12-27)

Sources, checked 2026-12-27 (read through the fetcher, as summaries with short quotes; the iOS 27 user guide past its navigation):
- Apple Support, "Delete photos on your iPhone or iPad" (published December 21, 2026), https://support.apple.com/en-us/104967;
- iPhone User Guide, "Delete or hide photos and videos on iPhone" (iOS 27), https://support.apple.com/guide/iphone/delete-or-hide-photos-and-videos-iphb4defbde9/27/ios/27;
- Apple Support, "How to recover deleted photos …" (published September 15, 2025), https://support.apple.com/124460;
- iCloud User Guide, "Delete and recover photos and videos on iCloud.com", https://support.apple.com/guide/icloud/mm08b49040b5/icloud;
- iPhone User Guide, "Delete messages and attachments" (iOS 27), https://support.apple.com/guide/iphone/delete-messages-and-attachments-iph2c9c4bfcb/ios;
- Google Photos Help, "Delete photos & videos" (iPhone & iPad), https://support.google.com/photos/answer/6128858?co=GENIE.Platform%3DiOS;
- iCloud User Guide, "Manage your iCloud backups", https://support.apple.com/guide/icloud/mm122d3ef202/icloud;
- Apple Support, "How to back up your iPhone or iPad with iCloud" (published September 24, 2026), https://support.apple.com/en-us/108366;
- Apple Support, "Locate and manage backups of your iPhone, iPad, and iPod touch" (published October 20, 2026), https://support.apple.com/en-us/108809;
- Apple Support, "What to do before you sell, give away, or trade in your iPhone or iPad" (published December 17, 2026), https://support.apple.com/en-us/109511;
- Apple Platform Deployment, "Erase Apple devices" (October 25, 2023), https://support.apple.com/guide/deployment/dep0a819891e/web;
- Apple Support, "About iOS 17 Updates" (iOS 17.5.1 entry), https://support.apple.com/en-us/118723, and 9to5Mac, "Apple elaborates on rare iOS 17.5 bug that resurfaced deleted photos" (May 23, 2024).

- **Delete (iOS 27 guide):** while viewing, tap the Delete button "to delete a photo from your iPhone and other devices where iCloud Photos is turned on"; several: library or a collection › Select › tap items › Delete button. 104967 calls it the Trash button and gives "Delete Photo" as the single-photo confirmation.
- **Recently Deleted (iOS 27 guide):** kept "for 30 days before being permanently removed"; Collections › Recently Deleted (below Utilities) › View Album › unlock › Select › choose › More › Recover or Delete. 104967 adds "Recover All" and "Delete All", and confirmations "Delete from All Devices" or (Shared Library) "Delete Photos I Added"; says permanently deleted items can't be recovered. 124460: "After 30 days, it's permanently deleted and you can't get it back." Neither describes how Delete All is reached exactly (104967's summary says "select none"); the site names the option without steps.
- **iCloud Photos (iOS 27 guide):** "any photos you delete or hide are deleted or hidden on all your devices"; after 30 days removed "from your iPhone, iCloud, and other devices associated with your Apple Account."
- **Shared Library (104967, iCloud guide):** if someone else deletes an item, it disappears for you too; "Only the person who added the photo or video to the shared library can permanently delete it before 30 days have passed."
- **Synced from a computer (104967):** can't be deleted in Photos; a gray Trash button may mean you need to stop syncing photos from the computer.
- **iCloud.com:** icloud.com/photos › select › Delete button; deleted items go to Recently Deleted; select there › Delete to remove before 30 days; deleting there "is also deleted from all your devices that have iCloud Photos turned on."
- **Messages (iOS 27 guide):** deleting on your iPhone works "without affecting what your recipients see"; "You can't delete messages, attachments, and conversations for anyone else." Undo Send within 2 minutes deletes from both phones. Recently Deleted "for up to 30 days"; conversation list › Filter › Recently Deleted › select › Delete button › Delete; "This can't be undone."
- **Google Photos (Google Help):** "When you delete items from the Google Photos app, they are also deleted from your device"; a deleted backed-up item stays in the trash 30 days; permanently deleted items can't be restored. The page doesn't say what deleting in Apple's Photos does to the Google copy.
- **Deleting backups:** iCloud: Settings › [your name] › iCloud › iCloud Backup › tap the device › Turn Off and Delete from iCloud (or Delete & Turn Off Backup); "iCloud stops automatically backing up the device." Back up: same screen › Back Up Now; automatic needs Back Up This [Device] on (108366). Computer (108809): Finder or Apple Devices › the device › General › Manage Backups › right-click › Delete › OK; deleted backups can't be recovered; Archive keeps a backup from being replaced by later ones.
- **Before selling (109511):** back up; Settings › your name › Sign Out (iOS 26 or later: then Erase this iPhone or Sign Out But Don't Erase); Settings › General › Transfer or Reset iPhone › Erase All Content and Settings › passcode › Erase iPhone. Content in iCloud isn't deleted.
- **Erase (deployment guide):** erasing "obliterates all the keys in effaceable storage" and "renders all user data cryptographically inaccessible."
- **iOS 17.5 bug (118723, 9to5Mac):** 17.5.1 fixed "a rare issue where photos that experienced database corruption could reappear". Apple told 9to5Mac the photos "did not fully delete" from the device, iCloud Photos wasn't involved, and after Erase All Content and Settings "all files and content are permanently deleted."
- **Not verified:** whether deleting a photo in your own library removes its copy in a shared album (Apple doesn't say; the site says delete it in the album); what a single deleted file's storage holds forensically (Apple documents keys only for a full erase); whether iCloud keeps more than one backup per device.

## Backups, Quick Start and moving to a new iPhone

Sources, checked 2026-12-07:
- Apple Support, "What does iCloud back up?" (published May 1, 2025), https://support.apple.com/en-us/108770;
- Apple Support, "Use Quick Start to transfer data to a new iPhone or iPad" (published November 17, 2026), https://support.apple.com/en-us/102659;
- Apple Support, "Restore your iPhone, iPad, or iPod touch from a backup" (published October 12, 2026), https://support.apple.com/en-us/118105;
- Apple Platform Security, "Keychain data protection" (published December 19, 2024), https://support.apple.com/guide/security/secb0694df1a/web.

- **iCloud Backup:** "iCloud Backup includes app data for the apps that you've downloaded on your device." With iCloud Photos on, photos and videos sync to iCloud and "aren't included in your daily backup"; with it off, the backup "may include" them.
- **Quick Start:** offers to download apps and data from iCloud (they "download in the background") or to transfer directly from the previous device (wait for the transfer to finish on both). The iOS 27 page doesn't name the buttons.
- **Restoring a backup:** "If you already set up your device, erase it before you follow these steps." For iCloud: at the Hello screen, continue to the **Transfer Your Apps & Data** screen and tap **From iCloud Backup**.
- **"This device only" Keychain items:** "always protected with the UID when being copied from the device during a backup, rendering it useless if it's restored to a different device." Don't describe Quick Start's handling of these items: Apple's page doesn't, and developer-forum reports conflict.

### Moving from a Samsung Galaxy: Secure Folder and Move to iOS (checked 2026-12-26)

Sources, checked 2026-12-26 (read through the fetcher, as summaries with short quotes):
- Apple Support, "Move from Android to iPhone or iPad" (published December 3, 2026), https://support.apple.com/en-us/118670;
- Samsung US Support, "Use the Secure Folder on your Galaxy phone or tablet" (no date on the page), https://www.samsung.com/us/support/answer/ANS10001401;
- Samsung UK Support, "What is the Secure Folder and how do I use it?" (updated May 14, 2026), https://www.samsung.com/uk/support/mobile-devices/what-is-the-secure-folder-and-how-do-i-use-it/.

- **Move to iOS (118670):** transfers "contacts, message history, SMS messages, camera photos and videos, photo albums, files and folders", accessibility and display settings, web bookmarks, mail accounts, WhatsApp messages and media, Voice Memos, call history and calendars; some free apps that exist on both stores. "Music, books, and PDFs need to be moved over manually." The page doesn't mention Secure Folder or any hidden or private content.
- **Secure Folder (Samsung UK):** a place for "photos, videos, files, apps and data" you want private; "protected by the defence-grade Samsung Knox security platform", which encrypts the data stored there; passcode or biometric lock; the icon can be hidden.
- **Secure Folder (Samsung US):** accessible only on the device, not from the web or a computer. Adding an app gives "a copy of the app" in the folder. Lock: PIN, password or pattern, plus fingerprint on supported devices. Hide: Quick Settings toggle, or turn off "Add Secure Folder to Apps screen"; rename and change the icon. Forgotten lock: reset with the Samsung account only if Reset with Samsung account was on; otherwise remove the folder and its contents. "Backing up Secure Folder is no longer supported" (restore from older backups still offered). Switching phones: Smart Switch, selecting Secure Folder on the new device. Uninstall offers to move media files out first and removes everything else. Optional "enhanced encryption" stops apps and notifications in the folder until it's decrypted.
- **Not verified:** whether Move to iOS can read anything inside Secure Folder (neither page says; the site says "don't count on it"); Samsung's step-by-step for moving items out of Secure Folder (the site links to Samsung's page instead of giving Android steps). **iPhone side:** no Apple iOS 27 page describes installing a second copy of an app; the site states it as "Apple's guides describe no way".

### Hidden photos on a new iPhone, and importing to a Mac or PC

Sources, checked 2026-12-17:
- Apple Platform Support, "Resolve issues during iPhone or iPad setup" (published October 22, 2025), https://support.apple.com/guide/platform-support/supde0ebbba6/web;
- Apple Support, "Backup methods for iPhone or iPad" (published October 20, 2026), https://support.apple.com/ht204136;
- Apple Support, "Use Quick Start to transfer data to a new iPhone or iPad" (published November 17, 2026), https://support.apple.com/en-us/102659;
- Apple Support, "Use a wired connection to transfer data to a new iPhone or iPad" (published November 6, 2025), https://support.apple.com/en-us/117383;
- Apple Support, "Transfer photos from your iPhone or iPad" (published September 14, 2026), https://support.apple.com/en-us/120267;
- Photos User Guide for Mac, "Import from a camera or phone in Photos on Mac" (version selector tops out at macOS 27), https://support.apple.com/guide/photos/pht6c803201/mac;
- Image Capture User Guide for Mac (links use `8.0` and `/mac/27`), https://support.apple.com/guide/image-capture/imgcp1003/mac.

- **Setup methods:** "Each method preserves apps, photos, messages, and settings" (Quick Start, iCloud Backup, a computer backup; supde0ebbba6). No Apple page names the Hidden album for any method; tell readers to check it after setup.
- **Computer backup (ht204136):** "includes almost all of your device's data and settings." Excludes content synced from a computer, and "Data already synced and stored in iCloud, like iCloud Photos, iMessages, and SMS and MMS messages." Encryption is "off by default"; Activity, Health and Keychain data are left out unless the backup is encrypted.
- **Quick Start (102659):** download from iCloud ("download in the background") or transfer directly (wait on both devices); keep the devices near each other and plugged in. The page doesn't name the buttons or list what transfers directly. A cable transfer is a separate method (117383), not described as Quick Start.
- **Cables (117383):** iPhone 15 or later ↔ iPhone 15 or later: USB-C Charge Cable. iPhone 14 or earlier → iPhone 15 or later: USB-C to Lightning Cable. iPhone 14 or earlier ↔ 14 or earlier: Lightning to USB 3 Camera Adapter, Lightning to USB Cable and a 12W or higher power adapter.
- **Mac import of hidden photos:** "With macOS 15.4 or later, photos and videos in the Hidden album on your iPhone or iPad won't be imported to your Mac if the album is locked" (both the Photos and Image Capture guides). Their fix: Settings › Apps › Photos › turn off Use Face ID, Use Touch ID or Use Passcode.
- **Windows (120267):** install the Apple Devices app, connect, unlock, Trust or Allow, then follow Microsoft's guidance for the Windows Photos app; with iCloud Photos on, download originals to the device first. The page doesn't mention the Hidden album. Apple Community threads report hidden photos appearing in Windows File Explorer; the threads redirect for the fetcher, so this isn't stated on the site.
- **Not documented:** whether Show Hidden Album and Use Face ID carry over to a new iPhone; whether photos imported to a Mac or PC over a cable stay hidden there; whether Google Photos' iPhone backup includes hidden photos (Google's help pages don't say; only a third-party guide and a forum thread do).

### Getting files from iPhone to a computer or a USB drive

Sources, checked 2026-12-19 (Apple's long user-guide pages were read through the fetcher in parts):
- iPhone User Guide, "Use AirDrop to send items to nearby Apple devices", https://support.apple.com/guide/iphone/use-airdrop-to-send-items-iphcd8b9f0af/27/ios/27;
- Apple Support, "Transfer photos from your iPhone or iPad" (published September 14, 2026), https://support.apple.com/en-us/120267;
- Image Capture User Guide for Mac, https://support.apple.com/guide/image-capture/imgcp1003/mac;
- Apple Support, "Use the Finder to share files between your Mac and your iPhone, iPad, iPod touch" (published October 6, 2026), https://support.apple.com/en-us/119585;
- Apple Support, "Use Apple Devices to share files between your Windows computer and your iPhone or iPad" (published March 27, 2025), https://support.apple.com/en-us/120402;
- iPhone User Guide, "Connect external storage devices to iPhone", https://support.apple.com/guide/iphone/external-storage-devices-iph95baac91f/27/ios/27;
- iPhone User Guide, "Modify files and folders in Files on iPhone", https://support.apple.com/guide/iphone/modify-files-and-folders-iphc61044c11/27/ios/27;
- Disk Utility User Guide, "Create a disk image using Disk Utility on Mac", https://support.apple.com/guide/disk-utility/create-a-disk-image-dskutl11888/mac;
- Mac User Guide, "Protect data on your Mac with FileVault", https://support.apple.com/guide/mac-help/protect-data-on-your-mac-with-filevault-mh11785/mac;
- Microsoft Support, "Device Encryption in Windows", https://support.microsoft.com/en-us/windows/device-encryption-in-windows-cf7e2b6f-3e70-4882-9532-18633605b7df.

- **AirDrop (iOS 27):** Wi-Fi and Bluetooth on, within 30 feet (10 meters). iPhone: Control Center › touch and hold the top-left group › AirDrop › Contacts Only or Everyone for 10 Minutes. Send: open the item › Share (or the AirDrop button, depending on the app) › AirDrop › the recipient; enter the AirDrop code if asked. "Items sent between devices signed in to the same Apple Account are accepted and saved automatically." On a Mac: Control Center › AirDrop › the arrow › Contacts Only or Everyone; "Some items are saved automatically to the Downloads folder." Received on iPhone: most items are saved in the app they were sent from; some appear in Files.
- **Mac import (120267):** connect with a cable; click Allow if the Mac asks to let the accessory connect; on the iPhone tap Trust; Photos › select the device in the sidebar if the Import screen doesn't appear. The page also names AirDrop and Image Capture ("import directly to a folder").
- **Image Capture:** select the iPhone under Devices › select items › Import To pop-up › a folder or Other › **Download** or **Download All** (not "Import"). Action button: "Keep originals" / "Delete after import", depending on the device. Locked Hidden album items aren't imported with macOS 15.4 or later.
- **Windows (120267):** Apple Devices app from the Microsoft Store › connect › unlock › Trust or Allow › then Microsoft's guidance for the Windows Photos app. With iCloud Photos on, "download the original, full resolution versions of your photos to your iPhone or iPad before you import to your PC." Microsoft's own iPhone import page returned 404 today; don't name its buttons.
- **File sharing (119585, 120402):** Finder › select the device › Files tab; "If there's no Files section, none of your device's apps support file sharing"; drag files to a folder. Apple Devices on Windows: Files › the app › select in the Documents list › Save › choose a folder › Save.
- **USB drives and SD cards:** connectors include the Lightning to USB (3) Camera Adapter and USB-C or Lightning SD card readers. Format: a single data partition, APFS, APFS (encrypted), macOS Extended (HFS+), exFAT, FAT32 or FAT. Hard drives may need power: a powered USB hub for USB-C iPhones, the Lightning to USB 3 Camera Adapter with a power adapter for Lightning. In Files: Browse › Locations › the drive. The page describes no separate eject step.
- **Files (iOS 27):** delete: touch and hold a file › Delete. Copy and Move steps and the Files Recently Deleted retention were **not** verified (the fetcher couldn't reach that part of the page); don't name those buttons or a retention period.
- **Encrypted disk image:** Disk Utility › File › New Image › Blank Image › name, size, Format › Encryption pop-up › password › Save. "If you forget this password, you won't be able to open the disk image and view any of the files." The page doesn't name the AES options.
- **FileVault:** System Settings › Privacy & Security › FileVault; it keeps "someone from decrypting or getting access to your data without entering your login password."
- **Windows device encryption:** Windows 10 and 11; Settings › Privacy & security › Device encryption. On by default when signed in with a Microsoft account or a work or school account, not with a local account. BitLocker management needs Pro, Enterprise or Education.

### Hiding and locking files: Files, Preview, Pages, Numbers, Search (iOS 27)

Sources, checked 2026-12-21 (the iPhone User Guide pages read through the fetcher past the table of contents; steps quoted, icons shown as button names):
- iPhone User Guide, "Lock PDFs in Preview on iPhone" (iOS 27), https://support.apple.com/guide/iphone/lock-pdfs-iphe85f2ea31/27/ios/27;
- MacMost, "10 Tips For Using the Preview App On Your iPhone" (2025-11-26), https://macmost.com/10-tips-for-using-the-preview-app-on-your-iphone.html;
- Pages User Guide for iPhone, "Password-protect a Pages document", https://support.apple.com/guide/pages-iphone/tanca246d3ac/ios;
- Numbers User Guide for iPhone, "Password-protect a spreadsheet", https://support.apple.com/guide/numbers-iphone/tan42502bf11/ios;
- Apple Support, "Find files on your iPhone, iPad, or Apple Vision Pro" (published 2026-12-21), https://support.apple.com/102570;
- Apple Support, "Where to find downloads on your iPhone or iPad" (published 2025-12-17), https://support.apple.com/102440;
- iPhone User Guide (iOS 27): "Organize files and folders" (iphab82e0798), "Modify files and folders" (iphc61044c11), "Find and view files and folders" (iphe4bff8827), "Set up iCloud Drive" (iphbbcf8827d), "Search on iPhone" (iph3c511548).

- **No per-file or per-folder lock:** Apple's iOS 27 Files pages describe tags, colors and icons (Customize Folder & Tags), Favorite, Copy, Move, Compress, Duplicate and Delete, but no lock or hide for a file or folder. The Files app itself can be locked (it isn't on the Personal Safety guide's can't-lock list) but not hidden (it came with the iPhone).
- **Lock a PDF in Preview (iOS 27):** Preview app › open a PDF › Actions Menu button next to the file name › Lock › same password in Password and Verify (Require Password turns on automatically) › Done (or Close to cancel). "Important": to keep a copy that isn't password-protected, Actions Menu › Duplicate › choose a location › Save. Intro: lock a PDF "to prevent others from editing or deleting your work". The page covers PDFs only, and doesn't describe unlocking, changing the password, or recovery. MacMost: recipients "will need the password as well to open the file." **Not confirmed on an Apple page:** that the lock is an open password in other apps (MacMost only).
- **Pages (iPhone):** More › Document Options › Set Password › Done. Change: More › Document Options › Change Password; remove: turn off Require Password, type the old password, Done. "Adding a password encrypts the file." No way to recover a forgotten password. A new password applies to that version and later. Shared file: stop sharing, add the password, share again. Face ID or Touch ID can open protected documents (Settings › Face ID & Passcode › Other Apps).
- **Numbers (iPhone):** More › Set Password › Done (no "Spreadsheet Options" step). Change Password; remove by turning off Require Password and typing the old password. "Adding a password to a spreadsheet encrypts the file." "There's no way to recover your password if you forget it."
- **Locations (102570):** On My [device] "for files saved locally on your device"; iCloud Drive for files, folders and downloads "that sync across your devices", including Pages, Numbers and Keynote documents; third-party services such as Box, Dropbox and OneDrive.
- **Downloads (102440 and the iOS 27 guide):** downloaded files are in the Downloads folder in iCloud Drive; Browse › Downloads, or tap iCloud Drive if it isn't listed. Changing Safari's download location (Settings › Apps › Safari › Downloads in third-party guides) was **not** verified on an Apple page.
- **Select several files:** More › Select › choose items › an option at the bottom (Share, Move or Delete).
- **Browse screen:** Browse › More › Edit (or Edit Sidebar); turn a location off to hide it; Remove button for tags or Favorites.
- **Recents:** Browse › Recents. No Apple page describes clearing Recents or removing one item; Apple Community answers (2020–2023) say it can't be done.
- **iCloud Drive (iOS 27):** Settings › [your name] › iCloud › Drive › Sync this iPhone. Which apps save to iCloud: Settings › [your name] › iCloud › Saved to iCloud › See All.
- **Search (iOS 27):** Settings › Search › scroll › tap an app › Show App in Search on or off. The page doesn't mention "Show Content in Search". Location-Based Suggestions: Settings › Privacy & Security › Location Services › System Services › Suggestions & Search.
- **Not verified:** whether the file picker other apps open is locked when the Files app is locked; whether Show App in Search off also removes file contents from Search; the Files Recently Deleted location and its retention period.

## Deleting an app (iOS 27)

Source: Apple iPhone User Guide, "Remove or delete apps from iPhone", https://support.apple.com/guide/iphone/remove-or-delete-apps-iph248b543ca/27/ios/27, checked 2026-12-08.

- **Delete:** touch and hold the app on the Home Screen or in App Library, tap Remove App, then Delete App, then Delete to confirm.
- Deleting an app "removes it and its data from your iPhone." Data the app stored in iCloud "isn't deleted when you delete the app."
- Some built-in apps can be removed from the Home Screen but can't be deleted. The iOS 27 page doesn't mention offloading; don't cite it for that.

## Cancelling an App Store subscription

Source: Apple Support, "Cancel a subscription from Apple" (published 2026-09-29), https://support.apple.com/en-us/118428, checked 2026-12-19 (read as a summary through the fetcher).

- **On iPhone:** open Settings › tap your name › Subscriptions › tap the subscription › Cancel Subscription (you may need to scroll). No Cancel button, or an expiration message in red, means it's already cancelled.
- **Free trial:** "cancel it at least 24 hours before the trial ends."
- **Not verified:** whether access continues to the end of the billing period; the page summary didn't say.

## Missing, offloaded and deleted apps; iCloud Backup retention

Sources, checked 2026-12-12:
- Apple Support, "If you can't find an app on the Home Screen on your iPhone" (published September 14, 2026), https://support.apple.com/en-us/120630;
- Apple Support, "How to check the storage on your iPhone and iPad" (published October 13, 2026), https://support.apple.com/108429;
- Apple Platform Deployment, "iCloud Backup for unmanaged iPhone and iPad devices" (published October 22, 2025), https://support.apple.com/guide/platform-support/unmanaged-iphone-ipad-icloud-backup-sup77a8281a3/web;
- Apple iCloud User Guide, "Manage your iCloud backups", https://support.apple.com/guide/icloud/mm122d3ef202/icloud;
- Apple Support, "How to recover deleted photos on your iPhone, iPad, Mac, or Apple Vision Pro" (published September 15, 2025), https://support.apple.com/124460;
- Apple Support, "Restore your iPhone, iPad, or iPod touch from a backup" (published October 12, 2026), https://support.apple.com/en-us/118105.

- **Find a missing app (120630):** Search: swipe down from the middle of the Home Screen and type the name. App Library: swipe left past all Home Screen pages; touch and hold an app and drag it to a page, then Done. Hidden folder: bottom of App Library, unlock with Face ID, Touch ID or the passcode; hidden apps don't appear on the Home Screen, in App Library or in Search; Settings › Apps › Hidden Apps lists them. If Search doesn't find it, "you may need to download it again."
- **Offload vs delete (108429):** Settings › General › [device] Storage › tap an app. Offload "frees up storage used by the app, but keeps its documents and data." Delete "removes the app and its related data." "Offload Unused Apps" appears only as a recommendation in iPhone Storage (image caption). The page doesn't name a Reinstall App button or describe the offloaded icon; don't claim either.
- **iCloud Backup:** automatic backups need Back Up This [device] on, power, Wi-Fi and a locked screen. "If you turn off iCloud Backup for a device, any backups stored in iCloud are kept for 180 days before being deleted." Backups: Settings › [your name] › iCloud › Storage or Manage Account Storage › Backups › the device; the iCloud guide gives Settings › [your name] › iCloud › iCloud Backup. Apple doesn't say whether older backups of the same device are kept.
- **Restore (118105):** the restore screens show "the date and size of each backup". Computer: Finder on a Mac, the Apple Devices app on a PC, Restore Backup, enter the password for an encrypted backup. The page doesn't mention iTunes.
- **Photos Recently Deleted (124460):** 30 days; also at iCloud.com › Photos › Recently Deleted in the sidebar › Recover.

## When an app won't open (iOS 27)

Sources, checked 2026-12-13:
- Apple Support, "If an app on your iPhone or iPad stops responding, closes unexpectedly, or won't open" (published March 24, 2026), https://support.apple.com/en-us/119876;
- iPhone User Guide, "Quit and reopen an app on iPhone", https://support.apple.com/guide/iphone/quit-and-reopen-an-app-iph83bfec492/ios (its step links point to `/27/ios/27`);
- iPhone User Guide, "Turn iPhone on or off", https://support.apple.com/guide/iphone/turn-iphone-on-or-off-iph841379c3d/ios;
- Apple Support, "How to manually update apps from the App Store" (published September 14, 2026), https://support.apple.com/102629;
- iPhone User Guide, "Update iOS on iPhone", https://support.apple.com/guide/iphone/update-ios-iph3e504502/ios;
- Apple Support, "How to contact an app developer" (published September 14, 2026), https://support.apple.com/en-us/HT207959;
- Apple Developer, Technical Q&A QA1971 (updated 2017-10-30), https://developer.apple.com/library/archive/qa/qa1971/_index.html.

- **Apple's order (119876):** close and reopen the app; restart the device; check for app updates (App Store › profile › App Updates), then update iOS; delete the app and redownload it, with the warning that you "might lose data that was stored in the app"; then contact the developer for an App Store app, or request a refund for a recent purchase you no longer want. For vault apps, never repeat the delete step as advice.
- **Quit:** "open the App Switcher, swipe right to find the app, then swipe up on the app." Reopen from the Home Screen or App Library. "If the app is still unresponsive after quitting and reopening, try restarting your iPhone."
- **Turn off:** Face ID (and iPhone Duo) models: press and hold the side button and either volume button until the sliders appear, drag the slider. iPhone SE: press and hold the side button, drag the slider. Or Settings › General › Shut Down. **Turn on:** press and hold the side button until the Apple logo appears. "If turning it off and on doesn't fix the issue, try forcing it to restart" (links to a separate page, not checked).
- **Update apps (102629):** App Store › My Account button or your photo › App Updates › Update (or Update All). Automatic: Settings › Apps › App Store › App Updates.
- **Update iOS:** Settings › General › Software Update › Download and Install. The screen shows the installed iOS version. Automatic Updates is on the same screen.
- **Contact a developer (HT207959):** App Store › search and tap the app (or My Account › Apps › My Apps › Not on this [device]) › Ratings & Reviews › App Support. If it's missing, sign in with the right Apple Account. Not confirmed on an Apple page: a "Developer Website" link; don't bold it.
- **iOS 11 and 32-bit apps (QA1971, 2017):** "all 32-bit apps previously installed on a user's device will not launch"; the "needs to update it to work with iOS 11" message means the app "does not fully support 64-bit devices." MacRumors (2017-09-18) adds that such apps left App Store search and couldn't be reinstalled from past purchases.
- **Not verified:** that an app removed from the App Store today can't be downloaded again (only forum reports and the 2017 32-bit case); say "may not". Apple's page for viewing crash logs on iPhone (Analytics Data) wasn't found; don't give that path.

## Passcode attempts, Erase Data, signs of attempts, and decoy or duress codes

Sources, checked 2026-12-13:
- Apple Platform Security, "Passcodes and passwords", https://support.apple.com/guide/security/sec20230a10d/web;
- iPhone User Guide, "Set a passcode on iPhone", https://support.apple.com/guide/iphone/set-a-passcode-iph14a867ae/ios;
- Apple Support, "How to check the storage on your iPhone and iPad" (published October 13, 2026), https://support.apple.com/108429;
- GrapheneOS, "Features" › Duress PIN/Password, https://grapheneos.org/features;
- VeraCrypt documentation, "Hidden Volume" and "Security Requirements and Precautions Pertaining to Hidden Volumes", https://veracrypt.io/en/Hidden%20Volume.html and https://veracrypt.io/en/Security%20Requirements%20for%20Hidden%20Volumes.html.

- **Erase Data (Platform Security):** with it on, all content and settings are erased after 10 consecutive incorrect passcode attempts; repeated attempts with the same wrong passcode don't count toward the limit. Lock Screen delays on iPhone and iPad: none for attempts 1–3, then 1 min (4), 5 min (5), 15 min (6), 1 h (7), 3 h (8), 8 h (9); at 10 or more the device is locked until it connects to a Mac or PC.
- **Re-checked 2026-12-16** (Platform Security page dated December 19, 2024): same delays (1 min from the fourth wrong passcode, up to 8 h at the ninth, locked at 10); "Consecutive attempts of the same incorrect passcode don't count toward the limit"; restarting doesn't reset an active delay (fetcher's paraphrase, not a quote: check).
- **iPhone Unavailable screen (Apple Support 105090, published August 11, 2026):** the screen is "[Device] Unavailable" (iPhone Unavailable), then Security Lockout. iOS 17 and later offer **Forgot Passcode?** there (iOS 15.2–16: **Erase [Device]**); the reset asks for the Apple Account password and erases the device. Needs Find My on and a network connection. Apple gives no attempt count for when the screen appears; tying it to the fourth attempt comes from the Platform Security delay table.
- **When Face ID needs the passcode (Apple Support 102381, "About Face ID advanced technology", published September 18, 2026):** just turned on or restarted; not unlocked for more than 48 hours; passcode not used in 6.5 days and Face ID not in the last 4 hours; a remote lock command; five unsuccessful attempts to match a face; Power off or Emergency SOS started by holding a volume button and the side button for 2 seconds.
- **Screen Time Pickups (iPhone User Guide, "Set up Screen Time for yourself on iPhone", marked iOS 27):** Settings › Screen Time › Daily Average › Week or Day, then scroll down to the report of Pickups and Notifications ("how many times you picked up your devices"). Counts pickups, not unlocks. Not device-checked: the older path "See All App & Website Activity" appears in iOS 18-era pages and third-party guides.
- **Apple Account sign-in request (Apple Support 102606, published December 18, 2025):** the notification on a trusted device "might include a map of the approximate location of the sign-in attempt"; Allow shows the verification code. The page gives no advice for a request you didn't start.
- **No decoy or duress passcode on iPhone:** neither Apple page describes a second or duress device passcode. State it as "Apple's documentation describes no second or duress passcode", not as a feature Apple has ruled out.
- **iPhone Storage (108429):** Settings › General › [device] Storage lists apps with the storage each uses; tap one for more. The device view doesn't split "Documents & Data"; don't claim that label on iPhone.
- **GrapheneOS duress PIN/password:** wipes the device (and installed eSIMs) when entered where device credentials are requested; "cannot be interrupted"; both a duress PIN and a duress password are needed to turn it on.
- **VeraCrypt hidden volume:** "no part of the (unmounted) hidden volume can be distinguished from random data" when the precautions are followed. Its precautions page lists ways deniability fails: an adversary who sees the volume at several points in time can tell which sectors change, and a decoy system that is rarely used invites the inference that a hidden one exists.

### Signs someone unlocked an iPhone: Face ID, Touch ID, Screen Time, Photos Utilities, device list (checked 2026-12-23)

Sources:
- iPhone User Guide, "Set up Face ID on iPhone" (links marked /ios/27), https://support.apple.com/guide/iphone/set-up-face-id-iph6d162927a/ios;
- Apple Personal Safety User Guide, "Secure your iPhone or iPad with Face ID" (October 2025), https://support.apple.com/guide/personal-safety/ips037f76104/web;
- Apple Personal Safety User Guide, "Manage Touch ID fingerprints" (October 2025), https://support.apple.com/guide/personal-safety/ipseededc3a8/web;
- Apple Personal Safety User Guide, "Checklist 1: Limit device and account access" (October 2024), https://support.apple.com/guide/personal-safety/ipsb8deced49/web;
- Apple Support 102649, "Review devices signed in to your Apple Account" (published September 14, 2026), https://support.apple.com/en-us/102649;
- iPhone User Guide, "Find receipts, QR codes, recently edited photos, and more on iPhone" (iOS 27), https://support.apple.com/guide/iphone/iph995007f21/ios;
- iPhone User Guide, "Set up Screen Time for yourself on iPhone" (iOS 27), https://support.apple.com/guide/iphone/set-up-screen-time-for-yourself-iphbfa595995/ios.

- **No unlock history:** none of these pages describes a record of when an iPhone was unlocked or by whom. State it as "Apple documents no unlock history".
- **Alternate appearance:** Settings › Face ID & Passcode › Set Up an Alternate Appearance (iOS 27 guide). Personal Safety: if there's an alternate appearance you don't want, or someone may have added one without permission, "reset Face ID and then set it up again": Settings › Face ID & Passcode › Reset Face ID. Not found on Apple's pages: a way to see whose face is enrolled, a per-appearance delete, or a limit on appearances (forums say one alternate; don't state it).
- **Touch ID:** Settings › Touch ID & Passcode; place a finger on the Home button to identify your print if they're unnamed; tap a fingerprint › Delete Fingerprint. Apple suggests naming prints. Same page: "consider potential impacts to your safety" before changing or deleting.
- **Checklist 1 (Personal Safety):** change the device passcode; review devices signed in to your Apple Account; "Check your devices for an unexpected Face ID or Touch ID fingerprint"; review installed apps; look for an unknown MDM configuration profile. Its device-list path "Settings › [your name] › Devices" is the October 2024 wording; 102649 (September 2026) says tap [your name], then scroll down to the list of devices, tap one › Remove from Account.
- **Photos Utilities (iOS 27):** Photos › Collections › scroll down › Utilities › a collection. Apple: "you can revisit photos that you captured, or recently edited, saved, or shared"; Hidden and Recently Deleted are locked by default. The article as fetched names no "Recently Viewed" collection (iOS 18 coverage did); not device-checked, so don't name the individual collections in bold.
- **Screen Time history:** Settings › Screen Time › Daily Average › Week or Day; the summary includes most used apps and how often you pick up your devices; "swipe left and right on your summaries to view your history". No per-hour or first-pickup detail on the iOS 27 page.
- **iPhone Storage "Last Used" date:** only third-party guides describe it; Apple's 108429 doesn't. Left out.

## AES cryptanalysis (published attacks)

Checked 2026-12-10. IACR ePrint and Springer return 403 or a login redirect to the fetcher, so the ePrint figures are confirmed from search-result abstracts plus at least one fetched secondary source each. A person should open the ePrint links once.

- **Biclique, 2011.** Bogdanov, Khovratovich, Rechberger, "Biclique Cryptanalysis of the Full AES" (ASIACRYPT 2011, https://eprint.iacr.org/2011/449): the first key recovery on full AES faster than brute force, about 2^126.1 (AES-128), 2^189.7 (AES-192), 2^254.4 (AES-256). Single-key, not related-key. 1Password (https://1password.com/blog/aes-encryption-isnt-cracked, 2011-08-18) calls it impractical: a tiny gain and an enormous amount of stored data. Later refinements (Tao and Wu 2015, ePrint 2014/932) are slightly lower again; we cite only the 2011 figure.
- **Related-key, 2009.** Biryukov, Khovratovich, "Related-key Cryptanalysis of the Full AES-192 and AES-256" (ASIACRYPT 2009, https://eprint.iacr.org/2009/317): AES-256 key recovery for all keys with 2^99.5 time and data, a related-key boomerang attack. We don't state the number of related keys (unconfirmed).
- **Reduced rounds, 2009.** Biryukov, Dunkelman, Keller, Khovratovich, Shamir (Microsoft Research talk page, https://www.microsoft.com/en-us/research/?p=184568): 9-round AES-256 with two related keys in about 2^39 time; 10 rounds about 2^45 (related subkeys). Schneier (https://www.schneier.com/blog/archives/2009/07/another_new_aes.html, 2009-07-30) adds 11 rounds at about 2^70, says the weakness is the AES-256 key schedule and doesn't affect AES-128, and says "there is no reason to scrap AES in favor of another algorithm."
- **Cache timing, 2005.** Osvik, Shamir, Tromer, "Cache Attacks and Countermeasures: the Case of AES" (CT-RSA 2006; ePrint 2005/271), page https://cs-people.bu.edu/tromer/cache/: full dm-crypt key after 800 writes, 65 ms; the attacker runs an unprivileged process on the same processor.
- **Electromagnetic, 2017.** Fox-IT, reported by The Register (https://www.theregister.com/2017/06/23/aes_256_cracked_50_seconds_200_kit/, 2017-06-23): AES-256 key from a SmartFusion2 board's emissions, parts under €200, about 50 s at 30 cm and about 5 min at 1 m, lab conditions. Fox-IT's own PDF URL returned 404.
- **AI-found weaknesses, December 2026 (checked 2026-12-30).** Anthropic and OpenAI joint statement, 2026-12-05 (https://www.anthropic.com/news/joint-statement-cryptography; same text at https://openai.com/index/joint-statement-recent-advances-cryptography/): researchers at each company, testing unreleased models, separately found weaknesses in the underlying math of some internet cryptography; reported to the US government (which referred to them in its 2026-12-02 announcement); "These findings do not affect NIST's post-quantum standards and they aren't an immediate threat to the public."; methods and timelines not published; own migration brought forward "from several years out to the first half of 2027"; post-quantum algorithms "rely on different math principles that do not share the same weaknesses". **Names no algorithm** and doesn't mention AES. The New York Times (2026-12-07, read via The Block's summary, https://www.theblock.co/news/web3/2026-12-08-anthropic-openai-weakness-elliptic-curve-cryptography-nyt-451185) reported, from anonymous sources, that the findings involve elliptic-curve cryptography; sources disagreed on practicality; one said only a "weaker version"; no curve named; neither company confirmed. Don't name a curve (P-256 and secp256k1 are speculation in secondary coverage).
- **CNSA 2.0 keeps AES-256.** IETF draft-becker-cnsa2-tls-profile-06 (2026-10-30, authors at NSA-CCSS, https://www.ietf.org/archive/id/draft-becker-cnsa2-tls-profile-06.html): "ML-DSA-87 and ML-KEM-1024 together with SHA-384, SHA-512, AES-256, LMS, and XMSS comprise the CNSA Suite 2.0"; the TLS profile's only symmetric cipher is AES-256-GCM. NSA's own CNSA 2.0 PDFs on media.defense.gov return 403 to the fetcher.
- **X-Wing's security claim.** IETF draft-connolly-cfrg-xwing-kem (version 11, 2026-09-23, https://datatracker.ietf.org/doc/draft-connolly-cfrg-xwing-kem/), section 6: "Informally, X-Wing is secure if SHA3 is secure, and either X25519 is secure, or ML-KEM-768 is secure."
- **AES-GCM IVs.** MDN AesGcmParams: the IV "must be unique for every encryption operation carried out with a given key", "never reuse an IV with the same key". MDN doesn't describe the consequences; don't state them from this source.

## Mac Photos

Source: Apple Personal Safety User Guide, "Hide photos and videos on Apple devices",
https://support.apple.com/guide/personal-safety/hide-photos-and-videos-ipsb4de8251c/web, checked 2026-12-05.

- On Mac, "By default, the Hidden album is locked and hidden from view." Show it with View › Show Hidden Photo Album.

## Uploading photos from Safari on iPhone

Sources, checked 2026-12-05:
- WebKit bugs 207088, 257534 and 263192 on bugs.webkit.org (comments by Apple WebKit engineers);
- Apple WWDC23 session 10107, "Embed the Photos Picker in your app", at 11:28.

- **Since iOS 16.4:** photos uploaded from the library keep their other EXIF data, such as date and camera settings, while location is removed (reporter testing, bugs 207088 and 257534).
- **Since iOS 17:** the photo picker has an Options menu that lets the person choose whether location is shared (WebKit engineer, bug 257534).
  - For apps using the system picker, Apple says all metadata is included by default and people can choose to remove location (WWDC23 10107).
  - The menu isn't offered to apps with full photo-library access, which can read everything.
- **Photos taken with the camera from a web page** are converted to JPEG and lose their location. Bug 263192 was reopened in 2023, and an Apple engineer says WebKit is involved.
- **What we tell readers:** what a website receives depends on the picker's Options. Never promise that a website will or won't receive location.

## HEIF/HEVC on iPhone (HEIC to JPG converter)

Source: Apple Support, "Using HEIF or HEVC media on Apple devices", https://support.apple.com/en-us/116944 (published 2025-12-05), checked 2026-12-13.

- **Shoot JPEG:** Settings › Camera › Formats › Most Compatible. "All new photos and videos will now use JPEG or H.264 format." High Efficiency switches back. Only on devices that can capture HEIF/HEVC.
- **Importing over USB** into Photos, Image Capture or a PC, media "might be converted to JPEG or H.264". To avoid it: Settings › Apps › Photos › Keep Originals. The page doesn't name an "Automatic" option; don't describe one.
- **Sharing** by AirDrop, Messages or email to a device without HEIF support: media "might automatically be shared in a more compatible format". Say "might", not "will". iCloud Photos keeps the original format.

## Wi-Fi QR codes and iPhone

Source: iPhone User Guide, "Scan a QR code with your iPhone camera", https://support.apple.com/guide/iphone/scan-a-qr-code-iphe8bda8762/ios, checked 2026-12-13 (read partly as a summary).

- Steps: open Camera, position the code in the frame, tap what appears on screen. The page doesn't mention Wi-Fi, so the site only says "point your camera at the code, then tap the prompt". The Passwords app's Wi-Fi QR code feature was not verified; don't mention it.

## iCloud Private Relay (browser privacy test)

Source: Apple Support, "About iCloud Private Relay", https://support.apple.com/en-us/102602, checked 2026-12-13.

- Part of iCloud+; for browsing in Safari "no single party — not even Apple — can see both who you are and what sites you're visiting." Some sites may need extra steps to sign in. Not available in all countries or regions.
- Apple's "Advanced Tracking and Fingerprinting Protection" wording and defaults were not verified; the site doesn't name the setting.
