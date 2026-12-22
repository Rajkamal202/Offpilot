import Link from 'next/link';

import CompliancePage from '@/components/CompliancePage';
import { publicPageMetadata, supportEmail } from '@/lib/website-info';
import DeletionForm from './DeletionForm';

const description = 'If you no longer want to use OffPilot, you can request the permanent deletion of your account and associated personal data.';
export const metadata = publicPageMetadata('/delete-account', 'Delete Your OffPilot Account', description);

export default function DeleteAccountPage() {
  return (
    <CompliancePage title={<>Delete Your <em>OffPilot Account</em></>} description={description}>
      <section id="request">
        <h2>Delete without the app</h2>
        <p><a href={'mailto:' + supportEmail + '?subject=Delete%20my%20OffPilot%20account'}>Email a deletion request</a> from the address you registered with OffPilot. Support will verify ownership before processing the request.</p>
        <p>When browser verification is available, enter your registered email below, verify with your existing sign-in method, then confirm permanent deletion.</p>
        <p>For an account linked to Sign in with Apple, use the iOS app to revoke Apple authorization during deletion or contact support if you cannot access the app.</p>
        <DeletionForm />
      </section>

      <section>
        <h2>Delete from the iOS app</h2>
        <p>Open <strong>Profile</strong>, choose <strong>Delete Account</strong>, and follow the prompts. If your account is linked to Apple, use the same Apple Account to verify your identity. Manage or cancel subscriptions separately in <a href="https://apps.apple.com/account/subscriptions/">Apple Subscriptions</a>.</p>
      </section>

      <section>
        <h2>Delete from the Android app</h2>
        <p>Open <strong>Profile</strong>, open <strong>Settings</strong> if needed, then choose <strong>Delete account</strong> and follow the prompts. If OffPilot asks you to verify your sign-in, use your current password or the Google account you linked to OffPilot.</p>
      </section>

      <section>
        <h2>What deletion covers</h2>
        <p>Account deletion removes your Firebase Authentication record, including your sign-in details, linked providers and any profile information held in that record.</p>
        <p>On your device, the Android deletion flow clears the local profile, preferences, schedules and usage history. You can also remove local app data in Android settings. Delete exported summaries separately and review your backup settings for retained copies.</p>
        <p>The iOS deletion flow clears local setup and protection settings, the deleted account’s local activity, and OffPilot browser data on that iPhone. It leaves any Apple subscription or accounts with third-party websites for you to manage separately.</p>
      </section>

      <section>
        <h2>Privacy and retention</h2>
        <p>See the <Link href="/privacy-policy">Privacy Policy</Link> for more about account data, device storage and retention.</p>
      </section>
    </CompliancePage>
  );
}
