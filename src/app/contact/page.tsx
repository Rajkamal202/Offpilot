import Link from 'next/link';

import CompliancePage from '@/components/CompliancePage';
import { companyName, publicPageMetadata, supportEmail } from '@/lib/website-info';

const description = 'Get help with OffPilot for Android, your account, or a privacy request.';
export const metadata = publicPageMetadata('/contact', 'Contact OffPilot', description);

export default function ContactPage() {
  return (
    <CompliancePage title={<>Contact <em>OffPilot</em></>} description={description}>
      <section>
        <h2>Technical support</h2>
        <p>Email {companyName} at <a href={'mailto:' + supportEmail}>{supportEmail}</a>.</p>
        <p>For app issues, include your OffPilot version, Android version and the steps that led to the problem. Leave out passwords, verification codes and private content from other apps.</p>
      </section>

      <section>
        <h2>Privacy inquiries</h2>
        <p>Use the support address above for privacy questions or requests about your information. See the <Link href="/privacy-policy">Privacy Policy</Link> for information about app permissions, account data and retention.</p>
      </section>

      <section>
        <h2>Account deletion assistance</h2>
        <p>Use <Link href="/delete-account">Delete Your OffPilot Account</Link> to start a request in your browser. If you can’t access your sign-in method or the deletion form reports an error, contact support for help verifying ownership.</p>
      </section>
    </CompliancePage>
  );
}
