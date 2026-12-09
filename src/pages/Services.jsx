import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { services } from '../data/services';
import CtaFooter from '../components/sections/CtaFooter';

const serviceProcesses = [
  {
    id: 'reels-production',
    name: 'Reels Production',
    steps: [
      'Concept & Script',
      'Location & Shoot',
      'Video Editing (cuts, transitions, music sync)',
      'Final Delivery',
    ],
  },
  {
    id: 'video-editing',
    name: 'Video Editing',
    steps: [
      'Raw Footage Collection',
      'Rough Cut',
      'Color Correction & Sound/Music',
      'Final Export & Revisions',
    ],
  },
  {
    id: 'photography-model',
    name: 'Photography (Model Shoot)',
    steps: [
      'Concept & Moodboard',
      'Shoot Day',
      'Photo Selection',
      'Retouching & Delivery',
    ],
  },
  {
    id: 'product-shoot',
    name: 'Product Shoot (Cafe Food, Jewellery)',
    steps: [
      'Product Brief',
      'Styling & Lighting Setup',
      'Shoot',
      'Editing & Delivery',
    ],
  },
  {
    id: 'ads-shoot',
    name: 'Ads Shoot',
    steps: [
      'Brief & Concept',
      'Script/Storyboard',
      'Production',
      'Post-Production & Delivery',
    ],
  },
  {
    id: 'event-coverage',
    name: 'Corporate & Private Events Coverage',
    steps: [
      'Event Briefing',
      'Coverage on the Day',
      'Editing & Highlights',
      'Delivery',
    ],
  },
];

const gearArsenal = [
  {
    category: 'Cinema Cameras',
    items: ['Sony FX3', 'Sony A7R V', 'DJI Pocket 3', 'Sony ZV-E10'],
  },
  {
    category: 'Optics & Gimbal',
    items: [
      'Sony 24-105mm',
      'Sony 35mm',
      'Sony 50mm',
      'Sony 85mm',
      'Tamron 70-180mm',
      'Tamron 16-30mm',
      'Gimbal: DJI RS 4 Pro Combo',
      'Hollyland Pyro 7 Display Monitor',
      'Hollyland Pyro H (TX & RX)',
    ],
  },
  {
    category: 'Lighting & Grip',
    items: ['Tyfy 500W', 'Digitech 250W', 'RGB LC Light', 'Gobo Light'],
  },
];

const softwareTools = [
  'Adobe Premiere Pro',
  'DaVinci Resolve',
  'Avid Media Composer',
];

const otherServices = [
  {
    id: 'website-building',
    title: 'Website Building',
    icon: '🌐',
    description: 'Custom, fast, and responsive websites crafted to showcase your brand and convert visitors.',
  },
  {
    id: 'photo-frames',
    title: 'Photo Frames',
    icon: '🖼️',
    description: 'Premium custom-crafted photo frames to preserve your finest moments and studio portraits.',
  },
];

