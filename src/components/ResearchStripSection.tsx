import Link from 'next/link';
import { RESEARCH_CARDS } from '@/data/landing-data';

function ResearchCardList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="rs-list" aria-hidden={duplicate ? 'true' : undefined}>
      {RESEARCH_CARDS.map((card, index) => (
        <Link
          key={`${duplicate ? 'dup-' : ''}${index}-${card.title}`}
          className="rs-card"
          href={card.href}
          tabIndex={duplicate ? -1 : undefined}
        >
          <span className="rs-q" aria-hidden="true">
            “
          </span>
          <p className="rs-finding">{card.finding}</p>
          <p className="rs-source">
            <span className="rs-markslot">
              {card.sourceLogo ? (
                <img className="rs-logo" src={card.sourceLogo} alt={card.sourceAlt || ''} loading="lazy" draggable={false} />
              ) : (
                <span className="rs-mark">{card.sourceMark}</span>
              )}
            </span>
            <br />
            <span className="rs-title">{card.title}</span>{' '}
            <span className="rs-arrow" aria-hidden="true">
              →
            </span>
          </p>
        </Link>
      ))}
    </div>
  );
}

export default function ResearchStripSection() {
  return (
    <section className="research-strip" id="research" aria-label="What the research says">
      <div className="rs-rail" style={{ touchAction: 'pan-y', cursor: 'grab' }} data-tc-w="5">
        <div className="rs-belt">
          <ResearchCardList />
          <ResearchCardList duplicate />
        </div>
      </div>
    </section>
  );
}
