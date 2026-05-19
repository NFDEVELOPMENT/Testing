'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function CTABlock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section
      id="cta"
      style={{
        backgroundColor: 'var(--color-white)',
        padding: 'var(--space-40) var(--grid-gutter)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div
        ref={ref}
        style={{
          maxWidth: '720px',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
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
            marginBottom: '1.5rem',
          }}
        >
          Private viewings
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.25rem, 5vw, 4rem)',
            fontWeight: 700,
            color: 'var(--color-ink)',
            lineHeight: 'var(--leading-tight)',
            letterSpacing: 'var(--tracking-tight)',
            marginBottom: '2rem',
          }}
        >
          Speak with our structuring team.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-lg)',
            color: 'var(--color-muted)',
            lineHeight: 'var(--leading-normal)',
            marginBottom: '3rem',
            maxWidth: '52ch',
            margin: '0 auto 3rem',
          }}
        >
          PrimeLedger accepts a limited number of institutional mandates each quarter. Inquiries are reviewed by our origination desk within 48 hours.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="#"
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              color: 'var(--color-blue)',
              textDecoration: 'none',
              border: '1.5px solid var(--color-brass)',
              padding: '1rem 2.5rem',
              letterSpacing: 'var(--tracking-wide)',
              textTransform: 'uppercase',
              transition: 'background-color var(--duration-fast)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(180,154,110,0.06)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            Request a private viewing
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginTop: '3rem' }}
        >
          <div
            style={{
              width: '1px',
              height: '3rem',
              backgroundColor: 'var(--color-border)',
              margin: '0 auto',
            }}
          />
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              color: 'var(--color-muted)',
              letterSpacing: 'var(--tracking-wide)',
              marginTop: '1rem',
            }}
          >
            Minimum mandate: $5M AUM &middot; Accredited institutions only
          </p>
        </motion.div>
      </div>
    </section>
  );
}
