'use client';

import { useRef, useEffect } from 'react';
import { useScroll, motion } from 'framer-motion';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const unsubscribe = scrollYProgress.on('change', (progress) => {
      if (!video.duration || isNaN(video.duration)) return;
      targetTimeRef.current = progress * video.duration;
    });

    const FRAME_DURATION = 1 / 24;

    const tick = () => {
      if (video && !isNaN(video.duration) && video.duration > 0) {
        const delta = targetTimeRef.current - video.currentTime;
        if (Math.abs(delta) > FRAME_DURATION) {
          video.currentTime += delta * 0.12;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      unsubscribe();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scrollYProgress]);

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        height: '250vh',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          backgroundColor: 'var(--color-ink)',
        }}
      >
        <video
          ref={videoRef}
          src="/hero.mp4"
          muted
          playsInline
          preload="auto"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(10,10,11,0.48)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: 'var(--grid-gutter)',
            paddingBottom: '6rem',
            maxWidth: 'var(--max-width-content)',
            margin: '0 auto',
            left: 0,
            right: 0,
          }}
        >
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-sm)',
              fontWeight: 500,
              color: 'var(--color-brass)',
              letterSpacing: 'var(--tracking-widest)',
              textTransform: 'uppercase',
              marginBottom: '1.5rem',
            }}
          >
            Blockchain Tokenization Infrastructure
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 8vw, 7rem)',
              fontWeight: 700,
              color: 'var(--color-white)',
              lineHeight: 'var(--leading-tight)',
              letterSpacing: 'var(--tracking-tight)',
              maxWidth: '14ch',
              marginBottom: '2rem',
            }}
          >
            The ledger that capital trusts.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-lg)',
              fontWeight: 400,
              color: 'rgba(255,255,255,0.72)',
              lineHeight: 'var(--leading-normal)',
              maxWidth: '52ch',
            }}
          >
            PrimeLedger converts real-world assets into regulated, on-chain instruments — built for institutions that cannot afford uncertainty.
          </motion.p>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: '2rem',
            right: 'var(--grid-gutter)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              color: 'rgba(255,255,255,0.4)',
              letterSpacing: 'var(--tracking-wide)',
              textTransform: 'uppercase',
            }}
          >
            Scroll to explore
          </span>
          <div
            style={{
              width: '1px',
              height: '40px',
              backgroundColor: 'rgba(255,255,255,0.2)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
