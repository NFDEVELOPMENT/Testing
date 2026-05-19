'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.12)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        backgroundColor: scrolled ? 'rgba(10,10,11,0.72)' : 'transparent',
        transition: 'background-color 300ms, border-color 300ms, backdrop-filter 300ms',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--max-width-content)',
          margin: '0 auto',
          padding: '0 var(--grid-gutter)',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-xl)',
            fontWeight: 700,
            color: 'var(--color-white)',
            letterSpacing: 'var(--tracking-tight)',
          }}
        >
          PrimeLedger
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          {['Instruments', 'Structure', 'Custody', 'Compliance'].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                color: 'rgba(255,255,255,0.7)',
                textDecoration: 'none',
                letterSpacing: 'var(--tracking-wide)',
                textTransform: 'uppercase',
                transition: 'color var(--duration-fast)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
            >
              {item}
            </a>
          ))}
          <a
            href="#cta"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              color: 'var(--color-white)',
              textDecoration: 'none',
              border: '1px solid var(--color-brass)',
              padding: '0.5rem 1.25rem',
              letterSpacing: 'var(--tracking-wide)',
              textTransform: 'uppercase',
              transition: 'background-color var(--duration-fast)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(180,154,110,0.1)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
          >
            Request Access
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
