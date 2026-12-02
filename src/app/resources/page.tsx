import type { Metadata } from 'next';
import ScreenTimeCalculator from '@/components/ScreenTimeCalculator';
import AvailabilityGrid from '@/components/AvailabilityGrid';
import { FAQ_ITEMS, RESOURCE_TOPICS } from '@/data/landing-data';

export const metadata: Metadata = {
  title: 'Resources & Screen-Time Calculator — OffPilot',
  description:
    'Explore digital attention prompts, estimate annual hours spent scrolling with the screen-time calculator, and read answers to common questions.',
};

export default function ResourcesPage() {
  return (
    <main id="main" className="subpage" tabIndex={-1}>
      <section className="sp-hero sp-hero--single" aria-labelledby="resources-title">
        <div>
          <p className="sp-eyebrow">Resources &amp; habits</p>
          <h1 id="resources-title">
            A little more space.
            <br />
            <em>For your attention.</em>
          </h1>
          <p className="sp-lead">
            Reflection prompts, an honest annual screen-time calculator, and answers about what OffPilot makes possible — coming soon.
          </p>
        </div>
      </section>

      <section className="sp-section" id="screen-time" aria-labelledby="calc-heading">
        <ScreenTimeCalculator />
      </section>

      <section className="sp-section" id="topics" aria-labelledby="topics-heading">
        <p className="sp-eyebrow">Reflection prompts</p>
        <h2 id="topics-heading">
          Questions worth asking
          <br />
          <em>before you scroll.</em>
        </h2>
        <div className="topic-grid">
          {RESOURCE_TOPICS.map((topic) => (
            <details key={topic.id} className="topic-card" open>
              <summary>
                <h3>{topic.title}</h3>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--sp-muted)' }}>{topic.intro}</p>
              </summary>
              <p style={{ margin: '14px 0 0', fontSize: '14.5px', lineHeight: 1.6, color: 'var(--sp-muted)' }}>
                {topic.body}
              </p>
              <blockquote>“{topic.question}”</blockquote>
            </details>
          ))}
        </div>
      </section>

      <section className="sp-section" id="faq" aria-labelledby="faq-heading">
        <p className="sp-eyebrow">FAQ</p>
        <h2 id="faq-heading">
          Good to <em>know.</em>
        </h2>
        <div className="faq-items">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="faq-item" open>
              <summary>
                <span>{item.q}</span>
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <AvailabilityGrid />
    </main>
  );
}
