import { useEffect, useState } from 'react'

type Page =
  | 'home'
  | 'about'
  | 'services'
  | 'contact'
  | 'careers'
  | 'industries'
  | 'locations'

const industries = [
  {
    num: '01',
    title: 'E-Commerce',
    short: 'RETAIL / D2C',
    desc: 'Turn customer data, abandoned carts and repeat purchases into predictable email revenue.',
    services: ['Lifecycle', 'Automation', 'Retention'],
  },
  {
    num: '02',
    title: 'Healthcare',
    short: 'HEALTH / WELLNESS',
    desc: 'Build trusted patient and customer communication systems with thoughtful, compliant messaging.',
    services: ['Engagement', 'Automation', 'Retention'],
  },
  {
    num: '03',
    title: 'Real Estate',
    short: 'PROPERTY / REALTY',
    desc: 'Nurture prospects from first enquiry to long-term relationship with intelligent follow-up.',
    services: ['Lead Nurture', 'CRM', 'Automation'],
  },
  {
    num: '04',
    title: 'Finance',
    short: 'FINTECH / BFSI',
    desc: 'Create high-trust communication journeys for financial products, services and customer retention.',
    services: ['Lifecycle', 'Personalization', 'Retention'],
  },
  {
    num: '05',
    title: 'Restaurants',
    short: 'FOOD / HOSPITALITY',
    desc: 'Drive repeat visits, offers and customer loyalty with timely, personalized communication.',
    services: ['Promotions', 'Retention', 'Automation'],
  },
  {
    num: '06',
    title: 'Hotels',
    short: 'HOSPITALITY / TRAVEL',
    desc: 'Turn bookings into long-term relationships through pre-stay, post-stay and loyalty journeys.',
    services: ['Guest Journey', 'CRM', 'Retention'],
  },
  {
    num: '07',
    title: 'Manufacturing',
    short: 'B2B / INDUSTRIAL',
    desc: 'Build structured B2B communication systems for leads, distributors and long sales cycles.',
    services: ['Lead Nurture', 'B2B', 'Automation'],
  },
  {
    num: '08',
    title: 'Education',
    short: 'EDTECH / INSTITUTIONS',
    desc: 'Move prospects from enquiry to enrolment with consistent, personalized communication.',
    services: ['Lead Nurture', 'Admissions', 'Automation'],
  },
  {
    num: '09',
    title: 'IT & SaaS',
    short: 'SOFTWARE / TECHNOLOGY',
    desc: 'Reduce churn and accelerate activation with lifecycle communication built around product behavior.',
    services: ['Lifecycle', 'Activation', 'Retention'],
  },
  {
    num: '10',
    title: 'Travel',
    short: 'TRAVEL / EXPERIENCES',
    desc: 'Create personalized journeys around discovery, booking, travel and repeat engagement.',
    services: ['Lifecycle', 'Personalization', 'Retention'],
  },
  {
    num: '11',
    title: 'NGOs & Nonprofits',
    short: 'SOCIAL / IMPACT',
    desc: 'Build stronger supporter relationships through meaningful, consistent and measurable communication.',
    services: ['Donor Journey', 'Engagement', 'Automation'],
  },
  {
    num: '12',
    title: 'Small Business',
    short: 'SMB / LOCAL',
    desc: 'Build enterprise-quality email systems without unnecessary complexity or infrastructure overhead.',
    services: ['Automation', 'Lead Generation', 'Retention'],
  },
  {
    num: '13',
    title: 'Consumer Brands',
    short: 'D2C / CONSUMER',
    desc: 'Build owned customer relationships that increase repeat purchases and lifetime value.',
    services: ['Lifecycle', 'Personalization', 'Retention'],
  },
]

function useRv() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            obs.unobserve(entry.target)
          }
        })
      },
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

