/**
 * iPhone Privacy Checkup: the checklist behind /tools/iphone-privacy-checkup/.
 *
 * Every step was checked against Apple's own documentation for iOS 27.2 on 2026-12-05 and is logged in
 * docs/VERIFIED-FACTS.md. When IOS.current in src/config/site.ts moves on, re-check each step against the
 * linked Apple pages, then update CHECKED_ON and CHECKED_DATE. They are deliberately not tied to IOS.current:
 * the page should only claim the version the steps were actually checked on.
 *
 * Text uses a tiny markup, turned into tokens at build time, so no HTML is ever injected:
 * - **bold** for the name of a control,
 * - {{Settings > A > B}} for a settings path (shown with the <Path> component),
 * - [text](/path/) for a link to a page on this site.
 *
 * Answers are stored only in the visitor's browser, under STORAGE_KEY.
 */

export const CHECKED_ON = '27.2';
export const CHECKED_DATE = '2026-12-05';
export const STORAGE_KEY = 'quantum-privacy-checkup';

export type GroupId = 'lock' | 'photos' | 'accounts';

export interface Group {
  id: GroupId;
  title: string;
  blurb: string;
}

export interface Source {
  title: string;
  url: string;
  publisher: string;
}

export interface Check {
  /** Stable id: used in the page anchor (#check-<id>) and in saved answers, so never rename one. */
  id: string;
  group: GroupId;
  title: string;
  /** A few words for the summary map. */
  short: string;
  /** Finishes the sentence "Protects against …". Plain text. */
  protects: string;
  steps: string[];
  note?: string;
  sources: Source[];
}

export const GROUPS: Group[] = [
  { id: 'lock', title: 'Lock the iPhone', blurb: 'Who can get into your iPhone, and what shows before they do.' },
  { id: 'photos', title: 'Protect your photos', blurb: 'Where your private photos are, and who else can see them.' },
  { id: 'accounts', title: 'Protect your accounts', blurb: 'Your iCloud data, the people you share with, and what apps can reach.' },
];

const GUIDE = 'iPhone User Guide';
const SUPPORT = 'Apple Support';
const SAFETY = 'Apple Personal Safety User Guide';

const S = {
  passcode: { title: 'Set a passcode on iPhone', url: 'https://support.apple.com/guide/iphone/set-a-passcode-iph14a867ae/ios', publisher: GUIDE },
  stolen: { title: 'About Stolen Device Protection for iPhone', url: 'https://support.apple.com/en-us/120340', publisher: SUPPORT },
  notifications: { title: 'Change notification settings on iPhone', url: 'https://support.apple.com/guide/iphone/change-notification-settings-iph7c3d96bab/ios', publisher: GUIDE },
  hide: { title: 'Delete or hide photos and videos on iPhone', url: 'https://support.apple.com/guide/iphone/delete-or-hide-photos-and-videos-iphb4defbde9/ios', publisher: GUIDE },
  lockApp: { title: 'Lock or hide an app on iPhone', url: 'https://support.apple.com/guide/iphone/lock-or-hide-an-app-iph00f208d05/ios', publisher: GUIDE },
  sharedLibrary: { title: 'Add content to an iCloud Shared Photo Library on iPhone', url: 'https://support.apple.com/guide/iphone/add-content-to-an-icloud-shared-photo-library-iphc6c5d25ce/ios', publisher: GUIDE },
  location: { title: 'Manage location metadata in Photos', url: 'https://support.apple.com/guide/personal-safety/manage-location-metadata-in-photos-ips0d7a5df82/web', publisher: SAFETY },
  guidedAccess: { title: 'Use Guided Access on iPhone or iPad', url: 'https://support.apple.com/en-us/111795', publisher: SUPPORT },
  guidedAccessGuide: { title: 'Lock iPhone to one app with Guided Access', url: 'https://support.apple.com/guide/iphone/lock-iphone-to-one-app-iph7fad0d10/ios', publisher: GUIDE },
  adp: { title: 'How to turn on Advanced Data Protection for iCloud', url: 'https://support.apple.com/en-us/108756', publisher: SUPPORT },
  safetyCheck: { title: 'Manage information sharing with Safety Check on iPhone', url: 'https://support.apple.com/guide/iphone/manage-information-sharing-with-safety-check-iph42f0b2d53/ios', publisher: GUIDE },
  safetyCheckGuide: { title: 'Safety Check for an iPhone with iOS 16 or later', url: 'https://support.apple.com/guide/personal-safety/safety-check-iphone-ios-16-ips2aad835e1/web', publisher: SAFETY },
  privacyReport: { title: 'About App Privacy Report', url: 'https://support.apple.com/en-us/102188', publisher: SUPPORT },
  appAccess: { title: 'Control access to information in apps on iPhone', url: 'https://support.apple.com/guide/iphone/control-access-to-information-in-apps-iph251e92810/ios', publisher: GUIDE },
} satisfies Record<string, Source>;