export default function Services() {
  const [activeProcessId, setActiveProcessId] = useState(serviceProcesses[0].id);
  const activeProcess = serviceProcesses.find((p) => p.id === activeProcessId) || serviceProcesses[0];

  return (
    <div style={{ width: '100%', backgroundColor: 'var(--deep)' }}>
      <main
        id="main-content"
        style={{
          minHeight: '100vh',
          paddingTop: '8rem',
          paddingBottom: '4rem',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        {/* Header - FULL WIDTH */}
        <div
          style={{
            width: '100%',
            padding: '0 clamp(1.5rem, 5vw, 6rem)',
            marginBottom: '4rem',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'var(--yellow)', display: 'inline-block' }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--teal)', fontWeight: 600 }}>
              Studio Capabilities // Tamil Nadu
            </span>
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 'clamp(3rem, 8vw, 7.5rem)',
              lineHeight: 1,
              letterSpacing: '-0.03em',
              color: 'var(--cloud)',
              marginBottom: '1.25rem',
            }}
          >
            Crafting Every <span style={{ color: 'var(--yellow)' }}>Medium.</span>
          </h1>
          <p
            style={{
              maxWidth: '56rem',
              fontSize: 'clamp(1rem, 1.6vw, 1.25rem)',
              lineHeight: 1.75,
              color: 'var(--teal)',
              opacity: 0.9,
            }}
          >
            Specializing in Ads Shoot, Reels Production, Short Films Making, and Video Editing. From viral social campaigns to theatrical cinema releases, our Tamil Nadu based studio builds productions with uncompromising craft.
          </p>
        </div>

        {/* 4 Flagship Service Discipline Cards - FULL WIDTH */}
        <div
          style={{
            width: '100%',
            padding: '0 clamp(1.5rem, 5vw, 6rem)',
            marginBottom: '6rem',
            boxSizing: 'border-box',
          }}
        >
          {services.map((svc, idx) => (
            <ServiceCard key={svc.id} svc={svc} idx={idx} />
          ))}
        </div>

        {/* Production Phases with Distinct Images - FULL WIDTH */}
        <div
          style={{
            width: '100%',
            padding: '0 clamp(1.5rem, 5vw, 6rem)',
            marginBottom: '6rem',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ textAlign: 'left', maxWidth: '40rem', marginBottom: '3.5rem' }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--yellow)', display: 'block', marginBottom: '0.5rem', fontWeight: 700 }}>
              The Methodology
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
                color: 'var(--cloud)',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              How We Direct Your Production
            </h2>
          </div>
          {/* Service Process Selector Tabs with Framer Motion layoutId */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.65rem',
              marginBottom: '3rem',
            }}
            role="tablist"
            aria-label="Select a service to view its production process"
          >
            {serviceProcesses.map((proc) => {
              const isSelected = proc.id === activeProcessId;
              return (
                <button
                  key={proc.id}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveProcessId(proc.id)}
                  style={{
                    position: 'relative',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    padding: '0.7rem 1.35rem',
                    borderRadius: '100px',
                    border: `1px solid ${isSelected ? 'var(--yellow)' : 'rgba(107,149,153,0.3)'}`,
                    backgroundColor: 'rgba(27,67,72,0.45)',
                    color: isSelected ? 'var(--deep)' : 'var(--cloud)',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    transition: 'color 0.25s ease, border-color 0.25s ease',
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeServiceTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundColor: 'var(--yellow)',
                        borderRadius: '100px',
                        zIndex: 0,
                      }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{proc.name}</span>
                </button>
              );
            })}
          </div>

          {/* Cinematic Timeline */}
          <div style={{ position: 'relative', width: '100%' }}>
            {/* Glowing gold connecting line */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '28px',
                left: '24px',
                right: '24px',
                height: '2px',
                background: 'linear-gradient(90deg, rgba(242,211,79,0.15), var(--yellow), rgba(242,211,79,0.15))',
                boxShadow: '0 0 12px rgba(242,211,79,0.35)',
                zIndex: 0,
                display: 'none',
              }}
              className="timeline-desktop-line"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeProcess.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                  gap: 'clamp(1.25rem, 2.5vw, 2rem)',
                  width: '100%',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                {activeProcess.steps.map((stepTitle, idx) => {
                  const stepIcons = ['🎯', '🎬', '⚡', '✨'];
                  return (
                    <motion.div
                      key={stepTitle}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.08 }}
                      style={{
                        position: 'relative',
                        borderRadius: '1.5rem',
                        background: 'linear-gradient(145deg, rgba(27,67,72,0.75), rgba(16,40,44,0.85))',
                        backdropFilter: 'blur(12px)',
                        border: '1px solid rgba(107,149,153,0.28)',
                        padding: '2rem 1.75rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '1.5rem',
                        overflow: 'hidden',
                        boxShadow: '0 14px 36px rgba(0,0,0,0.35)',
                        transition: 'border-color 0.3s ease, transform 0.3s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--yellow)';
                        e.currentTarget.style.transform = 'translateY(-5px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(107,149,153,0.28)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      {/* Viewfinder corner brackets */}
                      <span aria-hidden="true" style={{ position: 'absolute', top: '12px', left: '12px', width: '10px', height: '10px', borderTop: '1.5px solid rgba(242,211,79,0.45)', borderLeft: '1.5px solid rgba(242,211,79,0.45)' }} />
                      <span aria-hidden="true" style={{ position: 'absolute', bottom: '12px', right: '12px', width: '10px', height: '10px', borderBottom: '1.5px solid rgba(242,211,79,0.45)', borderRight: '1.5px solid rgba(242,211,79,0.45)' }} />

                      {/* Large faint step number */}
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          right: '1rem',
                          bottom: '-0.5rem',
                          fontFamily: 'var(--font-display)',
                          fontWeight: 900,
                          fontSize: '5rem',
                          color: 'transparent',
                          WebkitTextStroke: '1px rgba(107,149,153,0.12)',
                          lineHeight: 1,
                          pointerEvents: 'none',
                          userSelect: 'none',
                        }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 900,
                            fontSize: '0.8rem',
                            color: 'var(--deep)',
                            backgroundColor: 'var(--yellow)',
                            padding: '0.35rem 0.85rem',
                            borderRadius: '100px',
                            letterSpacing: '0.1em',
                            boxShadow: '0 0 14px rgba(242,211,79,0.35)',
                          }}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span style={{ fontSize: '1.25rem' }}>{stepIcons[idx % stepIcons.length]}</span>
                      </div>

                      <h3
                        style={{
                          position: 'relative',
                          zIndex: 1,
                          fontFamily: 'var(--font-display)',
                          fontWeight: 800,
                          fontSize: 'clamp(1.2rem, 1.9vw, 1.45rem)',
                          color: 'var(--cloud)',
                          margin: 0,
                          lineHeight: 1.3,
                        }}
                      >
                        {stepTitle}
                      </h3>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Gear Arsenal - FULL WIDTH */}
        <div
          style={{
            width: '100%',
            padding: '0 clamp(1.5rem, 5vw, 6rem)',
            marginBottom: '4rem',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              padding: 'clamp(2.5rem, 5vw, 4rem)',
              borderRadius: '1.5rem',
              backgroundColor: 'rgba(27,67,72,0.4)',
              border: '1px solid rgba(107,149,153,0.25)',
              width: '100%',
              boxSizing: 'border-box',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Ambient image backdrop */}
            <div
              style={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                width: '40%',
                height: '100%',
                backgroundImage: 'url(/media/studio_lights.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.12,
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '2.5rem',
                paddingBottom: '1.5rem',
                borderBottom: '1px solid rgba(107,149,153,0.2)',
              }}
            >
              <div>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--yellow)', display: 'block', marginBottom: '0.4rem', fontWeight: 700 }}>
                  Hardware & Tooling
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 900,
                    fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                    color: 'var(--cloud)',
                    letterSpacing: '-0.02em',
                    margin: 0,
                  }}
                >
                  Our Production Arsenal
                </h3>
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--teal)', letterSpacing: '0.08em', margin: 0 }}>
                Standard calibrated cinema kit stationed in Tamil Nadu.
              </p>
            </div>

            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                gap: '1.25rem',
                width: '100%',
              }}
            >
              {gearArsenal.map((g) => (
                <div
                  key={g.category}
                  style={{
                    padding: '1.5rem 1.75rem',
                    borderRadius: '1rem',
                    backgroundColor: 'rgba(16,40,44,0.75)',
                    border: '1px solid rgba(107,149,153,0.2)',
                    transition: 'border-color 0.25s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--yellow)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(107,149,153,0.2)'}
                >
                  <h5
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--yellow)',
                      marginBottom: '0.85rem',
                      fontWeight: 700,
                    }}
                  >
                    {g.category}
                  </h5>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {g.items.map((item) => (
                      <li
                        key={item}
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          color: 'var(--cloud)',
                          lineHeight: 1.45,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.55rem',
                        }}
                      >
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'var(--teal)', flexShrink: 0 }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Software Tools Section */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                marginTop: '2.5rem',
                paddingTop: '2rem',
                borderTop: '1px solid rgba(107,149,153,0.2)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--yellow)',
                  display: 'block',
                  marginBottom: '1rem',
                  fontWeight: 700,
                }}
              >
                Post-Production Tools
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                {softwareTools.map((tool) => (
                  <span
                    key={tool}
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      color: 'var(--cloud)',
                      backgroundColor: 'rgba(16,40,44,0.85)',
                      border: '1px solid rgba(107,149,153,0.3)',
                      borderRadius: '100px',
                      padding: '0.55rem 1.35rem',
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Other Services Section */}
        <div
          style={{
            width: '100%',
            padding: '0 clamp(1.5rem, 5vw, 6rem)',
            marginBottom: '4rem',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ marginBottom: '2.25rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem' }}>
            <div>
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--yellow)', display: 'block', marginBottom: '0.5rem', fontWeight: 700 }}>
                Beyond Production
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
                  color: 'var(--cloud)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                  margin: 0,
                }}
              >
                Other Services
              </h2>
            </div>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--teal)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600 }}>
              More coming soon
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: 'clamp(1.25rem, 2.5vw, 2rem)',
              width: '100%',
            }}
          >
            {otherServices.map((item) => (
              <div
                key={item.id}
                style={{
                  borderRadius: '1.5rem',
                  backgroundColor: 'var(--mid)',
                  border: '1px solid rgba(107,149,153,0.22)',
                  padding: '2rem 1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  transition: 'border-color 0.3s ease, transform 0.3s ease',
                  boxShadow: '0 12px 35px rgba(0,0,0,0.3)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--yellow)';
                  e.currentTarget.style.transform = 'translateY(-5px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(107,149,153,0.22)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ fontSize: '2rem', lineHeight: 1 }}>{item.icon}</div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '1.5rem',
                    color: 'var(--cloud)',
                    margin: 0,
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.92rem', color: 'rgba(238,240,238,0.8)', lineHeight: 1.55, margin: 0 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Fullscreen CTA + Directory Footer */}
      <CtaFooter
        eyebrow="PRODUCTION PACKAGES // TAMIL NADU STUDIO"
        titlePrefix="Bring your next campaign"
        titleHighlight="to reality."
        subtext="Whether you require commercial ad shoots, high-volume viral reels, narrative short films, or multi-format video editing, we engineer every frame to perfection."
        buttonText="Request Production Estimate"
        buttonIcon="⚡"
        buttonLink="/contact"
        auraColor="rgba(242,211,79,0.18)"
      />
    </div>
  );
}

function ServiceCard({ svc, idx }) {
  const [hovered, setHovered] = useState(false);
  const bgImg = svc.image || '/media/ads_shoot.jpg';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        borderRadius: '1.75rem',
        border: hovered ? '1px solid var(--yellow)' : '1px solid rgba(107,149,153,0.25)',
        backgroundColor: 'var(--mid)',
        marginBottom: '2.5rem',
        overflow: 'hidden',
        boxShadow: hovered ? '0 32px 80px rgba(0,0,0,0.5)' : '0 10px 35px rgba(0,0,0,0.25)',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        transform: hovered ? 'translateY(-4px)' : 'none',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      {/* Background Cinema Image with Dark Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${bgImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: hovered ? 0.35 : 0.18,
          transform: hovered ? 'scale(1.05)' : 'scale(1)',
          transition: 'all 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(27,67,72,0.92) 0%, rgba(16,40,44,0.95) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Giant Watermark Number */}
      <span
        style={{
          position: 'absolute',
          right: '2.5rem',
          top: '1.5rem',
          fontFamily: 'var(--font-display)',
          fontWeight: 900,
          fontSize: 'clamp(6rem, 14vw, 12rem)',
          lineHeight: 1,
          color: 'var(--cloud)',
          opacity: hovered ? 0.08 : 0.035,
          pointerEvents: 'none',
          userSelect: 'none',
          transition: 'opacity 0.4s ease',
        }}
      >
        0{idx + 1}
      </span>

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          padding: 'clamp(2.5rem, 5vw, 4.5rem)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
          gap: 'clamp(2rem, 4vw, 4rem)',
          alignItems: 'center',
        }}
      >
        {/* Left: title area */}
        <div>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>
            {svc.icon}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.72rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--yellow)',
              display: 'block',
              marginBottom: '0.6rem',
              fontWeight: 700,
            }}
          >
            Discipline 0{idx + 1}
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 'clamp(2rem, 4vw, 3.4rem)',
              letterSpacing: '-0.02em',
              color: 'var(--cloud)',
              marginBottom: '1.25rem',
              lineHeight: 1.1,
            }}
          >
            {svc.title}
          </h2>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.75, color: 'rgba(238,240,238,0.85)', marginBottom: '2rem', maxWidth: '38rem' }}>
            {svc.description}
          </p>
          <Link
            to="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontFamily: 'var(--font-body)',
              fontSize: '0.8rem',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--yellow)',
              textDecoration: 'none',
              borderBottom: '2px solid rgba(242,211,79,0.4)',
              paddingBottom: '0.3rem',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderBottomColor = 'var(--yellow)'}
            onMouseLeave={(e) => e.currentTarget.style.borderBottomColor = 'rgba(242,211,79,0.4)'}
          >
            Request Quote for {svc.title} →
          </Link>
        </div>

        {/* Right: specialisations grid */}
        <div
          style={{
            backgroundColor: 'rgba(16,40,44,0.7)',
            padding: 'clamp(1.5rem, 3vw, 2.5rem)',
            borderRadius: '1.25rem',
            border: '1px solid rgba(107,149,153,0.2)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <h4
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.72rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--teal)',
              marginBottom: '1.25rem',
              fontWeight: 700,
            }}
          >
            Included Specializations
          </h4>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))',
              gap: '0.75rem',
            }}
          >
            {svc.items.map((item) => (
              <div
                key={item}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.75rem 0.9rem',
                  borderRadius: '0.6rem',
                  backgroundColor: 'rgba(27,67,72,0.6)',
                  border: '1px solid rgba(107,149,153,0.2)',
                  fontSize: '0.88rem',
                  color: 'var(--cloud)',
                  transition: 'border-color 0.2s, background-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--yellow)';
                  e.currentTarget.style.backgroundColor = 'rgba(27,67,72,0.9)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(107,149,153,0.2)';
                  e.currentTarget.style.backgroundColor = 'rgba(27,67,72,0.6)';
                }}
              >
                <span style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: 'var(--yellow)', flexShrink: 0 }} />
                <span style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
