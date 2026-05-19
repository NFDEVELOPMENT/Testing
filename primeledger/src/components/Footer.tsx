'use client';

export default function Footer() {
  const navCols = [
    {
      heading: 'Platform',
      links: ['Instruments', 'Tokenization', 'Custody', 'Compliance Engine'],
    },
    {
      heading: 'Company',
      links: ['About', 'Origination team', 'Press', 'Careers'],
    },
    {
      heading: 'Legal',
      links: ['Privacy policy', 'Terms of service', 'Regulatory disclosures', 'Risk notice'],
    },
  ];

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-ink)',
        padding: 'var(--space-24) var(--grid-gutter)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div style={{ maxWidth: 'var(--max-width-content)', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr repeat(3, 1fr)',
            gap: '3rem',
            paddingBottom: '4rem',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            marginBottom: '2.5rem',
          }}
        >
          <div>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-2xl)',
                fontWeight: 700,
                color: 'var(--color-white)',
                letterSpacing: 'var(--tracking-tight)',
                marginBottom: '0.75rem',
              }}
            >
              PrimeLedger
            </p>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                color: 'rgba(255,255,255,0.4)',
                lineHeight: 'var(--leading-normal)',
                maxWidth: '28ch',
              }}
            >
              Structured certainty. On-chain.
            </p>
          </div>

          {navCols.map((col) => (
            <div key={col.heading}>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-xs)',
                  fontWeight: 600,
                  color: 'rgba(255,255,255,0.3)',
                  letterSpacing: 'var(--tracking-widest)',
                  textTransform: 'uppercase',
                  marginBottom: '1.25rem',
                }}
              >
                {col.heading}
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 'var(--text-sm)',
                        color: 'rgba(255,255,255,0.55)',
                        textDecoration: 'none',
                        transition: 'color var(--duration-fast)',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              color: 'rgba(255,255,255,0.25)',
            }}
          >
            &copy; 2026 PrimeLedger Pte. Ltd. All rights reserved. PrimeLedger instruments are not offered to retail investors. Past performance of tokenized assets is not indicative of future results.
          </p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            {['MAS regulated', 'SEC registered', 'ISO 27001'].map((badge) => (
              <span
                key={badge}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-xs)',
                  color: 'rgba(255,255,255,0.25)',
                  letterSpacing: 'var(--tracking-wide)',
                  textTransform: 'uppercase',
                }}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
