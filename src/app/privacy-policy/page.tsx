import Link from 'next/link';

import CompliancePage from '@/components/CompliancePage';
import styles from '@/components/CompliancePage.module.css';
import { companyName, publicPageMetadata, supportEmail } from '@/lib/website-info';

const description = 'How OffPilot handles account information, Android permissions, and requests to delete your data.';
export const metadata = publicPageMetadata('/privacy-policy', 'Privacy Policy — OffPilot', description);

const sections = [
  { id: 'scope', label: 'Scope and operator' },
  { id: 'accounts', label: 'Accounts and sign-in' },
  { id: 'android', label: 'Android data and permissions' },
  { id: 'website', label: 'Website and deletion requests' },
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
        <p><strong>Effective date</strong> <time dateTime="2026-12-08">December 8, 2026</time> (proposed)</p>
        <p><strong>Last updated</strong> <time dateTime="2026-12-09">December 9, 2026</time></p>
      </div>

      <section id="scope">
        <h2>Scope and operator</h2>
        <p>OffPilot helps you spend less time in short-form video feeds. This policy covers the Android app and this website, including web account deletion. The apps and sites you choose to use alongside OffPilot have their own privacy policies.</p>
        <p><strong>Operator</strong> {companyName}. <strong>Version 1.0.0</strong> of the Android closed-testing app is covered by this policy.</p>
      </section>

      <section id="accounts">
        <h2>Accounts and sign-in</h2>
        <p>You can register with an email and password or sign in with Google. Firebase Authentication processes sign-in, email verification and password resets. It associates your email address, verification status and sign-in providers with a unique account ID. A Google-linked Firebase record can also include profile information supplied by Google, such as your display name and profile photo. The Android app uses the account ID, email, verification status and sign-in provider to manage account access.</p>
      </section>

      <section id="android">
        <h2>Android data and permissions</h2>
        <p><strong>Settings and activity.</strong> OffPilot stores your profile name and intention, protection settings, strict-mode choices, limits, schedules and short-form feed usage history on your device. You can export a usage summary. Copies you share or save elsewhere are managed where you put them. Android backup is enabled, so system backup settings can affect whether app data is backed up or restored.</p>
        <p><strong>AccessibilityService.</strong> If you enable the service in Android settings, OffPilot receives window-change events and can inspect the active app’s window content, including interface text, labels and view identifiers. OffPilot uses these signals on your device to recognize short-form feeds such as Reels and Shorts in supported versions of Instagram, YouTube, TikTok, Facebook and Snapchat and apply the limits you choose. You can switch off the service in Android settings.</p>
        <p><strong>Camera and exercise.</strong> If you grant camera access and use the exercise feature, CameraX and Google ML Kit Pose Detection process camera frames on your device to recognize body position and count movement. The exercise analyzer discards each frame after analysis. Google documents that ML Kit sends SDK diagnostics and usage metrics, such as app and device information, per-installation identifiers, performance measurements, feature events and error codes. Pose Detection also uses Firebase Remote Config and Firebase Installations for SDK diagnostics. See <a href="https://developers.google.com/ml-kit/android-data-disclosure">Google’s ML Kit Android data disclosures</a>.</p>
        <p><strong>Rules and diagnostics.</strong> OffPilot downloads signed detection rules from Cloudflare Pages to keep supported app detection current. The app checks package names and version codes for compatible apps and records unsupported versions in local diagnostics. The rules host receives standard network request information when your device checks for updates. [Rules-host log details pending confirmation.]</p>
        <p><strong>Notifications and schedules.</strong> Android notification, alarm and startup permissions help OffPilot warn you about limits and apply sleep schedules after the device restarts. Internet access supports sign-in and rule updates.</p>
      </section>

      <section id="website">
        <h2>Website and deletion requests</h2>
        <p>This website saves your light or dark theme preference in your browser. Website hosting processes network information such as IP addresses and request metadata to serve and protect the site.</p>
        <p>When browser verification is available, we use your registered email to bind the request to a short-lived browser session. If you verify with a password, the website passes it securely to Firebase Authentication. If you choose Google, Google Identity Services provides a sign-in credential which the server checks against the linked Firebase account. A verified session stores the account identifier briefly so the server can complete the deletion you confirm. The website applies rate limits to help prevent abuse.</p>
      </section>

      <section id="providers">
        <h2>Service providers and processing locations</h2>
        <p>Google provides Firebase Authentication, Google sign-in, the ML Kit pose-detection SDK and Play In-App Review. Cloudflare Pages hosts the signed rules, and Vercel hosts this website. Review how Google handles authentication and related service data in its <a href="https://firebase.google.com/support/privacy">Firebase privacy information</a>.</p>
        <p>Hosting and authentication providers may process information in countries outside yours. [Confirm processing locations, transfers, any additional disclosures and the approved sharing policy before publication.]</p>
      </section>

      <section id="retention">
        <h2>Security and retention</h2>
        <p>Authentication and deletion requests are sent over HTTPS. Access to server-side account deletion requires verified account ownership and a final confirmation. The deletion request session expires after 15 minutes. Once you verify, the session is replaced with a five-minute confirmation session. The website does not maintain a database of pending deletion requests.</p>
        <p>Firebase Authentication maintains your account record for sign-in until deletion. Local data can remain on devices, in exports or in Android backups until those copies are removed. [Confirm retention periods for provider logs, backups, support correspondence and any legal exceptions.]</p>
      </section>

      <section id="deletion">
        <h2>Account and data deletion</h2>
        <p>Start at <Link href="/delete-account">Delete Your OffPilot Account</Link>, even after uninstalling. When browser verification is available, enter your registered email, verify with your existing sign-in method and confirm deletion. You can also request deletion by emailing support from your registered address. Account deletion removes the Firebase Authentication record, including the account details and linked sign-in methods that record contains.</p>
        <p>To remove copies stored on a device, clear OffPilot’s app storage in Android settings. Remove any exported summaries separately and review your Android backup settings. For help accessing your account or making a data request, visit <Link href="/contact">Contact OffPilot</Link>.</p>
      </section>

      <section id="rights">
        <h2>Privacy rights and children</h2>
        <p>Depending on where you live, you may have rights to access, correct or delete your personal information, or to raise a complaint with a privacy regulator. Send requests through the contact details on <Link href="/contact">Contact OffPilot</Link>. We may ask you to verify that the information is yours.</p>
        <p><strong>Children’s privacy and eligibility</strong> [Proposed minimum age of 18. Confirm eligibility and any parental-consent procedure before publication.] Parents or guardians can use the contact page to raise a concern about a child’s information.</p>
      </section>

      <section id="contact">
        <h2>Policy changes and contact</h2>
        <p>We’ll post policy changes here and update the date at the top. For privacy inquiries, email <a href={'mailto:' + supportEmail}>{supportEmail}</a>.</p>
        <p><strong>Operator mailing address</strong> [Verified address pending]</p>
      </section>
    </CompliancePage>
  );
}
