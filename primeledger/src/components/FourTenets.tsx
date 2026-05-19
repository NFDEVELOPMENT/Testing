'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const tenets = [
  {
    numeral: '1',
    title: 'Immutability',
    body: 'Every transfer, every encumbrance, every settlement event is recorded once and cannot be revised. The record is the authority. No administrator can alter it. No counterparty can dispute it.',
  },
  {
    numeral: '2',
    title: 'Compliance by design',
    body: 'Regulatory parameters are encoded at the token layer. KYC verification, transfer restrictions, and investor eligibility criteria are enforced by the protocol itself — not by internal procedure that can be overridden.',
  },
  {
    numeral: '3',
    title: 'Institutional-grade custody',
    body: 'PrimeLedger instruments are held in regulated custody with full segregation of client assets. No commingling. No hypothecation. No exceptions. Client positions remain client positions at every stage.',
  },
  {
    numeral: '4',
    title: 'Transparent provenance',
    body: 'From origination document to on-chain mint, every instrument carries a complete and auditable chain of title. Any authorized counterparty can verify. No intermediary can obscure. The ledger is always open.',
  },
];

export default function FourTenets() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-5% 0px' });

  return (
    <section
      style={{
        backgroundColor: 'var(--color-ink)',
        padding: 'var(--space-40) var(--grid-gutter)',
      }}
    >
      <div ref={ref} style={{ maxWidth: 'var(--max-width-content)', margin: '0 auto' }}>
        <motion.p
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
          What we hold as true
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 700,
            color: 'var(--color-white)',
            lineHeight: 'var(--leading-tight)',
            letterSpacing: 'var(--tracking-tight)',
            marginBottom: '5rem',
          }}
        >
          Four principles. No exceptions.
        </motion.h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
          }}
        >
          {tenets.map((tenet, i) => (
            <motion.div
              key={tenet.numeral}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                borderTop: '1px solid rgba(255,255,255,0.1)',
                paddingTop: '2rem',
                position: 'relative',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(4rem, 8vw, 8rem)',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.06)',
                  lineHeight: 1,
                  marginBottom: '1.5rem',
                  letterSpacing: 'var(--tracking-tight)',
                  userSelect: 'none',
                }}
              >
                {tenet.numeral}
              </p>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-xl)',
                  fontWeight: 700,
                  color: 'var(--color-white)',
                  letterSpacing: 'var(--tracking-tight)',
                  marginBottom: '1rem',
                }}
              >
                {tenet.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-sm)',
                  color: 'rgba(255,255,255,0.55)',
                  lineHeight: 'var(--leading-normal)',
                }}
              >
                {tenet.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
