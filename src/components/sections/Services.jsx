import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import SplitReveal from '../ui/SplitReveal';
import { services } from '../../data/services';

gsap.registerPlugin(ScrollTrigger);

function ServiceRow({ service, index, onHover, isHovered, isMobile, prefersReduced }) {
  return (
    <Link
      to="/services"
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      style={{
        display: 'block',
        textDecoration: 'none',
        position: 'relative',
        borderBottom: '1px solid rgba(107,149,153,0.18)',
        padding: isMobile ? '1.5rem 0.75rem' : '1.75rem 1.25rem',
        minHeight: isMobile ? 'auto' : '116px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      {/* Soft radial gradient glow behind row on hover */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 30% 50%, rgba(242,211,79,0.08) 0%, rgba(107,149,153,0.04) 55%, transparent 100%)',
          opacity: isHovered ? 1 : 0,
          transition: prefersReduced ? 'none' : 'opacity 0.35s ease',
          pointerEvents: 'none',
        }}
      />

      {/* Expanding thin gold line at bottom on hover */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '1.5px',
          background: 'linear-gradient(90deg, var(--yellow), rgba(242,211,79,0.2))',
          transform: isHovered ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left center',
          transition: prefersReduced ? 'none' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'none',
        }}
      />

      {isMobile ? (
        /* Mobile Stack: Number + Title on top, Tags below, Arrow at bottom right */
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                fontSize: '1.65rem',
                lineHeight: 1,
                color: isHovered ? 'var(--yellow)' : 'transparent',
                WebkitTextStroke: isHovered ? '1px var(--yellow)' : '1px rgba(107,149,153,0.55)',
                minWidth: '2.5rem',
                transition: 'all 0.3s ease',
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <span style={{ fontSize: '1.2rem', lineHeight: 1 }}>{service.icon}</span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(1.25rem, 5vw, 1.5rem)',
                color: isHovered ? 'var(--yellow)' : 'var(--cloud)',
                margin: 0,
                lineHeight: 1.2,
              }}
            >
              {service.title}
            </h3>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', paddingLeft: '3.35rem' }}>
            {service.items.map((item, i) => (
              <span
                key={i}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.72rem',
                  color: 'rgba(238,240,238,0.8)',
                  background: 'rgba(107,149,153,0.12)',
                  border: '1px solid rgba(107,149,153,0.28)',
                  borderRadius: '100px',
                  padding: '0.25rem 0.7rem',
                }}
              >
                {item}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                border: '1.5px solid rgba(238,240,238,0.28)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--cloud)',
                fontSize: '0.95rem',
              }}
            >
              →
            </div>
          </div>
        </div>
      ) : (
        /* Desktop Strict 3-Column Grid: [Number] [Title + Icon] [Tags + Arrow] */
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'grid',
            gridTemplateColumns: '84px minmax(240px, 1fr) minmax(320px, 1.45fr)',
            alignItems: 'center',
            gap: '1.5rem',
            width: '100%',
          }}
        >
          {/* Col 1: Outlined/Ghost Number */}
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 'clamp(1.75rem, 2.4vw, 2.35rem)',
              lineHeight: 1,
              color: isHovered ? 'var(--yellow)' : 'transparent',
              WebkitTextStroke: isHovered ? '1px var(--yellow)' : '1px rgba(107,149,153,0.55)',
              transition: prefersReduced ? 'none' : 'all 0.3s ease',
              userSelect: 'none',
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>

          {/* Col 2: Icon + Title */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              transform: isHovered && !prefersReduced ? 'translateX(8px)' : 'translateX(0)',
              transition: prefersReduced ? 'none' : 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <span
              style={{
                fontSize: '1.35rem',
                lineHeight: 1,
                opacity: isHovered ? 1 : 0.75,
                transform: isHovered && !prefersReduced ? 'scale(1.12)' : 'scale(1)',
                transition: prefersReduced ? 'none' : 'all 0.3s ease',
              }}
            >
              {service.icon}
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: 'clamp(1.4rem, 2.2vw, 2.05rem)',
                color: isHovered ? 'var(--yellow)' : 'var(--cloud)',
                margin: 0,
                lineHeight: 1.2,
                letterSpacing: '-0.01em',
                transition: prefersReduced ? 'none' : 'color 0.3s ease',
              }}
            >
              {service.title}
            </h3>
          </div>

          {/* Col 3: Left-aligned wrapped tags + Right-aligned rotating arrow */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.45rem',
                maxWidth: '480px',
                justifyContent: 'flex-start',
              }}
            >
              {service.items.map((item, i) => (
                <span
                  key={i}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.73rem',
                    color: isHovered ? 'var(--cloud)' : 'rgba(238,240,238,0.72)',
                    background: isHovered ? 'rgba(242,211,79,0.12)' : 'rgba(107,149,153,0.08)',
                    border: `1px solid ${isHovered ? 'rgba(242,211,79,0.4)' : 'rgba(107,149,153,0.24)'}`,
                    borderRadius: '100px',
                    padding: '0.3rem 0.8rem',
                    letterSpacing: '0.02em',
                    transition: prefersReduced ? 'none' : 'all 0.3s ease',
                    transitionDelay: isHovered && !prefersReduced ? `${i * 45}ms` : '0ms',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>

            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: `1.5px solid ${isHovered ? 'var(--yellow)' : 'rgba(238,240,238,0.25)'}`,
                background: isHovered ? 'var(--yellow)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isHovered ? 'var(--deep)' : 'var(--cloud)',
                fontSize: '1.05rem',
                fontWeight: 700,
                flexShrink: 0,
                transform: isHovered && !prefersReduced ? 'rotate(-45deg)' : 'rotate(0deg)',
                transition: prefersReduced ? 'none' : 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              →
            </div>
          </div>
        </div>
      )}
    </Link>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (prefersReduced || isMobile) return;
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelectorAll('[data-row]'), {
        opacity: 0,
        y: 24,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [prefersReduced, isMobile]);

  return (
    <section
      ref={sectionRef}
      id="services"
      style={{
        background: 'var(--deep)',
        padding: isMobile ? '3.5rem clamp(1.25rem, 5vw, 2.5rem)' : 'clamp(4rem, 8vh, 8rem) clamp(1.5rem, 6vw, 6rem)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: isMobile ? '2rem' : '3.5rem' }}>
        <SplitReveal
          as="h2"
          trigger="scroll"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: isMobile ? '1.5rem' : 'clamp(1.5rem, 3vw, 2.4rem)',
            color: 'var(--cloud)',
            margin: 0,
          }}
        >
          Our Services
        </SplitReveal>
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.72rem',
            color: 'var(--teal)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          What we do
        </span>
      </div>

      <div style={{ borderTop: '1px solid rgba(107,149,153,0.18)' }}>
        {services.map((service, i) => (
          <div key={service.id} data-row>
            <ServiceRow
              service={service}
              index={i}
              onHover={setHoveredIndex}
              isHovered={hoveredIndex === i}
              isMobile={isMobile}
              prefersReduced={prefersReduced}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