export const CHECKS: Check[] = [
  // ---- Lock the iPhone ----
  {
    id: 'passcode',
    group: 'lock',
    title: 'Use a longer passcode',
    short: 'Passcode',
    protects: 'someone guessing a short or obvious code.',
    steps: [
      'Go to {{Settings > Face ID & Passcode}} (or **Touch ID & Passcode**) and enter your passcode.',
      'Tap **Change Passcode** (or **Turn Passcode On**) and follow the prompts.',
      'When you’re asked for a new passcode, tap **Passcode Options** and choose **Custom Alphanumeric Code** or **Custom Numeric Code**. Apple calls these the most secure options.',
    ],
    note: 'While you’re there, set a short **Auto-Lock** time in {{Settings > Display & Brightness}}. To see how long different codes take to guess, try our [crack-time calculator](/tools/encryption-crack-time/).',
    sources: [S.passcode],
  },
  {
    id: 'stolen-device',
    group: 'lock',
    title: 'Turn on Stolen Device Protection',
    short: 'Stolen Device Protection',
    protects: 'a thief who has seen your passcode and then takes your iPhone.',
    steps: [
      'Go to {{Settings > Face ID & Passcode}} (or **Touch ID & Passcode**) and enter your passcode.',
      'Tap **Stolen Device Protection**, then turn it on.',
      'For the most protection, choose **Always** under **Require Security Delay**.',
    ],
    note: 'Apple says it might already be on. It needs two-factor authentication, Face ID or Touch ID, Find My and Significant Locations, and it only helps if it’s on before your iPhone goes missing. Away from familiar places, or everywhere with **Always**, opening a locked app, using saved passwords and erasing the iPhone take Face ID or Touch ID, with no passcode fallback.',
    sources: [S.stolen],
  },
  {
    id: 'previews',
    group: 'lock',
    title: 'Hide message previews on the Lock Screen',
    short: 'Lock Screen previews',
    protects: 'anyone near your locked iPhone reading your messages and emails.',
    steps: [
      'Go to {{Settings > Notifications}}.',
      'Tap **Show Previews** and choose **When Unlocked** or **Never**.',
      'To change one app only, tap it below **Notification Style**, then tap **Show Previews**, if it’s there.',
    ],
    note: 'Previews can show text from Messages and Mail, and the details of calendar invitations.',
    sources: [S.notifications],
  },

  // ---- Protect your photos ----
  {
    id: 'hidden-album',
    group: 'photos',
    title: 'Keep the Hidden album locked and out of sight',
    short: 'Hidden album',
    protects: 'someone scrolling through Photos on your unlocked iPhone and finding your hidden photos.',
    steps: [
      'Go to {{Settings > Apps > Photos}}.',
      'Check that **Use Face ID** (or **Use Touch ID** or **Use Passcode**) is on. It locks the Hidden and Recently Deleted collections, and it’s on by default.',
      'Turn off **Show Hidden Album**, so the Hidden collection no longer shows in Photos.',
      'To hide a photo, open it, tap the More button, then tap **Hide**.',
    ],
    note: 'The lock opens with your iPhone’s Face ID, Touch ID or passcode. With iCloud Photos on, a photo you hide is hidden on all your devices, not removed from them.',
    sources: [S.hide],
  },
  {
    id: 'lock-apps',
    group: 'photos',
    title: 'Lock the Photos app',
    short: 'Photos app lock',
    protects: 'someone opening Photos while they’re holding your unlocked iPhone.',
    steps: [
      'On the Home Screen, touch and hold **Photos** until the quick actions menu opens.',
      'Tap **Require Face ID** (or **Require Touch ID** or **Require Passcode**), then tap it again to confirm.',
      'Do the same for any other app that holds private photos or messages.',
    ],
    note: 'Apps you installed can also be hidden: choose **Hide and Require Face ID**, and they move to a Hidden folder at the bottom of the App Library. Apps that came with your iPhone, like Photos, can be locked but not hidden. The lock is set on each device; it doesn’t sync through iCloud.',
    sources: [S.lockApp],
  },
  {
    id: 'shared-library',
    group: 'photos',
    title: 'Keep the Camera out of your Shared Library',
    short: 'Shared Library',
    protects: 'new photos going straight into a library other people can see.',
    steps: [
      'If you use an iCloud Shared Photo Library, go to {{Settings > Apps > Photos > Shared Library}}.',
      'Tap **Sharing from Camera** and turn it off.',
      'To take back a photo you added, open it, tap the More button, then tap **Move to Personal Library**.',
    ],
    note: 'Everyone in a Shared Library can see what’s in it, including photos hidden there. Read [how to keep photos out of a Shared Library](/guides/hide-photos-from-shared-library/).',
    sources: [S.sharedLibrary],
  },
  {
    id: 'location',
    group: 'photos',
    title: 'Stop tagging photos with your location',
    short: 'Photo location',
    protects: 'a photo you share giving away where it was taken, such as your home.',
    steps: [
      'Go to {{Settings > Privacy & Security > Location Services > Camera}} and choose **Never**.',
      'When you share a photo, tap **Options** at the top of the share sheet and turn off **Location**.',
      'To remove the location from a photo you’ve already taken, open it, tap the More button, then tap **Adjust Info**, **Adjust Location** and **No Location**.',
    ],
    note: 'Photos you’ve already taken keep their location until you remove it. Check one before you send it with our free [photo privacy scanner](/tools/photo-privacy-scanner/).',
    sources: [S.location],
  },
  {
    id: 'guided-access',
    group: 'photos',
    title: 'Use Guided Access before you hand your iPhone over',
    short: 'Guided Access',
    protects: 'someone you lend your iPhone to leaving the app and looking through your photos.',
    steps: [
      'Go to {{Settings > Accessibility > Guided Access}} and turn it on.',
      'Tap **Passcode Settings**, then set a Guided Access passcode, or turn on Face ID or Touch ID for ending a session.',
      'Before you hand your iPhone over, open the app you want to share and triple-click the side button (or the Home button). If a menu appears, tap **Guided Access**, then tap **Start**.',
      'To end the session, triple-click the side button (or the Home button), enter the Guided Access passcode or use Face ID or Touch ID, then tap **End**.',
    ],
    note: 'Before you tap Start, you can also turn off touch for parts of the screen, or for all of it. Apple notes that Crash Detection and Emergency Services aren’t available during a session.',
    sources: [S.guidedAccess, S.guidedAccessGuide],
  },

  // ---- Protect your accounts ----
  {
    id: 'adp',
    group: 'accounts',
    title: 'Turn on Advanced Data Protection',
    short: 'Advanced Data Protection',
    protects: 'a breach of iCloud exposing your photos, backups and notes.',
    steps: [
      'Open **Settings**, tap your name, then tap **iCloud**.',
      'Scroll down, tap **Advanced Data Protection**, then tap **Turn on Advanced Data Protection**.',
      'Follow the onscreen steps to review your recovery methods. You’ll need a recovery contact or a recovery key.',
    ],
    note: 'Apple can’t recover this data for you, so keep your recovery key or contact up to date. You need two-factor authentication, a passcode, and recent software on every device signed in to your Apple Account (iOS 16.2 or later on iPhone). Shared Albums aren’t covered, and a Shared Library stays end-to-end encrypted only if everyone in it has turned this on.',
    sources: [S.adp],
  },
  {
    id: 'safety-check',
    group: 'accounts',
    title: 'Run Safety Check',
    short: 'Safety Check',
    protects: 'people you once shared your location, photos or notes with still having access.',
    steps: [
      'Go to {{Settings > Privacy & Security > Safety Check}}.',
      'Tap **Manage Sharing & Access**, then **Continue**, and follow the steps to review the people and apps that can see your information.',
    ],
    note: 'To stop all sharing at once, tap **Emergency Reset**, then **Start Emergency Reset**. Apple’s advice is to plan for your safety first and think about what stopping sharing could lead to. **Quick Exit**, at the top right of every Safety Check screen, closes it straight away. Safety Check doesn’t review your accounts and passwords, or what you share on social media.',
    sources: [S.safetyCheck, S.safetyCheckGuide],
  },
  {
    id: 'privacy-report',
    group: 'accounts',
    title: 'Turn on App Privacy Report',
    short: 'App Privacy Report',
    protects: 'apps quietly using your photos, camera, microphone or location, by showing you when they do.',
    steps: [
      'Go to {{Settings > Privacy & Security}}, scroll down and tap **App Privacy Report**.',
      'Tap **Turn on App Privacy Report**.',
      'After a few days, look at **Data & Sensor Access**: it shows which apps used your photos, camera, microphone, location and more in the past 7 days.',
      'If an app shouldn’t have access, go to {{Settings > Privacy & Security}}, tap the kind of data, such as **Photos**, and change it for that app.',
    ],
    note: 'The report only gathers data once it’s on. Apple says it’s encrypted and stored only on your iPhone, and turning it off clears it.',
    sources: [S.privacyReport, S.appAccess],
  },
];

