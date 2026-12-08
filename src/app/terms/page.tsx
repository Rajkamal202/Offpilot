import Link from 'next/link';

import CompliancePage from '@/components/CompliancePage';
import styles from '@/components/CompliancePage.module.css';
import { companyName, publicPageMetadata } from '@/lib/website-info';

const description = 'Terms for using the OffPilot website and Android app.';
export const metadata = publicPageMetadata('/terms', 'Terms of Service — OffPilot', description);

const sections = [
  { id: 'agreement', label: 'Agreement and service' },
  { id: 'accounts', label: 'Your account' },
  { id: 'acceptable-use', label: 'Acceptable use' },
  { id: 'plans', label: 'Plans and payments' },
  { id: 'availability', label: 'Service availability' },
  { id: 'ownership', label: 'Intellectual property' },
  { id: 'liability', label: 'Liability' },
  { id: 'termination', label: 'Termination and deletion' },
  { id: 'contact', label: 'Changes and contact' },
];

export default function TermsPage() {
  return (
    <CompliancePage title={<>Terms of <em>Service</em></>} description={description} contents={sections}>
      <p className={styles.notice}><strong>Pending founder and legal review.</strong> Confirm the effective date, eligibility and liability terms before publication.</p>

      <section id="agreement">
        <h2>Agreement and service</h2>
        <p>By using OffPilot, you agree to these terms. OffPilot helps you limit distracting feeds and manage app use and focus schedules on Android. The OffPilot website provides product information, support and account deletion.</p>
        <p><strong>Operator</strong> {companyName}.</p>
      </section>

      <section id="accounts">
        <h2>Your account</h2>
        <p>Use an email address or Google account you control. Keep your sign-in details secure and contact support if you suspect unauthorized access. [Minimum age and eligibility rules pending review.]</p>
      </section>

      <section id="acceptable-use">
        <h2>Acceptable use</h2>
        <p>Use OffPilot lawfully and respect other people’s rights and privacy. Avoid accessing accounts without permission, submitting fraudulent deletion requests, bypassing abuse controls or interfering with the service. Follow the applicable terms of any third-party apps you use with OffPilot.</p>
      </section>

      <section id="plans">
        <h2>Plans and payments</h2>
        <p>This Android closed-testing release does not offer in-app purchases or paid subscriptions.</p>
      </section>

      <section id="availability">
        <h2>Service availability</h2>
        <p>Features can vary by Android version, device and the versions of the apps you use. Preview features can change during testing. Third-party interface updates or changes to Android can affect detection and blocking.</p>
      </section>

      <section id="ownership">
        <h2>Intellectual property</h2>
        <p>The OffPilot name, app and website are protected by applicable intellectual property rights and third-party licences. Third-party names and trademarks belong to their owners. OffPilot is an independent tool.</p>
      </section>

      <section id="liability">
        <h2>Liability</h2>
        <p>Any limits on liability are subject to applicable law and mandatory consumer rights. [Confirm jurisdiction, applicable warranties and any enforceable liability limitations before publication.]</p>
      </section>

      <section id="termination">
        <h2>Termination and deletion</h2>
        <p>You can stop using OffPilot and request deletion of your account through <Link href="/delete-account">Delete Your OffPilot Account</Link>. Account deletion is permanent. See the <Link href="/privacy-policy">Privacy Policy</Link> for information about data on your device. [Confirm any operator suspension or termination terms before publication.]</p>
      </section>

      <section id="contact">
        <h2>Changes and contact</h2>
        <p>Updated terms will be posted on this page. For questions, visit <Link href="/contact">Contact OffPilot</Link>.</p>
      </section>
    </CompliancePage>
  );
}
