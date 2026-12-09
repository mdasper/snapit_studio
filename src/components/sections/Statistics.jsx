import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    value: 30,
    suffix: '+',
    label: 'Projects Completed',
    sublabel: 'Delivered across photo and video',
    icon: '🎬',
  },
  {
    value: 2,
    suffix: '+',
    label: 'Years',
    sublabel: 'Creating since 2025',
    icon: '📅',
  },
  {
    value: 15,
    suffix: '+',
    label: 'Clients',
    sublabel: 'Brands and people we have worked with',
    icon: '🤝',
  },
];

function StatCard({ value, suffix, label, sublabel, icon, animate, prefersReduced }) {
  const numberRef = useRef(null);

  useEffect(() => {
    if (!animate || prefersReduced) return;
    const el = numberRef.current;
    if (!el) return;

    const obj = { count: 0 };
    gsap.to(obj, {
      count: value,
      duration: 1.8,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = Math.round(obj.count) + suffix;
      },
      onComplete: () => {
        el.textContent = value + suffix;
      },
    });
  }, [animate, value, suffix, prefersReduced]);

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: '1.5rem',
        padding: 'clamp(2rem, 3.5vw, 2.75rem) clamp(1.5rem, 2.5vw, 2.25rem)',
        background: 'linear-gradient(145deg, rgba(16,40,44,0.72), rgba(27,67,72,0.42))',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(107,149,153,0.28)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        overflow: 'hidden',
        height: '100%',
        boxSizing: 'border-box',
        transition: prefersReduced ? 'none' : 'transform 0.3s ease, border-color 0.3s ease',
      }}
      onMouseEnter={(e) => {
        if (prefersReduced) return;
        e.currentTarget.style.borderColor = 'rgba(242,211,79,0.5)';
        e.currentTarget.style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={(e) => {
        if (prefersReduced) return;
        e.currentTarget.style.borderColor = 'rgba(107,149,153,0.28)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Faint outlined background number */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontFamily: 'var(--font-display)',
          fontWeight: 900,
          fontSize: 'clamp(5.5rem, 10vw, 8.5rem)',
          color: 'transparent',
          WebkitTextStroke: '1px rgba(107,149,153,0.1)',
          lineHeight: 1,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {value}{suffix}
      </span>

      {/* Icon badge */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          background: 'rgba(242,211,79,0.1)',
          border: '1px solid rgba(242,211,79,0.28)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.25rem',
          marginBottom: '1.25rem',
        }}
      >
        {icon}
      </div>

      {/* Large Gold Number */}
      <span
        ref={numberRef}
        style={{
          position: 'relative',
          zIndex: 1,
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: 'clamp(3.25rem, 6vw, 5rem)',
          color: 'var(--yellow)',
          lineHeight: 1,
          letterSpacing: '-0.03em',
          display: 'block',
          marginBottom: '0.85rem',
        }}
      >
        {prefersReduced ? value + suffix : '0' + suffix}
      </span>

      {/* Thin animated gold line */}
      <div
        aria-hidden="true"
        style={{
          position: 'relative',
          zIndex: 1,
          width: animate || prefersReduced ? '56px' : '0px',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, var(--yellow), transparent)',
          marginBottom: '1rem',
          transition: prefersReduced ? 'none' : 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
        }}
      />

      {/* Label */}
      <span
        style={{
          position: 'relative',
          zIndex: 1,
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 'clamp(1rem, 1.3vw, 1.15rem)',
          color: 'var(--cloud)',
          lineHeight: 1.3,
          marginBottom: '0.35rem',
        }}
      >
        {label}
      </span>

      {/* Supporting line */}
      <span
        style={{
          position: 'relative',
          zIndex: 1,
          fontFamily: 'var(--font-body)',
          fontSize: '0.82rem',
          color: 'rgba(238,240,238,0.65)',
          lineHeight: 1.45,
          maxWidth: '240px',
        }}
      >
        {sublabel}
      </span>
    </div>
  );
}

export default function Statistics() {
  const sectionRef = useRef(null);
  const [triggered, setTriggered] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (prefersReduced || isMobile) {
      setTriggered(true);
      return;
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => setTriggered(true),
        once: true,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="statistics"
      style={{
        background: 'var(--mid)',
        padding: 'clamp(5rem, 10vh, 9rem) clamp(1.25rem, 6vw, 6rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(242,211,79,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Section label */}
      <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vh, 4rem)', position: 'relative', zIndex: 1 }}>
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--teal)',
            fontWeight: 700,
          }}
        >
          By the Numbers
        </span>
      </div>

      {/* 3-column desktop / stacked mobile */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: 'clamp(1.25rem, 2.5vw, 2rem)',
          maxWidth: '1120px',
          margin: '0 auto',
          alignItems: 'stretch',
        }}
      >
        {STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} animate={triggered} prefersReduced={prefersReduced} />
        ))}
      </div>
    </section>
  );
}
