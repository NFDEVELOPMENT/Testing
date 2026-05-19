'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const assets = [
  {
    label: 'HBVT',
    name: 'Harbourview Tower',
    location: 'Singapore CBD',
    category: 'Commercial',
    color: '#1a1f2e',
    accent: '#1A4FD6',
  },
  {
    label: 'CRIP',
    name: 'Creston Industrial',
    location: 'Midlands, UK',
    category: 'Industrial',
    color: '#0e1a12',
    accent: '#B49A6E',
  },
  {
    label: 'MSSN-A',
    name: 'Meridian Note',
    location: 'Luxembourg',
    category: 'Fixed Income',
    color: '#1a1420',
    accent: '#6B7280',
  },
  {
    label: 'ALFR',
    name: 'Ashford Logistics',
    location: 'Amsterdam, NL',
    category: 'Logistics',
    color: '#0d1a1a',
    accent: '#1A4FD6',
  },
  {
    label: 'PRMA',
    name: 'Promenade Mixed Asset',
    location: 'Dubai, UAE',
    category: 'Mixed-Use',
    color: '#1a160e',
    accent: '#B49A6E',
  },
];

function RailCard({ asset, index }: { asset: (typeof assets)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  return (
    <div
      ref={ref}
      style={{
        flexShrink: 0,
        width: 'clamp(260px, 25vw, 340px)',
        marginTop: index % 2 === 1 ? '3rem' : '0',
      }}
    >
      <motion.div
        style={{
          backgroundColor: asset.color,
          height: '420px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '2rem',
          y,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              color: asset.accent,
              letterSpacing: 'var(--tracking-widest)',
              textTransform: 'uppercase',
            }}
          >
            {asset.category}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              color: 'rgba(255,255,255,0.4)',
              letterSpacing: 'var(--tracking-wide)',
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              color: 'rgba(255,255,255,0.4)',
              letterSpacing: 'var(--tracking-wide)',
              textTransform: 'uppercase',
              marginBottom: '0.5rem',
            }}
          >
            {asset.location}
          </p>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-3xl)',
              fontWeight: 700,
              color: 'var(--color-white)',
              lineHeight: 'var(--leading-tight)',
              letterSpacing: 'var(--tracking-tight)',
              marginBottom: '0.75rem',
            }}
          >
            {asset.name}
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              color: asset.accent,
              letterSpacing: 'var(--tracking-wide)',
              textTransform: 'uppercase',
            }}
          >
            {asset.label}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function PortfolioRail() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-5% 0px' });

  return (
    <section
      style={{
        backgroundColor: 'var(--color-white)',
        padding: 'var(--space-40) 0',
        overflow: 'hidden',
      }}
    >
      <div
        ref={sectionRef}
        style={{
          paddingLeft: 'var(--grid-gutter)',
          maxWidth: 'var(--max-width-content)',
          margin: '0 auto',
          marginBottom: '3rem',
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
            marginBottom: '1rem',
          }}
        >
          Current portfolio
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 700,
            color: 'var(--color-ink)',
            lineHeight: 'var(--leading-tight)',
            letterSpacing: 'var(--tracking-tight)',
          }}
        >
          Structured across geographies
        </motion.h2>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '1.5rem',
          paddingLeft: 'var(--grid-gutter)',
          paddingRight: 'var(--grid-gutter)',
          paddingBottom: '3rem',
          overflowX: 'auto',
          scrollbarWidth: 'none',
        }}
      >
        {assets.map((asset, i) => (
          <RailCard key={asset.label} asset={asset} index={i} />
        ))}
      </div>
    </section>
  );
}
