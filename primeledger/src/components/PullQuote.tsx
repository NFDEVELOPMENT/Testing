'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function PullQuote() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section
      style={{
        backgroundColor: 'var(--color-surface)',
        padding: 'var(--space-40) var(--grid-gutter)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div
        ref={ref}
        style={{
          maxWidth: 'var(--max-width-content)',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            width: '3rem',
            height: '1px',
            backgroundColor: 'var(--color-blue)',
            marginBottom: '3rem',
          }}
        />
        <motion.blockquote
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4.5vw, 3.75rem)',
            fontWeight: 400,
            color: 'var(--color-ink)',
            lineHeight: 'var(--leading-snug)',
            letterSpacing: 'var(--tracking-tight)',
            maxWidth: '24ch',
          }}
        >
          &ldquo;The irreversible ledger is not a feature. It is the product.&rdquo;
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            marginTop: '3rem',
            display: 'flex',
            gap: '2rem',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: '1px',
              height: '2.5rem',
              backgroundColor: 'var(--color-border)',
            }}
          />
          <div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                color: 'var(--color-ink)',
                marginBottom: '0.2rem',
              }}
            >
              Marcus Holt
            </p>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                color: 'var(--color-muted)',
              }}
            >
              Chief Structuring Officer, PrimeLedger
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
