import { useEffect } from 'react'

type Page =
  | 'home'
  | 'about'
  | 'services'
  | 'contact'
  | 'careers'
  | 'industries'
  | 'locations'

function useRv() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries =>
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            obs.unobserve(entry.target)
          }
        }),
      {
        threshold: 0.10,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    document
      .querySelectorAll('.rv,.rv-left,.rv-scale')
      .forEach(el => obs.observe(el))

    return () => obs.disconnect()
  }, [])
}

const differences = [
  [
    '01',
    'Infrastructure First',
    'We start with the technical foundation — deliverability, SMTP and authentication — before strategy. Most agencies skip this entirely.',
  ],
  [
    '02',
    'Full-Stack Email',
    'Strategy, creative, automation, infrastructure and analytics under one roof — no fragmented vendor relationships.',
  ],
  [
    '03',
    'Data-Driven Always',
    'Every decision is grounded in performance data — not intuition, trend reports or industry averages.',
  ],
  [
    '04',
    'Transparent Reporting',
    "You see exactly what's happening across every metric. No black boxes, no vanity metrics, no spin.",
  ],
  [
    '05',
    'Scalable by Design',
    "We build for where you're going, not just where you are. Every system is designed to scale without degrading.",
  ],
  [
    '06',
    'Results-Owned',
    'We measure success the way you do — revenue, retention and ROI. Not open rates as an end in themselves.',
  ],
]

