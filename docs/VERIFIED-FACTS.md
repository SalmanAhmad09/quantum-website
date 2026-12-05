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

## Location in photos

Source: Apple Personal Safety User Guide, "Manage location metadata in Photos" (published September 2026),
https://support.apple.com/guide/personal-safety/manage-location-metadata-in-photos-ips0d7a5df82/web, checked 2026-12-05.

- **How photos get a location:** when Location Services is on for Camera, each photo and video has its coordinates embedded. People you share it with "may be able to access the location metadata and learn where it was taken."
- **See it on iPhone:** open the photo, then swipe up or tap the Info button. Collections › Map (below Pinned) shows only photos that have location data.
- **Remove it from one photo:** open the photo, tap the More button, tap Adjust Info › Adjust Location › No Location.
- **Remove it on Mac:** Image › Location › Hide Location (or Revert to Original Location).
- **Stop tagging new photos:** Settings › Privacy & Security › Location Services › Camera › Never.
- **Share without location:** in the share sheet tap Options and turn off Location. "Location Not Included" shows above the Options button.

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
