'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const listings = [
  {
    index: '01',
    name: 'Harbourview Commercial Tower',
    ticker: 'HBVT',
    units: '312 tokenized shares',
    category: 'Commercial Real Estate',
    status: 'Active',
    jurisdiction: 'Singapore',
    yield: '6.2% p.a.',
  },
  {
    index: '02',
    name: 'Creston Industrial Portfolio',
    ticker: 'CRIP',
    units: '1,200 tokenized units',
    category: 'Industrial REIT',
    status: 'Active',
    jurisdiction: 'United Kingdom',
    yield: '5.8% p.a.',
  },
  {
    index: '03',
    name: 'Meridian Senior Secured Note',
    ticker: 'MSSN-A',
    units: '$50M face value',
    category: 'Fixed Income',
    status: 'Active',
    jurisdiction: 'Luxembourg',
    yield: '7.1% p.a.',
  },
  {
    index: '04',
    name: 'Ashford Logistics REIT',
    ticker: 'ALFR',
    units: '5,000 tokenized units',
    category: 'Logistics',
    status: 'Active',
    jurisdiction: 'Netherlands',
    yield: '5.4% p.a.',
  },
];

function ListingCard({
  listing,
  index,
  featured,
}: {
  listing: (typeof listings)[0];
  index: number;
  featured?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{
        borderTop: '1px solid var(--color-border)',
        paddingTop: featured ? '2rem' : '1.5rem',
        paddingBottom: featured ? '2rem' : '1.5rem',
        display: 'grid',
        gridTemplateColumns: featured ? '1fr' : '3rem 1fr auto',
        gap: featured ? '1rem' : '1.5rem',
        alignItems: featured ? 'flex-start' : 'center',
      }}
    >
      {featured ? (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                color: 'var(--color-blue)',
                letterSpacing: 'var(--tracking-widest)',
                textTransform: 'uppercase',
              }}
            >
              {listing.index}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-xs)',
                fontWeight: 500,
                color: 'var(--color-muted)',
                letterSpacing: 'var(--tracking-wide)',
                textTransform: 'uppercase',
              }}
            >
              {listing.status}
            </span>
          </div>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 700,
              color: 'var(--color-ink)',
              lineHeight: 'var(--leading-tight)',
              letterSpacing: 'var(--tracking-tight)',
            }}
          >
            {listing.name}
          </h3>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {[
              ['Ticker', listing.ticker],
              ['Units', listing.units],
              ['Category', listing.category],
              ['Yield', listing.yield],
            ].map(([label, val]) => (
              <div key={label}>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-muted)',
                    letterSpacing: 'var(--tracking-wide)',
                    textTransform: 'uppercase',
                    marginBottom: '0.25rem',
                  }}
                >
                  {label}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--text-sm)',
                    fontWeight: 600,
                    color: 'var(--color-ink)',
                  }}
                >
                  {val}
                </p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-sm)',
              fontWeight: 500,
              color: 'var(--color-blue)',
              letterSpacing: 'var(--tracking-wide)',
              paddingTop: '0.2rem',
            }}
          >
            {listing.index}
          </span>
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-2xl)',
                fontWeight: 700,
                color: 'var(--color-ink)',
                letterSpacing: 'var(--tracking-tight)',
                marginBottom: '0.25rem',
              }}
            >
              {listing.name}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                color: 'var(--color-muted)',
              }}
            >
              {listing.category} &middot; {listing.jurisdiction}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                color: 'var(--color-ink)',
                marginBottom: '0.25rem',
              }}
            >
              {listing.yield}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-xs)',
                color: 'var(--color-muted)',
                letterSpacing: 'var(--tracking-wide)',
                textTransform: 'uppercase',
              }}
            >
              {listing.ticker}
            </p>
          </div>
        </>
      )}
    </motion.div>
  );
}

export default function FeaturedListings() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-5% 0px' });

  return (
    <section
      style={{
        backgroundColor: 'var(--color-white)',
        padding: 'var(--space-40) var(--grid-gutter)',
      }}
    >
      <div style={{ maxWidth: 'var(--max-width-content)', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            marginBottom: '5rem',
            alignItems: 'end',
          }}
        >
          <div>
            <motion.p
              ref={ref}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                color: 'var(--color-blue)',
                letterSpacing: 'var(--tracking-widest)',
                textTransform: 'uppercase',
                marginBottom: '1rem',
              }}
            >
              Active instruments
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                fontWeight: 700,
                color: 'var(--color-ink)',
                lineHeight: 'var(--leading-tight)',
                letterSpacing: 'var(--tracking-tight)',
              }}
            >
              Real assets. Verifiable ownership.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-lg)',
              color: 'var(--color-muted)',
              lineHeight: 'var(--leading-normal)',
              alignSelf: 'end',
            }}
          >
            Each instrument is structured, audited, and minted through PrimeLedger&apos;s regulated tokenization pipeline. Investors receive a digital token with full legal provenance — not a synthetic position.
          </motion.p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr 1fr',
            gap: '0 4rem',
            alignItems: 'start',
          }}
        >
          <div>
            <ListingCard listing={listings[0]} index={0} featured />
            <ListingCard listing={listings[1]} index={1} featured />
          </div>
          <div style={{ paddingTop: '4rem' }}>
            <ListingCard listing={listings[2]} index={2} />
            <ListingCard listing={listings[3]} index={3} />
            <div
              style={{
                borderTop: '1px solid var(--color-border)',
                paddingTop: '2rem',
                marginTop: '1rem',
              }}
            >
              <a
                href="#"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  color: 'var(--color-blue)',
                  textDecoration: 'none',
                  letterSpacing: 'var(--tracking-wide)',
                  textTransform: 'uppercase',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                View all instruments
                <span style={{ fontSize: '1.1em' }}>&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
