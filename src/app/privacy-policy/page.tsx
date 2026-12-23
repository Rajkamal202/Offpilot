import Link from 'next/link';

import CompliancePage from '@/components/CompliancePage';
import styles from '@/components/CompliancePage.module.css';
import { companyName, publicPageMetadata, supportEmail } from '@/lib/website-info';

const description = 'How OffPilot handles account information, Android and iOS app data, and requests to delete your data.';
export const metadata = publicPageMetadata('/privacy-policy', 'Privacy Policy — OffPilot', description);

const sections = [
  { id: 'scope', label: 'Scope and operator' },
  { id: 'accounts', label: 'Accounts and sign-in' },
  { id: 'android', label: 'Android data and permissions' },
  { id: 'ios', label: 'iOS data and permissions' },
  { id: 'website', label: 'Website and deletion requests' },
  { id: 'ios-waitlist', label: 'Launch waitlist' },
  { id: 'providers', label: 'Service providers and processing locations' },
  { id: 'retention', label: 'Security and retention' },
  { id: 'deletion', label: 'Account and data deletion' },
  { id: 'rights', label: 'Privacy rights and children' },
  { id: 'contact', label: 'Policy changes and contact' },
];

export default function PrivacyPolicyPage() {
  return (
    <CompliancePage title={<>OffPilot <em>Privacy Policy</em></>} description={description} contents={sections}>
      <div className={styles.notice}>
        <p><strong>Last updated</strong> <time dateTime="2026-12-24">December 24, 2026</time></p>
      </div>

      <section id="scope">
        <h2>Scope and operator</h2>
        <p>OffPilot helps you spend less time in short-form video feeds. This policy covers OffPilot on Android and iOS and this website, including web account deletion. Sites you choose to use alongside OffPilot, including sites opened in the OffPilot browser, have their own privacy policies.</p>
        <p><strong>Operator</strong> {companyName}. <strong>Version 1.0.0</strong> of the Android closed-testing app is covered by this policy.</p>
      </section>

      <section id="accounts">
        <h2>Accounts and sign-in</h2>
        <p>You can register with an email and password or sign in with Google. On iOS you can also use Sign in with Apple. Firebase Authentication processes sign-in, email verification and password resets. It associates your email address, verification status and sign-in providers with an account identifier. The record can include your display name and a photo URL supplied by your sign-in provider. On iOS you can update your display name in Profile. Apple may supply a private relay address if you choose to hide your email. These details let us manage account access and display your profile.</p>
      </section>

      <section id="android">
        <h2>Android data and permissions</h2>
        <p><strong>Settings and activity.</strong> OffPilot stores your profile name and intention, protection settings, strict-mode choices, limits, schedules and short-form feed usage history on your device. You can export a usage summary. Copies you share or save elsewhere are managed where you put them. Android backup is enabled, so system backup settings can affect whether app data is backed up or restored.</p>
        <p><strong>AccessibilityService.</strong> If you enable the service in Android settings, OffPilot receives window-change events and can inspect the active app’s window content, including interface text, labels and view identifiers. OffPilot uses these signals on your device to recognize short-form feeds such as Reels and Shorts in supported versions of Instagram, YouTube, TikTok, Facebook and Snapchat and apply the limits you choose. You can switch off the service in Android settings.</p>
        <p><strong>Camera and exercise.</strong> If you grant camera access and use the exercise feature, CameraX and Google ML Kit Pose Detection process camera frames on your device to recognize body position and count movement. The exercise analyzer discards each frame after analysis. Google documents that ML Kit sends SDK diagnostics and usage metrics, such as app and device information, per-installation identifiers, performance measurements, feature events and error codes. Pose Detection also uses Firebase Remote Config and Firebase Installations for SDK diagnostics. See <a href="https://developers.google.com/ml-kit/android-data-disclosure">Google’s ML Kit Android data disclosures</a>.</p>
        <p><strong>Rules and diagnostics.</strong> OffPilot downloads signed detection rules from Cloudflare Pages to keep supported app detection current. The app checks package names and version codes for compatible apps and records unsupported versions in local diagnostics. Cloudflare receives standard network request information, such as your IP address, when your device checks for updates.</p>
        <p><strong>Notifications and schedules.</strong> Android notification, alarm and startup permissions help OffPilot warn you about limits and apply sleep schedules after the device restarts. Internet access supports sign-in and rule updates.</p>
      </section>

      <section id="ios">
        <h2>iOS data and permissions</h2>
        <p><strong>Setup, focus and activity.</strong> OffPilot stores your language, setup answers, age selection, selected apps, goals, time limits, focus and Sleep Shield preferences, exercise and unlock counts, and activity history on your iPhone. Where you choose setup for a child, the age selection is stored on that device. OffPilot uses this information to apply the limits you choose and show activity summaries. The iOS app keeps these records on-device and separates activity by OffPilot account. It does not send these records to Firebase or use them for OffPilot analytics or ads.</p>
        <p><strong>Session, browser and permissions.</strong> OffPilot stores your Firebase session credentials in the iOS Keychain. The built-in browser visits the third-party services you open. Those services can process your activity and maintain their own website data and sign-in cookies. They can request access to your camera or microphone for features you choose to use. OffPilot uses the camera for exercise challenges only when you choose one, processes those exercise frames on the device, and does not upload or save them. Profile can display an existing provider photo. OffPilot does not offer profile photo uploads on iOS.</p>
        <p><strong>Alerts and subscriptions.</strong> OffPilot shows time-limit alerts while you use the iOS app. It does not register for push notifications or send notification preferences to a server. Apple processes App Store billing and payment details. OffPilot reads Apple-provided product, transaction and renewal information through StoreKit to check access and restore eligible purchases. Manage payment details or cancel a subscription through your Apple Account.</p>
      </section>

      <section id="website">
        <h2>Website and deletion requests</h2>
        <p>This website saves your light or dark theme preference in your browser. Website hosting processes network information such as IP addresses and request metadata to serve and protect the site.</p>
        <p>When browser verification is available, we use your registered email to bind the request to a short-lived browser session. If you verify with a password, the website passes it securely to Firebase Authentication. If you choose Google, Google Identity Services provides a sign-in credential which the server checks against the linked Firebase account. A verified session stores the account identifier briefly so the server can complete the deletion you confirm. The website applies rate limits to help prevent abuse.</p>
      </section>

      <section id="ios-waitlist">
        <h2>Launch waitlist</h2>
        <p>If you join the Android or iPhone waitlist, OffPilot stores your email address, platform, signup time, and referral source when provided in a private Google Sheet. We use your email to notify you about the launch. You can request removal from the waitlist through <Link href="/contact">Contact OffPilot</Link>.</p>
      </section>

      <section id="providers">
        <h2>Service providers and processing locations</h2>
        <p>Google provides Firebase Authentication and Google sign-in, plus ML Kit pose detection and Play In-App Review on Android. On iOS, Apple provides Sign in with Apple, StoreKit billing and the App Store review interface. Cloudflare Pages hosts the Android rules, and Vercel hosts this website. These services receive information needed to operate their respective features. See <a href="https://firebase.google.com/support/privacy">Firebase privacy information</a> and the <a href="https://www.apple.com/legal/privacy/">Apple Privacy Policy</a>.</p>
        <p>If you use Google Sign-In on iOS, Google may process account identifiers and your IP address for authorization and fraud prevention, including estimating your approximate location from that address. The Google sign-in SDK also declares device identifiers and SDK usage data for its own analytics. OffPilot does not ask iOS for your location. See <a href="https://developers.google.com/identity/sign-in/ios/app-privacy">Google Sign-In data disclosures</a>.</p>
        <p>Hosting and authentication providers may process information in countries outside yours. The privacy policies of websites you choose to open explain their own processing. If you contact support, we use the information you send to respond to your request.</p>
      </section>

      <section id="retention">
        <h2>Security and retention</h2>
        <p>Authentication and deletion requests are sent over HTTPS. Access to server-side account deletion requires verified account ownership and a final confirmation. The deletion request session expires after 15 minutes. Once you verify, the session is replaced with a five-minute confirmation session. The website does not maintain a database of pending deletion requests.</p>
        <p>Firebase Authentication maintains your account record for sign-in until deletion. OffPilot keeps iOS settings and activity on that device until you delete your account there or remove the app and its data. Signing out does not delete saved activity. Local data on other devices, exported copies and Android backups may remain until you remove those copies. Apple and other providers retain their own billing or service records under their policies. Support correspondence is kept as needed to handle the request and any applicable legal obligations.</p>
      </section>

      <section id="deletion">
        <h2>Account and data deletion</h2>
        <p>Start at <Link href="/delete-account">Delete Your OffPilot Account</Link>, even after uninstalling. When browser verification is available, enter your registered email, verify with your existing sign-in method and confirm deletion. You can also request deletion by emailing support from your registered address. Account deletion removes the Firebase Authentication record, including the account details and linked sign-in methods that record contains.</p>
        <p>To remove copies stored on a device, clear OffPilot’s app storage in Android settings. Remove any exported summaries separately and review your Android backup settings. For help accessing your account or making a data request, visit <Link href="/contact">Contact OffPilot</Link>.</p>
        <p>On iOS, open Profile, choose Delete Account and follow the confirmation steps. OffPilot may ask you to verify your sign-in. For a linked Apple account, OffPilot requests revocation of the app’s Apple authorization before deleting the Firebase record. On this iPhone, OffPilot clears the deleted account’s activity, OffPilot setup and protection preferences, and the app’s browser data. Local cleanup can be retried if interrupted. This process does not delete accounts held by the websites you visited or cancel an Apple subscription. Cancel separately through <a href="https://apps.apple.com/account/subscriptions/">Apple Subscriptions</a>.</p>
      </section>

      <section id="rights">
        <h2>Privacy rights and children</h2>
        <p>Depending on where you live, you may have rights to access, correct or delete your personal information, or to raise a complaint with a privacy regulator. Send requests through the contact details on <Link href="/contact">Contact OffPilot</Link>. We may ask you to verify that the information is yours.</p>
        <p><strong>Children’s privacy.</strong> On iOS, the individual setup flow does not continue when the user selects an age under 13. A parent or guardian can use the contact page to ask about or request removal of a child’s information.</p>
      </section>

      <section id="contact">
        <h2>Policy changes and contact</h2>
        <p>We’ll post policy changes here and update the date at the top. For privacy inquiries, email <a href={'mailto:' + supportEmail}>{supportEmail}</a>.</p>
      </section>
    </CompliancePage>
  );
}
