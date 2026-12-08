import type { ReactNode } from 'react';

import styles from './CompliancePage.module.css';

type ContentsEntry = { id: string; label: string };

export default function CompliancePage({
  title, description, contents, children,
}: {
  title: ReactNode;
  description: string;
  contents?: ContentsEntry[];
  children: ReactNode;
}) {
  return (
    <main id="main" className="subpage" tabIndex={-1}>
      <section className="sp-hero sp-hero--single" aria-labelledby="page-title">
        <div>
          <h1 id="page-title">{title}</h1>
          <p className="sp-lead">{description}</p>
        </div>
      </section>
      <div className={contents ? styles.document : styles.content}>
        {contents && (
          <nav className={styles.contents} aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              {contents.map(({ id, label }) => <li key={id}><a href={'#' + id}>{label}</a></li>)}
            </ol>
          </nav>
        )}
        <div className={'legal-prose ' + styles.prose}>{children}</div>
      </div>
    </main>
  );
}