export default function Industries({
  navigate,
}: {
  navigate: (p: Page) => void
}) {
  useRv()

  const [featuredIndex] = useState(() => {
  const previous = sessionStorage.getItem(
    'ospreon-featured-industry'
  )

  let next = Math.floor(
    Math.random() * industries.length
  )

  if (previous !== null && industries.length > 1) {
    const previousIndex = Number(previous)

    while (next === previousIndex) {
      next = Math.floor(
        Math.random() * industries.length
      )
    }
  }

  sessionStorage.setItem(
    'ospreon-featured-industry',
    String(next)
  )

  return next
})

const featured = industries[featuredIndex]

  return (
    <div
      style={{
        background: '#323232',
        minHeight: '100vh',
      }}
    >

      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        style={{
          paddingTop: 84,
          paddingBottom: 84,
          background:
            'linear-gradient(180deg,#1e1e1e 0%,#242424 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div
          className="glow-blob"
          style={{
            width: 800,
            height: 650,
            background:
              'radial-gradient(ellipse,rgba(255,97,1,0.09) 0%,transparent 65%)',
            top: '-20%',
            right: '-10%',
          }}
        />

        <div
          className="grid-overlay"
          style={{
            position: 'absolute',
            inset: 0,
          }}
        />

        <div
          className="cx industries-hero"
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'grid',
            gridTemplateColumns: '1.05fr 0.95fr',
            gap: 80,
            alignItems: 'center',
          }}
        >

          {/* LEFT */}

          <div>

            <span
              className="eyebrow rv"
              style={{
                marginBottom: 28,
                display: 'flex',
              }}
            >
              INDUSTRIES
            </span>

            <h1
              className="font-serif rv d1"
              style={{
                fontSize:
                  'clamp(48px,5vw,78px)',
                fontWeight: 700,
                color: '#fff',
                lineHeight: 0.91,
                letterSpacing: '-0.035em',
                marginBottom: 30,
              }}
            >
              BUILT FOR
              <br />
              <span
                style={{
                  color: 'var(--orange)',
                  fontStyle: 'italic',
                }}
              >
                YOUR
              </span>
              <br />
              INDUSTRY.
            </h1>

            <p
              className="rv d2"
              style={{
                fontSize: 17,
                color:
                  'rgba(255,255,255,0.45)',
                lineHeight: 1.85,
                maxWidth: 510,
                marginBottom: 42,
              }}
            >
              Every industry has a different customer
              journey. We build email systems around
              the way your customers actually behave —
              not around generic templates.
            </p>

            <div
              className="rv d3"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 36,
                flexWrap: 'wrap',
              }}
            >

              <button
                className="cta-primary"
                onClick={() =>
                  navigate('contact')
                }
              >
                DISCUSS YOUR BUSINESS
                <span className="arr">➜</span>
              </button>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 8,
                }}
              >

                <span
                  className="font-serif"
                  style={{
                    fontSize: 32,
                    color: '#fff',
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  13
                </span>

                <span
                  style={{
                    fontSize: 9,
                    color:
                      'rgba(255,255,255,0.30)',
                    letterSpacing: '0.15em',
                    fontWeight: 600,
                  }}
                >
                  INDUSTRIES
                </span>

              </div>

            </div>

          </div>


          {/* RIGHT — INDUSTRY INDEX */}

          <div
            className="rv-scale industries-index"
          >

            <div className="industries-index-top">

              <span>
                INDUSTRY INDEX
              </span>

            </div>


            <div className="industries-index-list">

              {industries.slice(0, 7).map((item, i) => (

                <div
                    key={item.num}
                    className="industry-index-row"
                >
                    <span className="industry-index-number">
                    {item.num}
                    </span>

                    <span className="industry-index-name">
                    {item.title}
                    </span>

                    <span className="industry-index-arrow">
                    ➜
                    </span>
                </div>

              ))}

            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          ACTIVE INDUSTRY
      ===================================================== */}

      <section
        className="sp industries-feature"
        style={{
          background: '#282828',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div
          className="grid-overlay"
          style={{
            position: 'absolute',
            inset: 0,
          }}
        />

        <div
          className="cx"
          style={{
            position: 'relative',
            zIndex: 1,
          }}
        >

          <div className="industries-feature-grid">

            {/* LEFT NUMBER */}

            <div className="rv industries-feature-number">

              <span>
                SELECTED
              </span>

              <strong className="font-serif">
                {featured.num}
              </strong>

              <div />

              <small>
                {featured.short}
              </small>

            </div>


            {/* CENTER CONTENT */}

            <div className="rv d1">

              <span
                className="eyebrow"
                style={{
                  marginBottom: 20,
                  display: 'flex',
                }}
              >
                {featured.short}
              </span>

              <h2
                className="font-serif"
                style={{
                  fontSize:
                    'clamp(38px,5vw,70px)',
                  fontWeight: 700,
                  color: '#fff',
                  lineHeight: 1,
                  marginBottom: 24,
                }}
              >
                {featured.title}
                <span
                  style={{
                    color: 'var(--orange)',
                  }}
                >
                  .
                </span>
              </h2>

              <p
                style={{
                  fontSize: 16,
                  color:
                    'rgba(255,255,255,0.48)',
                  lineHeight: 1.9,
                  maxWidth: 570,
                  marginBottom: 34,
                }}
              >
                {featured.desc}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 8,
                }}
              >

                {featured.services.map(service => (

                  <span
                    key={service}
                    className="industry-tag"
                  >
                    {service}
                  </span>

                ))}

              </div>

            </div>


            {/* RIGHT VISUAL */}

            <div
              className="rv d2"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >

              <div className="industry-feature-mark">

                <div className="industry-feature-mark-line" />

                <span className="font-serif">
                  {featured.num}
                </span>

                <strong>
                  {featured.title}
                </strong>

                <small>
                  EMAIL PERFORMANCE
                </small>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          ALL INDUSTRIES
      ===================================================== */}

      <section
        className="sp"
        style={{
          background: '#323232',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div
          className="cx"
          style={{
            position: 'relative',
            zIndex: 1,
          }}
        >

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 30,
              marginBottom: 48,
              flexWrap: 'wrap',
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
                WHO WE SERVE
              </span>

              <h2
                className="font-serif rv d1"
                style={{
                  fontSize:
                    'clamp(34px,4.5vw,60px)',
                  color: '#fff',
                  fontWeight: 700,
                  lineHeight: 1.05,
                  margin: 0,
                }}
              >
                One system.
                <br />
                <span
                  style={{
                    color: 'var(--orange)',
                    fontStyle: 'italic',
                  }}
                >
                  Many industries.
                </span>
              </h2>

            </div>

            <p
              className="rv d2"
              style={{
                maxWidth: 400,
                margin: 0,
                fontSize: 14,
                color:
                  'rgba(255,255,255,0.38)',
                lineHeight: 1.85,
              }}
            >
              Our infrastructure stays consistent.
              The strategy, messaging and customer
              journey are adapted to your industry.
            </p>

          </div>


          {/* GRID */}

          <div className="industries-grid">
            {industries.map((item, i) => (
            <button
                key={item.num}
                className="industry-card rv"
                style={{
                transitionDelay: `${i * 0.045}s`,
                }}
            >

                <div className="industry-card-top">

                  <span>
                    {item.num}
                  </span>

                  <span>
                    {item.short}
                  </span>

                </div>

                <div className="industry-card-middle">

                  <h3 className="font-serif">
                    {item.title}
                  </h3>

                  <span>
                    ➜
                  </span>

                </div>

                <p>
                  {item.desc}
                </p>

                <div className="industry-card-bottom">

                  {item.services.map(service => (
                    <span key={service}>
                      {service}
                    </span>
                  ))}

                </div>

              </button>

            ))}

          </div>

        </div>
      </section>


      {/* =====================================================
          APPROACH
      ===================================================== */}

      <section
        className="sp"
        style={{
          background: '#242424',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div className="cx">

          <div className="industries-approach">

            <div>

              <span
                className="eyebrow rv"
                style={{
                  marginBottom: 22,
                  display: 'flex',
                }}
              >
                THE APPROACH
              </span>

              <h2
                className="font-serif rv d1"
                style={{
                  fontSize:
                    'clamp(34px,4.5vw,60px)',
                  color: '#fff',
                  lineHeight: 1.05,
                  fontWeight: 700,
                }}
              >
                Industry-specific.
                <br />
                <span
                  style={{
                    color: 'var(--orange)',
                    fontStyle: 'italic',
                  }}
                >
                  Infrastructure-led.
                </span>
              </h2>

            </div>


            <div>

              {[
                [
                  '01',
                  'UNDERSTAND',
                  'We start with your customer journey, business model and growth objectives.',
                ],
                [
                  '02',
                  'ENGINEER',
                  'We build the technical foundation required to reliably deliver at scale.',
                ],
                [
                  '03',
                  'PERSONALIZE',
                  'We adapt messaging, automation and segmentation to your audience.',
                ],
                [
                  '04',
                  'MEASURE',
                  'We optimize around revenue, retention and business outcomes.',
                ],
              ].map(([num, title, desc], i) => (

                <div
                  key={num}
                  className="industry-approach-row rv"
                  style={{
                    transitionDelay:
                      `${i * 0.08}s`,
                  }}
                >

                  <span>
                    {num}
                  </span>

                  <div>

                    <h3 className="font-serif">
                      {title}
                    </h3>

                    <p>
                      {desc}
                    </p>

                  </div>

                  <b>
                    ➜
                  </b>

                </div>

              ))}

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section
        className="sp-xl"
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
            height: 550,
            background:
              'radial-gradient(circle,rgba(255,97,1,0.12) 0%,transparent 65%)',
            top: '50%',
            left: '50%',
            transform:
              'translate(-50%,-50%)',
          }}
        />

        <div
          className="cx"
          style={{
            position: 'relative',
            zIndex: 1,
          }}
        >

          <span
            className="eyebrow rv"
            style={{
              marginBottom: 22,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            YOUR INDUSTRY. YOUR ADVANTAGE.
          </span>

          <h2
            className="font-serif rv d1"
            style={{
              fontSize:
                'clamp(40px,6vw,80px)',
              color: '#fff',
              lineHeight: 1.05,
              fontWeight: 700,
              marginBottom: 22,
            }}
          >
            Ready to build
            <br />
            <span
              style={{
                color: 'var(--orange)',
                fontStyle: 'italic',
              }}
            >
              differently?
            </span>
          </h2>

          <p
            className="rv d2"
            style={{
              fontSize: 16,
              color:
                'rgba(255,255,255,0.38)',
              marginBottom: 42,
            }}
          >
            Tell us about your business and we'll
            show you where email can perform better.
          </p>

          <button
            className="cta-primary rv d3"
            style={{
              padding: '18px 42px',
            }}
            onClick={() =>
              navigate('contact')
            }
          >
            START A CONVERSATION
            <span className="arr">➜</span>
          </button>

        </div>

      </section>

    </div>
  )
}