export default function About({
  navigate,
}: {
  navigate: (p: Page) => void
}) {
  useRv()

  return (
    <div
      className="about-page"
      style={{
        background: '#323232',
        color: '#fff',
        width: '100%',
        maxWidth: '100%',
        overflowX: 'hidden',
      }}
    >

      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        className="about-hero"
        style={{
          minHeight: '760px',
          paddingTop: 148,
          paddingBottom: 100,
          background:
            'linear-gradient(180deg,#1e1e1e 0%,#242424 58%,#323232 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div
          className="glow-blob"
          style={{
            width: 850,
            height: 700,
            background:
              'radial-gradient(ellipse,rgba(255,97,1,0.10) 0%,transparent 65%)',
            top: '-15%',
            right: '-8%',
          }}
        />

        <div
          className="grid-overlay"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.45,
          }}
        />

        <div
          className="cx about-hero-inner"
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'grid',
            gridTemplateColumns: '1.08fr 0.92fr',
            gap: 70,
            alignItems: 'center',
          }}
        >

          {/* =================================================
              HERO — LEFT
          ================================================= */}

          <div className="about-hero-copy">

            <span
              className="eyebrow rv"
              style={{
                marginBottom: 26,
                display: 'flex',
              }}
            >
              WHO WE ARE
            </span>

            <h1
              className="font-serif rv d1"
              style={{
                fontSize: 'clamp(48px,5vw,100px)',
                fontWeight: 700,
                color: '#fff',
                lineHeight: 0.94,
                letterSpacing: '-0.035em',
                marginBottom: 32,
              }}
            >
              EMAIL
              <br />

              <span>
                PERFORMANCE
              </span>

              <br />

              <span
                style={{
                  color: 'var(--orange)',
                  fontStyle: 'italic',
                  fontSize: '0.78em',
                }}
              >
                REIMAGINED.
              </span>
            </h1>

            <p
              className="rv d2"
              style={{
                fontSize: 15,
                color: 'rgba(255,255,255,0.48)',
                lineHeight: 1.85,
                maxWidth: 560,
                marginBottom: 42,
              }}
            >
              OSPREON MEDIA was built on a single conviction:
              most businesses are dramatically underperforming
              their email channel — and we have the infrastructure
              and expertise to fix it.
            </p>

            <div
              className="rv d3 about-hero-meta"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 1,
                  background: 'var(--orange)',
                  flexShrink: 0,
                }}
              />

              <span
                style={{
                  fontSize: 10,
                  letterSpacing: '0.18em',
                  color: 'rgba(255,255,255,0.32)',
                }}
              >
                STRATEGY / INFRASTRUCTURE / PERFORMANCE
              </span>
            </div>

          </div>


          {/* =================================================
              HERO — RIGHT / ABOUT SYSTEM VISUAL
          ================================================= */}

          <div
            className="rv-scale about-hero-art"
            style={{
              height: 500,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >

            {/* Main image */}

            <div className="about-photo-frame">

              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1000&h=1200&fit=crop&auto=format"
                alt="OSPREON team collaboration"
                className="about-photo"
              />

              <div className="about-photo-overlay" />

              {/* Image label */}

              <div className="about-photo-label">
                <span>OSPREON MEDIA</span>
                <span>EST. / PERFORMANCE</span>
              </div>

            </div>


            {/* Orange vertical accent */}

            <div className="about-hero-accent">
              <span />
              <span>ABOUT</span>
            </div>


            {/* Floating information card */}

            <div className="about-info-card">

              <div className="about-info-card-top">
                <span>OUR APPROACH</span>
                <span>●</span>
              </div>

              <div
                className="font-serif"
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#fff',
                  lineHeight: 1.3,
                  marginTop: 12,
                }}
              >
                Strategy meets
                <br />
                infrastructure.
              </div>

              <div
                style={{
                  width: 30,
                  height: 1,
                  background: 'var(--orange)',
                  marginTop: 18,
                }}
              />

            </div>


            {/* Bottom coordinates */}

            <div className="about-coordinates">
              <span>28.6139° N</span>
              <span>77.2090° E</span>
            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          MISSION
      ===================================================== */}

      <section
        className="sp about-mission"
        style={{
          background: '#282828',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div
          className="cx about-mission-inner"
          style={{
            position: 'relative',
            zIndex: 1,
          }}
        >

          <div
            className="about-mission-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '0.95fr 1.05fr',
              gap: 90,
              alignItems: 'start',
            }}
          >

            {/* =================================================
                MISSION — LEFT
            ================================================= */}

            <div className="about-mission-copy">

              <span
                className="eyebrow rv"
                style={{
                  marginBottom: 26,
                  display: 'flex',
                }}
              >
                OUR MISSION
              </span>

              <div
                className="font-serif rv d1"
                style={{
                  fontSize: 'clamp(52px,7vw,90px)',
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.06)',
                  lineHeight: 0.8,
                  marginBottom: 32,
                }}
              >
                01
              </div>

              <h2
                className="font-serif rv d2"
                style={{
                  fontSize: 'clamp(30px,4vw,54px)',
                  fontWeight: 700,
                  color: '#fff',
                  lineHeight: 1.16,
                  margin: 0,
                }}
              >
                Make email the
                <span
                  style={{
                    color: 'var(--orange)',
                  }}
                >
                  {' '}
                  most reliable
                </span>{' '}
                growth channel.
              </h2>

            </div>


            {/* =================================================
                MISSION — RIGHT
            ================================================= */}

            <div
              className="about-mission-content"
              style={{
                paddingTop: 55,
              }}
            >

              <div
                className="rv d2"
                style={{
                  height: 1,
                  width: '100%',
                  background:
                    'rgba(255,255,255,0.08)',
                  marginBottom: 30,
                }}
              />

              <p
                className="rv d2"
                style={{
                  fontSize: 16,
                  color: 'rgba(255,255,255,0.52)',
                  lineHeight: 1.90,
                  marginBottom: 30,
                }}
              >
                We're not a traditional agency that designs
                campaigns and presses send. We engineer the
                complete email growth system — from the
                technical infrastructure that delivers reliably
                to the strategy that converts consistently.
              </p>

              <p
                className="rv d3"
                style={{
                  fontSize: 16,
                  color: 'rgba(255,255,255,0.34)',
                  lineHeight: 1.90,
                }}
              >
                Our clients are companies that take growth
                seriously: e-commerce brands scaling revenue,
                SaaS companies reducing churn, healthcare
                providers improving engagement, and financial
                services building lasting customer relationships.
              </p>

              <div
                className="rv d3 about-mission-pillars"
                style={{
                  marginTop: 38,
                  display: 'flex',
                  gap: 32,
                }}
              >

                {[
                  ['01', 'STRATEGY'],
                  ['02', 'SYSTEMS'],
                  ['03', 'SCALE'],
                ].map(([n, t]) => (
                  <div
                    key={n}
                    className="about-mission-pillar"
                  >

                    <div
                      style={{
                        fontFamily: 'var(--serif)',
                        fontSize: 22,
                        fontWeight: 700,
                        color: 'var(--orange)',
                      }}
                    >
                      {n}
                    </div>

                    <div
                      style={{
                        marginTop: 4,
                        fontSize: 9,
                        letterSpacing: '0.15em',
                        color:
                          'rgba(255,255,255,0.30)',
                      }}
                    >
                      {t}
                    </div>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          OSPREON DIFFERENCE
      ===================================================== */}

      <section
        className="sp about-difference"
        style={{
          background: '#323232',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div
          className="cx about-difference-inner"
          style={{
            position: 'relative',
            zIndex: 1,
          }}
        >

          <div
            className="about-difference-header"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 40,
              marginBottom: 48,
            }}
          >

            <div>

              <span
                className="eyebrow rv"
                style={{
                  marginBottom: 18,
                  display: 'flex',
                }}
              >
                THE OSPREON DIFFERENCE
              </span>

              <h2
                className="font-serif rv d1"
                style={{
                  fontSize: 'clamp(34px,4.5vw,60px)',
                  fontWeight: 700,
                  color: '#fff',
                  lineHeight: 1.05,
                  margin: 0,
                }}
              >
                Built
                <span
                  style={{
                    color: 'var(--orange)',
                    fontStyle: 'italic',
                  }}
                >
                  {' '}
                  differently.
                </span>
              </h2>

            </div>

            <div
              className="rv d2 about-difference-description"
              style={{
                maxWidth: 350,
                fontSize: 14,
                color:
                  'rgba(255,255,255,0.34)',
                lineHeight: 1.75,
              }}
            >
              Six principles that define how we
              approach email performance.
            </div>

          </div>


          <div
            className="about-difference-grid"
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(3,1fr)',
              gap: 2,
            }}
          >

            {differences.map(
              ([n, t, d], i) => (
                <div
                  key={n}
                  className="about-difference-card rv"
                  style={{
                    transitionDelay:
                      `${i * 0.07}s`,
                  }}
                >

                  <div
                    className="about-card-number"
                  >
                    {n}
                  </div>

                  <div
                    className="about-card-line"
                  />

                  <h3
                    className="font-serif"
                  >
                    {t}
                  </h3>

                  <p>
                    {d}
                  </p>

                  <div
                    className="about-card-arrow"
                  >
                    ➜
                  </div>

                </div>
              )
            )}

          </div>

        </div>
      </section>

            {/* =====================================================
          PEOPLE
      ===================================================== */}

      <section
        className="about-people"
        style={{
          background: '#242424',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div
          className="about-people-grid"
          style={{
            display: 'grid',
            gridTemplateColumns:
              '1.05fr 0.95fr',
          }}
        >

          {/* =================================================
              PEOPLE — IMAGE
          ================================================= */}

          <div
            className="about-people-image"
            style={{
              position: 'relative',
              minHeight: 580,
            }}
          >

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=900&fit=crop&auto=format"
              alt="OSPREON team"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter:
                  'brightness(0.38) saturate(0.55)',
                display: 'block',
              }}
            />

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(90deg,rgba(36,36,36,0.05) 45%,#242424 100%)',
              }}
            />

            <div
              className="about-people-image-label"
              style={{
                position: 'absolute',
                left: 38,
                bottom: 32,
              }}
            >

              <div
                style={{
                  fontFamily: 'var(--serif)',
                  fontSize: 72,
                  fontWeight: 700,
                  lineHeight: 0.8,
                  color:
                    'rgba(255,97,1,0.18)',
                }}
              >
                02
              </div>

              <div
                style={{
                  marginTop: 14,
                  fontSize: 9,
                  letterSpacing: '0.18em',
                  color:
                    'rgba(255,255,255,0.35)',
                }}
              >
                PEOPLE / CULTURE / EXPERTISE
              </div>

            </div>

          </div>


          {/* =================================================
              PEOPLE — CONTENT
          ================================================= */}

          <div
            className="about-people-content"
            style={{
              padding:
                '90px clamp(40px,6vw,100px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >

            <span
              className="eyebrow rv"
              style={{
                marginBottom: 24,
                display: 'flex',
              }}
            >
              OUR PEOPLE
            </span>

            <h2
              className="font-serif rv d1"
              style={{
                fontSize:
                  'clamp(28px,3.5vw,48px)',
                fontWeight: 700,
                color: '#fff',
                lineHeight: 1.18,
                marginBottom: 24,
              }}
            >
              Email engineers,
              strategists and
              <span
                style={{
                  color: 'var(--orange)',
                }}
              >
                {' '}
                growth builders.
              </span>
            </h2>

            <p
              className="rv d2"
              style={{
                fontSize: 16,
                color:
                  'rgba(255,255,255,0.45)',
                lineHeight: 1.88,
                marginBottom: 38,
                maxWidth: 460,
              }}
            >
              Across Delhi, Mumbai, Bangalore
              and beyond — our specialists combine
              deep technical expertise with a genuine
              obsession for measurable performance.
            </p>


            {/* PEOPLE STATS */}

            <div
              className="rv d2 about-people-stats"
              style={{
                borderTop:
                  '1px solid rgba(255,255,255,0.08)',
                paddingTop: 22,
                marginBottom: 32,
                display: 'flex',
                gap: 36,
              }}
            >

              <div className="about-people-stat">

                <strong
                  className="font-serif"
                  style={{
                    fontSize: 26,
                    color: '#fff',
                  }}
                >
                  10+
                </strong>

                <div
                  style={{
                    marginTop: 4,
                    fontSize: 9,
                    letterSpacing:
                      '0.14em',
                    color:
                      'rgba(255,255,255,0.30)',
                  }}
                >
                  LOCATIONS
                </div>

              </div>


              <div className="about-people-stat">

                <strong
                  className="font-serif"
                  style={{
                    fontSize: 26,
                    color: '#fff',
                  }}
                >
                  24/7
                </strong>

                <div
                  style={{
                    marginTop: 4,
                    fontSize: 9,
                    letterSpacing:
                      '0.14em',
                    color:
                      'rgba(255,255,255,0.30)',
                  }}
                >
                  PERFORMANCE
                </div>

              </div>


              <div className="about-people-stat">

                <strong
                  className="font-serif"
                  style={{
                    fontSize: 26,
                    color: '#fff',
                  }}
                >
                  01
                </strong>

                <div
                  style={{
                    marginTop: 4,
                    fontSize: 9,
                    letterSpacing:
                      '0.14em',
                    color:
                      'rgba(255,255,255,0.30)',
                  }}
                >
                  MISSION
                </div>

              </div>

            </div>


            {/* JOIN TEAM */}

            <button
              className="cta-primary rv d3 about-people-cta"
              style={{
                alignSelf: 'flex-start',
              }}
              onClick={() =>
                navigate('careers')
              }
            >
              JOIN THE TEAM
              <span className="arr">
                ➜
              </span>
            </button>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section
        className="sp-xl about-final-cta"
        style={{
          background: '#1e1e1e',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div
          className="glow-blob"
          style={{
            width: 650,
            height: 650,
            background:
              'radial-gradient(circle,rgba(255,97,1,0.13) 0%,transparent 62%)',
            top: '50%',
            left: '50%',
            transform:
              'translate(-50%,-50%)',
            animation:
              'pulse-glow 3s ease-in-out infinite',
          }}
        />

        <div
          className="cx about-final-cta-inner"
          style={{
            position: 'relative',
            zIndex: 1,
          }}
        >

          <span
            className="eyebrow rv"
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: 24,
            }}
          >
            THE NEXT MOVE
          </span>

          <h2
            className="font-serif rv d1"
            style={{
              fontSize:
                'clamp(38px,5.5vw,76px)',
              fontWeight: 700,
              color: '#fff',
              lineHeight: 1.04,
              marginBottom: 22,
            }}
          >
            Ready to
            <br />

            <span
              style={{
                color: 'var(--orange)',
                fontStyle: 'italic',
              }}
            >
              grow together?
            </span>
          </h2>

          <p
            className="rv d2"
            style={{
              fontSize: 17,
              color:
                'rgba(255,255,255,0.40)',
              marginBottom: 46,
            }}
          >
            Let's start with a conversation
            about your goals.
          </p>

          <button
            className="cta-primary rv d3 about-final-cta-button"
            style={{
              padding: '18px 44px',
            }}
            onClick={() =>
              navigate('contact')
            }
          >
            START A CONVERSATION
            <span className="arr">
              ➜
            </span>
          </button>

        </div>

      </section>


      {/* =====================================================
          ABOUT MOBILE RESPONSIVE
      ===================================================== */}

      <style>{`

        @media screen and (max-width: 768px) {

          /* GLOBAL */

          .about-page {
            width: 100%;
            max-width: 100%;
            overflow-x: hidden;
          }

          .about-page .cx {
            width: 100%;
            max-width: 100%;
            box-sizing: border-box;
          }


          /* HERO */

          .about-hero {
            min-height: auto !important;
            padding-top: 92px !important;
            padding-bottom: 60px !important;
          }

          .about-hero-inner {
            display: flex !important;
            flex-direction: column !important;
            gap: 34px !important;
            align-items: stretch !important;
          }

          .about-hero-copy {
            width: 100% !important;
          }

          .about-hero h1 {
            font-size: clamp(
              42px,
              12.5vw,
              62px
            ) !important;

            line-height: .94 !important;
            letter-spacing: -.04em !important;

            margin-bottom: 25px !important;
          }

          .about-hero p {
            max-width: 100% !important;
            font-size: 14px !important;
            line-height: 1.75 !important;
            margin-bottom: 30px !important;
          }

          .about-hero-meta {
            gap: 12px !important;
          }

          .about-hero-meta span {
            font-size: 8px !important;
            line-height: 1.5 !important;
          }


          /* HERO IMAGE */

          .about-hero-art {
            width: 100% !important;
            height: 365px !important;

            min-height: 365px !important;

            margin: 0 auto !important;

            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
          }

          .about-photo-frame {
            width: min(72vw, 270px) !important;
            height: 325px !important;

            left: 50% !important;
            right: auto !important;

            transform: translateX(-50%) !important;
          }

          .about-photo {
            width: 100% !important;
            height: 100% !important;
            object-fit: cover !important;
          }

          .about-info-card {
            right: 0 !important;
            bottom: 0 !important;

            transform: scale(.78) !important;
            transform-origin: bottom right !important;
          }

          .about-hero-accent {
            transform: scale(.78) !important;
            transform-origin: center !important;
          }

          .about-coordinates {
            transform: scale(.78) !important;
            transform-origin: bottom center !important;
          }


          /* MISSION */

          .about-mission {
            padding-top: 62px !important;
            padding-bottom: 62px !important;
          }

          .about-mission-grid {
            display: flex !important;
            flex-direction: column !important;
            gap: 38px !important;
          }

          .about-mission-copy,
          .about-mission-content {
            width: 100% !important;
            max-width: 100% !important;
          }

          .about-mission-content {
            padding-top: 0 !important;
          }

          .about-mission h2 {
            font-size: clamp(
              31px,
              9vw,
              46px
            ) !important;

            line-height: 1.12 !important;
          }

          .about-mission-content p {
            font-size: 14px !important;
            line-height: 1.8 !important;
          }

          .about-mission-pillars {
            width: 100% !important;
            gap: 0 !important;

            justify-content: space-between !important;
          }

          .about-mission-pillar {
            min-width: 0 !important;
          }


          /* DIFFERENCE */

          .about-difference {
            padding-top: 62px !important;
            padding-bottom: 62px !important;
          }

          .about-difference-header {
            flex-direction: column !important;
            align-items: flex-start !important;

            gap: 16px !important;

            margin-bottom: 30px !important;
          }

          .about-difference-description {
            max-width: 100% !important;
            font-size: 13px !important;
          }

          .about-difference-grid {
            display: grid !important;

            grid-template-columns: 1fr !important;

            gap: 2px !important;
          }

          .about-difference-card {
            width: 100% !important;
            min-width: 0 !important;

            min-height: 230px !important;

            padding: 27px 22px 42px !important;
          }


          /* PEOPLE */

          .about-people {
            width: 100% !important;
          }

          .about-people-grid {
            display: flex !important;
            flex-direction: column !important;
          }

          .about-people-image {
            width: 100% !important;

            min-height: 300px !important;
            height: 300px !important;
          }

          .about-people-image-label {
            left: 20px !important;
            bottom: 22px !important;
          }

          .about-people-image-label > div:first-child {
            font-size: 55px !important;
          }

          .about-people-content {
            width: 100% !important;

            padding: 60px 20px !important;
          }

          .about-people-content h2 {
            font-size: clamp(
              30px,
              8.5vw,
              45px
            ) !important;

            line-height: 1.12 !important;
          }

          .about-people-content p {
            font-size: 14px !important;
            line-height: 1.8 !important;
          }

          .about-people-stats {
            width: 100% !important;

            gap: 0 !important;

            justify-content: space-between !important;
          }

          .about-people-stat {
            min-width: 0 !important;
          }

          .about-people-cta {
            align-self: flex-start !important;
          }


          /* FINAL CTA */

          .about-final-cta {
            padding-top: 75px !important;
            padding-bottom: 75px !important;
          }

          .about-final-cta-inner {
            padding-left: 18px !important;
            padding-right: 18px !important;
          }

          .about-final-cta h2 {
            font-size: clamp(
              40px,
              11vw,
              58px
            ) !important;

            line-height: 1.02 !important;
          }

          .about-final-cta p {
            font-size: 14px !important;
            line-height: 1.7 !important;
            margin-bottom: 32px !important;
          }

          .about-final-cta-button {
            width: 100% !important;
            max-width: 330px !important;

            justify-content: center !important;

            padding: 16px 20px !important;
          }

        }


        /* SMALL MOBILE */

        @media screen and (max-width: 420px) {

          .about-hero {
            padding-top: 88px !important;
          }

          .about-hero h1 {
            font-size: 42px !important;
          }

          .about-hero-art {
            height: 340px !important;
            min-height: 340px !important;
          }

          .about-photo-frame {
            width: 235px !important;
            height: 300px !important;
          }

          .about-info-card {
            transform: scale(.68) !important;
          }

          .about-hero-accent,
          .about-coordinates {
            transform: scale(.68) !important;
          }

          .about-mission-pillars {
            gap: 12px !important;
          }

          .about-mission-pillar {
            flex: 1 !important;
          }

          .about-difference-card {
            min-height: 215px !important;
            padding: 24px 18px 40px !important;
          }

          .about-people-image {
            min-height: 270px !important;
            height: 270px !important;
          }

          .about-people-content {
            padding: 52px 18px !important;
          }

          .about-final-cta {
            padding-top: 65px !important;
            padding-bottom: 65px !important;
          }

        }

      `}</style>

    </div>
  )
}