/** Every Apple page the steps rely on, once each, in checklist order. */
export const SOURCES: Source[] = [...new Map(CHECKS.flatMap((c) => c.sources).map((s) => [s.url, s])).values()];

export const checksIn = (group: GroupId) => CHECKS.filter((c) => c.group === group);

// ---- Markup → tokens ----

export type Token =
  | { kind: 'text'; text: string }
  | { kind: 'strong'; text: string }
  | { kind: 'path'; text: string }
  | { kind: 'link'; text: string; href: string };

const MARKUP = /\*\*(.+?)\*\*|\{\{(.+?)\}\}|\[(.+?)\]\((\/[^)\s]*\/)\)/g;

/** Splits checklist text into plain text, bold, settings paths and internal links. */
export function tokens(s: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of s.matchAll(MARKUP)) {
    const at = m.index ?? 0;
    if (at > last) out.push({ kind: 'text', text: s.slice(last, at) });
    if (m[1] !== undefined) out.push({ kind: 'strong', text: m[1] });
    else if (m[2] !== undefined) out.push({ kind: 'path', text: m[2] });
    else out.push({ kind: 'link', text: m[3], href: m[4] });
    last = at + m[0].length;
  }
  if (last < s.length) out.push({ kind: 'text', text: s.slice(last) });
  return out;
}
