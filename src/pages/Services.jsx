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

        {/* Gear Arsenal - BENTO GRID */}
        <div
          style={{
            width: '100%',
            padding: '0 clamp(1.5rem, 5vw, 6rem)',
            marginBottom: '4.5rem',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              padding: 'clamp(2rem, 4.5vw, 3.5rem)',
              borderRadius: '1.5rem',
              backgroundColor: 'rgba(27,67,72,0.38)',
              border: '1px solid rgba(107,149,153,0.25)',
              width: '100%',
              boxSizing: 'border-box',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Ambient image backdrop */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                width: '40%',
                height: '100%',
                backgroundImage: 'url(/media/studio_lights.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.1,
                pointerEvents: 'none',
              }}
            />

            {/* Section Heading */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '2.25rem',
                paddingBottom: '1.5rem',
                borderBottom: '1px solid rgba(107,149,153,0.2)',
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--yellow)',
                    display: 'block',
                    marginBottom: '0.45rem',
                    fontWeight: 700,
                  }}
                >
                  Hardware & Tooling
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 900,
                    fontSize: 'clamp(1.8rem, 3.8vw, 2.75rem)',
                    color: 'var(--cloud)',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.12,
                    margin: 0,
                  }}
                >
                  Our Production Arsenal
                </h3>
              </div>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.88rem',
                  color: 'var(--teal)',
                  letterSpacing: '0.06em',
                  margin: 0,
                }}
              >
                Standard calibrated cinema kit stationed in Tamil Nadu.
              </p>
            </div>

            {/* 12-Column Bento Grid */}
            <div className="arsenal-bento-grid" style={{ position: 'relative', zIndex: 1 }}>
              {(() => {
                const cameras = gearArsenal.find((g) => g.category === 'Cinema Cameras');
                const lighting = gearArsenal.find((g) => g.category === 'Lighting & Grip');
                const optics = gearArsenal.find((g) => g.category === 'Optics & Gimbal');
                const lenses = optics ? optics.items.filter((i) => i.includes('Sony') || i.includes('Tamron')) : [];
                const support = optics ? optics.items.filter((i) => !i.includes('Sony') && !i.includes('Tamron')) : [];

                const handleSpotlight = (e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
                };

                return (
                  <>
                    {/* Cinema Cameras (Left Top-Left) */}
                    {cameras && (
                      <div
                        className="arsenal-card arsenal-cameras"
                        onMouseMove={handleSpotlight}
                      >
                        <div className="arsenal-spotlight" aria-hidden="true" />
                        <div className="arsenal-card-head">
                          <div className="arsenal-card-title-wrap">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--yellow)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M23 7l-7 5 7 5V7z" />
                              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                            </svg>
                            <h5 className="arsenal-card-title">{cameras.category}</h5>
                          </div>
                          <span className="arsenal-count-badge">{cameras.items.length} items</span>
                        </div>
                        <div className="arsenal-2x2-grid">
                          {cameras.items.map((item) => (
                            <div key={item} className="arsenal-item-tile">
                              <span className="arsenal-gold-dot" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Lighting & Grip (Left Top-Right) */}
                    {lighting && (
                      <div
                        className="arsenal-card arsenal-lighting"
                        onMouseMove={handleSpotlight}
                      >
                        <div className="arsenal-spotlight" aria-hidden="true" />
                        <div className="arsenal-card-head">
                          <div className="arsenal-card-title-wrap">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--yellow)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M9 18h6" />
                              <path d="M10 22h4" />
                              <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
                            </svg>
                            <h5 className="arsenal-card-title">{lighting.category}</h5>
                          </div>
                          <span className="arsenal-count-badge">{lighting.items.length} items</span>
                        </div>
                        <div className="arsenal-2x2-grid">
                          {lighting.items.map((item) => (
                            <div key={item} className="arsenal-item-tile">
                              <span className="arsenal-gold-dot" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Optics & Gimbal (Right Tall Card spanning both rows) */}
                    {optics && (
                      <div
                        className="arsenal-card arsenal-optics"
                        onMouseMove={handleSpotlight}
                      >
                        <div className="arsenal-spotlight" aria-hidden="true" />
                        <div className="arsenal-card-head">
                          <div className="arsenal-card-title-wrap">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--yellow)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <circle cx="12" cy="12" r="10" />
                              <line x1="14.31" y1="8" x2="20.05" y2="17.94" />
                              <line x1="9.69" y1="8" x2="21.17" y2="8" />
                              <line x1="7.38" y1="12" x2="13.12" y2="2.06" />
                              <line x1="9.69" y1="16" x2="3.95" y2="6.06" />
                              <line x1="14.31" y1="16" x2="2.83" y2="16" />
                              <line x1="16.62" y1="12" x2="10.88" y2="21.94" />
                            </svg>
                            <h5 className="arsenal-card-title">{optics.category}</h5>
                          </div>
                          <span className="arsenal-count-badge">{optics.items.length} items</span>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', flex: 1, justifyContent: 'space-between' }}>
                          <div>
                            <span className="arsenal-sublabel">Lenses</span>
                            <div className="arsenal-2x2-grid">
                              {lenses.map((item) => (
                                <div key={item} className="arsenal-item-tile">
                                  <span className="arsenal-gold-dot" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div style={{ height: '1px', background: 'rgba(107,149,153,0.2)' }} />

                          <div>
                            <span className="arsenal-sublabel">Support & Monitoring</span>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                              {support.map((item) => (
                                <li key={item} className="arsenal-item-tile" style={{ justifyContent: 'flex-start' }}>
                                  <span className="arsenal-gold-dot" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Post-Production Tools (Left Bottom Wide Card) */}
                    <div
                      className="arsenal-card arsenal-tools"
                      onMouseMove={handleSpotlight}
                    >
                      <div className="arsenal-spotlight" aria-hidden="true" />
                      <div className="arsenal-card-head">
                        <div className="arsenal-card-title-wrap">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--yellow)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
                            <line x1="7" y1="2" x2="7" y2="22" />
                            <line x1="17" y1="2" x2="17" y2="22" />
                            <line x1="2" y1="12" x2="22" y2="12" />
                          </svg>
                          <h5 className="arsenal-card-title">Post-Production Tools</h5>
                        </div>
                        <span className="arsenal-count-badge">{softwareTools.length} tools</span>
                      </div>
                      <div className="arsenal-tools-row">
                        {softwareTools.map((tool) => (
                          <div key={tool} className="arsenal-tool-chip">
                            <span className="arsenal-gold-dot" />
                            <span>{tool}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>

          <style>{`
            .arsenal-bento-grid {
              display: grid;
              grid-template-columns: 1fr;
              gap: 24px;
            }
            @media (min-width: 768px) {
              .arsenal-bento-grid {
                grid-template-columns: repeat(2, 1fr);
              }
              .arsenal-optics,
              .arsenal-tools {
                grid-column: 1 / -1;
              }
            }
            @media (min-width: 1024px) {
              .arsenal-bento-grid {
                grid-template-columns: repeat(12, 1fr);
                grid-auto-rows: auto;
              }
              .arsenal-cameras {
                grid-column: 1 / span 4;
                grid-row: 1;
              }
              .arsenal-lighting {
                grid-column: 5 / span 3;
                grid-row: 1;
              }
              .arsenal-tools {
                grid-column: 1 / span 7;
                grid-row: 2;
              }
              .arsenal-optics {
                grid-column: 8 / span 5;
                grid-row: 1 / span 2;
              }
            }
            .arsenal-card {
              position: relative;
              padding: 1.75rem;
              border-radius: 1.25rem;
              background: linear-gradient(145deg, rgba(16,40,44,0.88), rgba(27,67,72,0.48));
              border: 1px solid rgba(107,149,153,0.24);
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              gap: 1.25rem;
              overflow: hidden;
              box-sizing: border-box;
              transition: border-color 0.25s ease, transform 0.25s ease;
            }
            .arsenal-card:hover {
              border-color: var(--yellow);
              transform: translateY(-3px);
            }
            .arsenal-spotlight {
              position: absolute;
              inset: 0;
              background: radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(242,211,79,0.08), transparent 70%);
              opacity: 0;
              transition: opacity 0.3s ease;
              pointer-events: none;
            }
            @media (hover: hover) {
              .arsenal-card:hover .arsenal-spotlight {
                opacity: 1;
              }
            }
            .arsenal-card-head {
              position: relative;
              z-index: 1;
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 0.75rem;
            }
            .arsenal-card-title-wrap {
              display: flex;
              align-items: center;
              gap: 0.6rem;
            }
            .arsenal-card-title {
              font-family: var(--font-body);
              font-size: 0.74rem;
              letter-spacing: 0.18em;
              text-transform: uppercase;
              color: var(--yellow);
              margin: 0;
              font-weight: 700;
            }
            .arsenal-count-badge {
              font-family: var(--font-body);
              font-size: 0.68rem;
              font-weight: 700;
              color: var(--yellow);
              background: rgba(242,211,79,0.12);
              border: 1px solid rgba(242,211,79,0.3);
              border-radius: 100px;
              padding: 0.2rem 0.65rem;
              white-space: nowrap;
            }
            .arsenal-sublabel {
              font-family: var(--font-body);
              font-size: 0.68rem;
              letter-spacing: 0.14em;
              text-transform: uppercase;
              color: var(--teal);
              font-weight: 700;
              display: block;
              margin-bottom: 0.6rem;
            }
            .arsenal-2x2-grid {
              position: relative;
              z-index: 1;
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 0.65rem;
              flex: 1;
              align-content: stretch;
            }
            .arsenal-item-tile {
              display: flex;
              align-items: center;
              gap: 0.55rem;
              padding: 0.7rem 0.85rem;
              border-radius: 0.75rem;
              background: rgba(16,40,44,0.65);
              border: 1px solid rgba(107,149,153,0.2);
              font-family: var(--font-body);
              font-size: 0.85rem;
              font-weight: 600;
              color: var(--cloud);
              line-height: 1.3;
              transition: border-color 0.2s ease, background 0.2s ease;
            }
            .arsenal-item-tile:hover {
              border-color: rgba(242,211,79,0.45);
              background: rgba(242,211,79,0.06);
            }
            .arsenal-gold-dot {
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: var(--yellow);
              flex-shrink: 0;
            }
            .arsenal-tools-row {
              position: relative;
              z-index: 1;
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
              gap: 0.85rem;
            }
            .arsenal-tool-chip {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 0.6rem;
              padding: 0.85rem 1.15rem;
              border-radius: 100px;
              background: rgba(16,40,44,0.85);
              border: 1px solid rgba(107,149,153,0.3);
              font-family: var(--font-display);
              font-size: 0.92rem;
              font-weight: 700;
              color: var(--cloud);
              transition: border-color 0.25s ease, box-shadow 0.25s ease;
            }
            .arsenal-tool-chip:hover {
              border-color: var(--yellow);
              box-shadow: 0 0 18px rgba(242,211,79,0.18);
            }
            @media (prefers-reduced-motion: reduce) {
              .arsenal-card, .arsenal-spotlight, .arsenal-item-tile, .arsenal-tool-chip {
                transition: none !important;
                transform: none !important;
              }
            }
          `}</style>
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
