import { useEffect, useRef, useState, useCallback } from 'react'

type Page = 'home'|'about'|'services'|'contact'|'careers'|'industries'|'locations'
interface Props { navigate:(p:Page)=>void }

/* ── Scroll reveal ── */
function useReveal() {
  useEffect(() => {
    const run = () => {
      const obs = new IntersectionObserver(
        es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) } }),
        { threshold: 0.10, rootMargin: '0px 0px -40px 0px' }
      )
      document.querySelectorAll('.rv,.rv-left,.rv-scale').forEach(el => obs.observe(el))
      return obs
    }
    const obs = run()
    return () => obs.disconnect()
  }, [])
}

/* ── Counter ── */
function Counter({ to, suffix = '', dur = 1800 }: { to: number; suffix?: string; dur?: number }) {
  const [v, setV] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; obs.disconnect()
      let n = 0; const step = to / (dur / 16)
      const t = setInterval(() => { n = Math.min(n + step, to); setV(Math.round(n)); if (n >= to) clearInterval(t) }, 16)
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [to, dur])
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>
}

/* ── Hero particle field ── */
function ParticleField() {
  const pts = Array.from({ length: 28 }, (_, i) => ({
    cx: 8 + (i * 67) % 84, cy: 5 + (i * 43) % 90,
    r: 0.8 + (i % 3) * 0.5, delay: (i * 0.37) % 3,
    opacity: 0.12 + (i % 4) * 0.07,
  }))
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.6, pointerEvents: 'none' }}>
      {pts.map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={p.r}
          fill={i % 3 === 0 ? '#FF6101' : 'rgba(255,255,255,0.5)'}
          opacity={p.opacity}
          style={{ animation: `pulse-glow ${2 + p.delay}s ease-in-out infinite`, animationDelay: `${p.delay}s` }}
        />
      ))}
      {[[15,20,45,60],[30,70,80,25],[70,15,55,80],[20,50,85,45]].map(([x1,y1,x2,y2],i)=>(
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="rgba(255,97,1,0.12)" strokeWidth="0.3"
          strokeDasharray="3 5"
          style={{ animation: `dash-march ${4+i}s linear infinite` }}
        />
      ))}
    </svg>
  )
}

/* ── Hero email orbit visualization ── */
function EmailOrbit() {
  const nodes = [
    { label:'DELIVERED', val:'98.4%', angle:0,   r:140, color:'#FF6101', textColor:'#FF6101' },
    { label:'OPENED',    val:'+48%',  angle:60,  r:155, color:'#fff',    textColor:'#fff' },
    { label:'CLICKED',   val:'12.3%', angle:120, r:148, color:'#FF6101', textColor:'#FF6101' },
    { label:'CONVERTED', val:'3.8%',  angle:180, r:160, color:'#fff',    textColor:'#fff' },
    { label:'AUTOMATED', val:'24/7',  angle:240, r:145, color:'#FF6101', textColor:'#FF6101' },
    { label:'REVENUE',   val:'3.2X',  angle:300, r:152, color:'#fff',    textColor:'#fff' },
  ]

  const toXY = (angle: number, radius: number) => {
    const a = (angle - 90) * Math.PI / 180
    return { x: 220 + radius * Math.cos(a), y: 220 + radius * Math.sin(a) }
  }

  return (
    <svg
      className="email-orbit-svg"
      viewBox="0 0 440 440"
      style={{
        width:'100%',
        maxWidth:520,
        height:'auto'
      }}
      aria-hidden
    >
      <defs>
        <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#FF6101" stopOpacity="0.35"/>
          <stop offset="60%"  stopColor="#FF6101" stopOpacity="0.08"/>
          <stop offset="100%" stopColor="#FF6101" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="nodeGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#3a3a3a"/>
          <stop offset="100%" stopColor="#1e1e1e"/>
        </radialGradient>
        <filter id="glow4">
          <feGaussianBlur stdDeviation="5" result="b"/>
          <feComposite in="SourceGraphic" in2="b" operator="over"/>
        </filter>
        <filter id="glow2">
          <feGaussianBlur stdDeviation="2.5" result="b"/>
          <feComposite in="SourceGraphic" in2="b" operator="over"/>
        </filter>
      </defs>

      {/* BG ambient */}
      <circle cx="220" cy="220" r="180" fill="url(#coreGrad)"/>

      {/* Orbit rings */}
      {[100,148,168].map((r,i)=>(
        <circle key={i} cx="220" cy="220" r={r}
          fill="none"
          stroke={i===0 ? "rgba(255,97,1,0.20)" : "rgba(255,255,255,0.06)"}
          strokeWidth={i===0?1:0.6}
          strokeDasharray={i===0?"5 8":"2 12"}
          style={{ transformOrigin:'220px 220px', animation:`${i%2===0?'spin-slow':'spin-rev'} ${18+i*8}s linear infinite` }}
        />
      ))}

      {/* Lines from center to nodes */}
      {nodes.map((n, i) => {
        const {x,y} = toXY(n.angle, n.r - 36)
        return (
          <line key={i} x1="220" y1="220" x2={x} y2={y}
            stroke={n.color==='#FF6101' ? 'rgba(255,97,1,0.28)' : 'rgba(255,255,255,0.12)'}
            strokeWidth="0.8"
            strokeDasharray="4 6"
            style={{ animation:`dash-march ${3+i*0.5}s linear infinite` }}
          />
        )
      })}

      {/* Core */}
      <circle cx="220" cy="220" r="52" fill="url(#nodeGrad)" stroke="rgba(255,97,1,0.55)" strokeWidth="1.5" filter="url(#glow4)"/>
      <circle cx="220" cy="220" r="40" fill="none" stroke="rgba(255,97,1,0.20)" strokeWidth="0.8"/>
      <text x="220" y="205" textAnchor="middle" fill="#FF6101" fontSize="10" fontFamily="Inter" fontWeight="700" letterSpacing="0.12em">EMAIL</text>
      <text x="220" y="222" textAnchor="middle" fill="rgba(255,255,255,0.50)" fontSize="10" fontFamily="Inter" letterSpacing="0.12em">ENGINE</text>
      <text x="220" y="238" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="10" fontFamily="Inter" letterSpacing="0.12em">OSPREON</text>

      {/* Nodes */}
      {nodes.map((n, i) => {
        const {x,y} = toXY(n.angle, n.r)
        const isOrange = n.color === '#FF6101'
        return (
          <g key={i} style={{ animation:`float-a ${2.8+i*0.4}s ease-in-out infinite`, animationDelay:`${i*0.45}s`, transformOrigin:`${x}px ${y}px` }}>
            <circle cx={x} cy={y} r="30" fill="rgba(30,30,30,0.96)"
              stroke={isOrange ? 'rgba(255,97,1,0.40)' : 'rgba(255,255,255,0.14)'}
              strokeWidth="1" filter="url(#glow2)"
            />
            <circle cx={x} cy={y-14} r="4" fill={n.color} opacity="0.9"
              style={{ animation:`pulse-glow 2s ease-in-out infinite`, animationDelay:`${i*0.3}s` }}
            />
            <circle cx={x} cy={y} r="14" fill="none"
              stroke={isOrange ? 'rgba(255,97,1,0.18)' : 'rgba(255,255,255,0.08)'}
              strokeWidth="0.8"
              style={{ animation:`pulse-ring 2.5s ease-out infinite`, animationDelay:`${i*0.4}s` }}
            />
            <text x={x} y={y+4} textAnchor="middle" fill={n.textColor} fontSize="7" fontFamily="Inter" fontWeight="800" letterSpacing="0.10em" opacity="0.9">{n.label}</text>
            <text x={x} y={y+16} textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="7.5" fontFamily="Inter" fontWeight="700">{n.val}</text>
          </g>
        )
      })}
    </svg>
  )
}

/* ── Approach sticky panel ── */
const approachPanels = [
  {
    tag: 'FOUNDATION',
    heading: 'Infrastructure before strategy.',
    body: 'Most email agencies start with campaigns. We start with the plumbing — SMTP infrastructure, authentication (SPF, DKIM, DMARC), IP pools and deliverability architecture. Without this foundation, even the best campaigns fail.',
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=760&h=520&fit=crop&auto=format',
    metric: { val: '98.4%', label: 'Delivery rate target' },
  },
  {
    tag: 'INTELLIGENCE',
    heading: 'Data that drives every decision.',
    body: 'Every audience segment, send time, subject line and journey branch is informed by performance data — not intuition. We build custom analytics layers so you see exactly what moves the needle.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=760&h=520&fit=crop&auto=format',
    metric: { val: '+48%', label: 'Avg. engagement lift' },
  },
  {
    tag: 'AUTOMATION',
    heading: 'Systems that work while you sleep.',
    body: 'Behavioral triggers, lifecycle journeys, re-engagement flows and cart recovery — all running continuously, adapting to individual customer signals and converting at every stage of the funnel.',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=760&h=520&fit=crop&auto=format',
    metric: { val: '24/7', label: 'Automated engagement' },
  },
  {
    tag: 'PERFORMANCE',
    heading: 'Measured by revenue, not vanity.',
    body: 'Open rates and click-throughs are inputs. Revenue, retention and ROI are the outputs that actually matter. We measure success the way you do — and optimize relentlessly toward it.',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=760&h=520&fit=crop&auto=format',
    metric: { val: '3.2X', label: 'Revenue efficiency gain' },
  },
]

function ApproachSection() {
  const [active, setActive] = useState(0)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const area = scrollAreaRef.current
    if (!area) return

    let ticking = false

    const updateActive = () => {
      const rect = area.getBoundingClientRect()
      const viewportH = window.innerHeight
      const stickyTop = viewportH * 0.15
      const start = window.scrollY + rect.top - stickyTop
      const step = viewportH * 0.70
      const progress = window.scrollY - start

      let next = Math.floor(progress / step)

      next = Math.max(
        0,
        Math.min(next, approachPanels.length - 1)
      )

      setActive(prev =>
        prev === next ? prev : next
      )

      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateActive)
        ticking = true
      }
    }

    const onResize = () => {
      updateActive()
    }

    window.addEventListener('scroll', onScroll, {
      passive: true,
    })

    window.addEventListener('resize', onResize)

    updateActive()

    return () => {
      window.removeEventListener(
        'scroll',
        onScroll
      )

      window.removeEventListener(
        'resize',
        onResize
      )
    }
  }, [])

  return (
    <section
      className="sp approach-section"
      style={{
        background: '#242424',
        position: 'relative',
        overflow: 'visible',
      }}
    >

      {/* Background grid */}
      <div
        className="grid-overlay"
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      />

      <div
        className="cx"
        style={{
          position: 'relative',
          zIndex: 1,
        }}
      >

        {/* =====================================================
            HEADING
        ===================================================== */}

        <div
          className="rv"
          style={{
            marginBottom: 80,
            maxWidth: 960,
          }}
        >
          <span
            className="eyebrow"
            style={{
              marginBottom: 20,
              display: 'flex',
            }}
          >
            THE OSPREON APPROACH
          </span>

          <h2
            className="font-serif"
            style={{
              fontSize:
                'clamp(36px,4.5vw,60px)',
              fontWeight: 700,
              color: '#fff',
              lineHeight: 1.12,
            }}
          >
            Engineering email that{' '}
            <span
              style={{
                color: 'var(--orange)',
              }}
            >
              actually delivers.
            </span>
          </h2>
        </div>

        <div
          ref={scrollAreaRef}
          className="ap-scroll-area desktop-only"
          style={{
            position: 'relative',
            height: `${approachPanels.length * 80}vh`,
          }}
        >

          <div
            style={{
              position: 'sticky',
              top: '15vh',
              height: '70vh',

              display: 'grid',
              gridTemplateColumns:
                'minmax(0, 1fr) minmax(0, 1fr)',
              gap: 80,

              alignItems: 'center',
            }}
          >

            {/* =================================================
                LEFT CONTENT
            ================================================= */}

            <div
              style={{
                position: 'relative',
                height: 360,
                display: 'flex',
                alignItems: 'center',
              }}
            >

              {approachPanels.map((p, i) => {

                const isActive = active === i
                const isBefore = i < active

                return (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      top: '50%',
                      transform: `
                        translateY(-50%)
                        translateY(
                          ${
                            isActive
                              ? 0
                              : isBefore
                                ? -30
                                : 30
                          }px
                        )
                      `,
                      opacity: isActive ? 1 : 0,

                      transition:
                        'opacity 500ms cubic-bezier(.16,1,.3,1), transform 500ms cubic-bezier(.16,1,.3,1)',

                      pointerEvents:
                        isActive
                          ? 'auto'
                          : 'none',
                    }}
                  >

                    {/* TAG */}

                    <div
                      style={{
                        fontSize: 9,
                        letterSpacing: '0.22em',
                        color:
                          'var(--orange)',
                        fontWeight: 700,
                        marginBottom: 16,
                      }}
                    >
                      {p.tag}
                    </div>


                    {/* HEADING */}

                    <h3
                      className="font-serif"
                      style={{
                        fontSize:
                          'clamp(24px,2.5vw,34px)',
                        fontWeight: 700,
                        color: '#fff',
                        lineHeight: 1.25,
                        marginBottom: 20,
                      }}
                    >
                      {p.heading}
                    </h3>


                    {/* BODY */}

                    <p
                      style={{
                        fontSize: 15,
                        color:
                          'rgba(255,255,255,0.62)',
                        lineHeight: 1.85,
                        maxWidth: 580,
                        margin: 0,
                      }}
                    >
                      {p.body}
                    </p>


                    {/* METRIC */}

                    <div
                      style={{
                        marginTop: 28,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                      }}
                    >

                      <div
                        style={{
                          fontFamily:
                            'var(--serif)',
                          fontSize: 36,
                          fontWeight: 700,
                          color:
                            'var(--orange)',
                        }}
                      >
                        {p.metric.val}
                      </div>

                      <div
                        style={{
                          fontSize: 11,
                          color:
                            'rgba(255,255,255,0.40)',
                          letterSpacing:
                            '0.12em',
                          lineHeight: 1.4,
                        }}
                      >
                        {p.metric.label}
                      </div>

                    </div>

                  </div>
                )
              })}

            </div>


            {/* =================================================
                RIGHT IMAGE
            ================================================= */}

            <div
              style={{
                position: 'relative',
                height: 420,
                borderRadius: 8,
                overflow: 'hidden',
              }}
            >

              {approachPanels.map((p, i) => {

                const isActive = active === i

                return (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      inset: 0,

                      opacity:
                        isActive ? 1 : 0,

                      transform:
                        isActive
                          ? 'scale(1)'
                          : 'scale(1.025)',

                      transition:
                        'opacity 600ms cubic-bezier(.16,1,.3,1), transform 700ms cubic-bezier(.16,1,.3,1)',

                      pointerEvents:
                        isActive
                          ? 'auto'
                          : 'none',
                    }}
                  >

                    <img
                      src={p.img}
                      alt={p.tag}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        filter:
                          'brightness(0.42) saturate(0.65)',
                      }}
                    />

                    {/* image gradient */}

                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%)',
                      }}
                    />


                    {/* number */}

                    <div
                      style={{
                        position: 'absolute',
                        left: 28,
                        bottom: 28,
                      }}
                    >
                      <div
                        className="font-serif"
                        style={{
                          fontSize: 48,
                          fontWeight: 700,
                          color:
                            'rgba(255,97,1,0.30)',
                          lineHeight: 1,
                        }}
                      >
                        {String(i + 1).padStart(
                          2,
                          '0'
                        )}
                      </div>
                    </div>


                    {/* right progress indicators */}

                    <div
                      style={{
                        position: 'absolute',
                        right: 20,
                        top: '50%',
                        transform:
                          'translateY(-50%)',

                        display: 'flex',
                        flexDirection:
                          'column',
                        gap: 10,
                      }}
                    >

                      {approachPanels.map(
                        (_, dotIndex) => (
                          <div
                            key={dotIndex}
                            style={{
                              width: 3,
                              height:
                                active === dotIndex
                                  ? 36
                                  : 12,

                              borderRadius: 2,

                              background:
                                active ===
                                dotIndex
                                  ? 'var(--orange)'
                                  : 'rgba(255,255,255,0.20)',

                              transition:
                                'height 350ms ease, background 350ms ease',
                            }}
                          />
                        )
                      )}

                    </div>

                  </div>
                )
              })}

            </div>

          </div>

        </div>


        {/* =====================================================
            MOBILE VERSION
        ===================================================== */}

        <div
          className="mobile-only"
          style={{
            width: '100%',
          }}
        >

          {approachPanels.map((p, i) => (

            <div
              key={i}
              style={{
                paddingBottom:
                  i === approachPanels.length - 1
                    ? 0
                    : 80,
              }}
            >

              <div
                style={{
                  fontSize: 9,
                  letterSpacing: '0.22em',
                  color: 'var(--orange)',
                  fontWeight: 700,
                  marginBottom: 16,
                }}
              >
                {p.tag}
              </div>

              <h3
                className="font-serif"
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#fff',
                  lineHeight: 1.25,
                  marginBottom: 20,
                }}
              >
                {p.heading}
              </h3>

              <p
                style={{
                  fontSize: 15,
                  color:
                    'rgba(255,255,255,0.62)',
                  lineHeight: 1.85,
                  marginBottom: 28,
                }}
              >
                {p.body}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  marginBottom: 28,
                }}
              >

                <div
                  className="font-serif"
                  style={{
                    fontSize: 36,
                    fontWeight: 700,
                    color:
                      'var(--orange)',
                  }}
                >
                  {p.metric.val}
                </div>

                <div
                  style={{
                    fontSize: 11,
                    color:
                      'rgba(255,255,255,0.40)',
                    letterSpacing:
                      '0.12em',
                  }}
                >
                  {p.metric.label}
                </div>

              </div>

              <img
                src={p.img}
                alt={p.tag}
                style={{
                  width: '100%',
                  height: 300,
                  objectFit: 'cover',
                  borderRadius: 8,
                  filter:
                    'brightness(0.42) saturate(0.65)',
                  display: 'block',
                }}
              />

            </div>

          ))}

        </div>

      </div>
    </section>
  )
}

/* ── Case studies ── */
const cases = [
  {
    industry: 'E-Commerce',
    challenge: '40% cart abandonment rate with no automated recovery system.',
    metric1: { val: '+62%', label: 'Recovery Revenue' },
    metric2: { val: '3.1X', label: 'Email ROI' },
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=560&fit=crop&auto=format',
    color: '#FF6101',
  },
  {
    industry: 'SaaS / Technology',
    challenge: 'High trial-to-paid churn. Weak onboarding trail sequence.',
    metric1: { val: '-34%', label: 'Churn Reduction' },
    metric2: { val: '+58%', label: 'Activation Rate' },
    img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=560&fit=crop&auto=format',
    color: '#fff',
  },
  {
    industry: 'Financial Services',
    challenge: 'Low open rates & poor list hygiene causing reputation damage.',
    metric1: { val: '+89%', label: 'Inbox Placement' },
    metric2: { val: '98.1%', label: 'Delivery Rate' },
    img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=560&fit=crop&auto=format',
    color: '#FF6101',
  },
  {
    industry: 'Healthcare',
    challenge: 'Low patient engagement with manual follow-ups and inconsistent communication.',
    metric1: { val: '+71%', label: 'Patient Engagement' },
    metric2: { val: '2.8X', label: 'Appointment ROI' },
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=560&fit=crop&auto=format',
    color: '#fff',
  },
  {
    industry: 'Real Estate',
    challenge: 'Large volume of unqualified leads with slow response times and missed opportunities.',
    metric1: { val: '+46%', label: 'Lead Conversion' },
    metric2: { val: '-63%', label: 'Response Time' },
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=560&fit=crop&auto=format',
    color: '#FF6101',
  },
  {
    industry: 'Education',
    challenge: 'High inquiry drop-off due to delayed follow-ups and ineffective student nurturing.',
    metric1: { val: '+54%', label: 'Enrollment Rate' },
    metric2: { val: '+76%', label: 'Lead Engagement' },
    img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    color: '#fff',
  },
];

function CaseStudyCard({ c, i }: { c: typeof cases[0]; i: number }) {
  const [hov, setHov] = useState(false)
  return (
    <div className="cs-card rv" style={{ transitionDelay:`${i*0.12}s` }}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}>
      <div style={{ height: 340, position:'relative', overflow:'hidden' }}>
        <img src={c.img} alt={c.industry} style={{ width:'100%',height:'100%',objectFit:'cover',filter:'brightness(0.38) saturate(0.55)',transition:'transform 600ms cubic-bezier(.16,1,.3,1)',transform:hov?'scale(1.06)':'scale(1)' }}/>
        <div style={{ position:'absolute',inset:0,background:'linear-gradient(to top,rgba(0,0,0,0.85) 0%,rgba(0,0,0,0.20) 65%,transparent 100%)' }}/>
        {/* Metrics overlay */}
        <div style={{ position:'absolute',bottom:0,left:0,right:0,padding:'28px 28px 0' }}>
          <div style={{ display:'flex',gap:3,marginBottom:20 }}>
            {[c.metric1,c.metric2].map((m,mi)=>(
              <div key={mi} className="glass" style={{ flex:1,padding:'14px 16px',borderRadius:4 }}>
                <div style={{ fontFamily:'var(--serif)',fontSize:26,fontWeight:700,color:mi===0?'var(--orange)':'#fff',lineHeight:1 }}>{m.val}</div>
                <div style={{ fontSize:10,letterSpacing:'0.12em',color:'rgba(255,255,255,0.45)',marginTop:4 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ background:'#1e1e1e',padding:'24px 28px' }}>
        <div style={{ fontSize:9,letterSpacing:'0.20em',color:'var(--orange)',fontWeight:700,marginBottom:10 }}>{c.industry.toUpperCase()}</div>
        <p style={{ fontSize:14,color:'rgba(255,255,255,0.55)',lineHeight:1.7,marginBottom:16 }}>{c.challenge}</p>
        <div style={{ display:'flex',alignItems:'center',gap:8,color:'rgba(255,97,1,0.7)',fontSize:12,fontWeight:600,letterSpacing:'0.10em' }}>
          VIEW CASE STUDY <span style={{ transition:'transform 250ms',transform:hov?'translateX(5px)':'translateX(0)' }}>➜</span>
        </div>
      </div>
    </div>
  )
}

/* ── World compliance map ── */
const markets = [
  { id:'IN', label:'India', x:67, y:46, regs:'IT Act, TRAI DND, PDPB', status:'Active Market' },
  { id:'US', label:'USA',   x:17, y:34, regs:'CAN-SPAM, CCPA, GDPR (US)', status:'Active Market' },
  { id:'GB', label:'UK',    x:44, y:24, regs:'UK GDPR, PECR', status:'Active Market' },
  { id:'AE', label:'UAE',   x:57, y:42, regs:'UAE Data Protection Law', status:'Supported' },
  { id:'AU', label:'Australia',x:80,y:66,regs:'Australian Spam Act, Privacy Act', status:'Supported' },
  { id:'CA', label:'Canada',x:20,y:26, regs:'CASL, PIPEDA', status:'Supported' },
]

function ComplianceSection() {
  const [sel, setSel] = useState('IN')
  const active = markets.find(m=>m.id===sel)!
  return (
    <section className="sp compliance-section" style={{ background:'#1e1e1e',position:'relative',overflow:'hidden' }}>
      <div className="glow-blob" style={{ width:600,height:400,background:'radial-gradient(ellipse,rgba(255,97,1,0.07) 0%,transparent 70%)',top:'20%',left:'30%' }}/>
      <div className="cx" style={{ position:'relative',zIndex:1 }}>
        <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:72,alignItems:'start' }}>
          <div>
            <span className="eyebrow rv" style={{ marginBottom:20,display:'flex' }}>GLOBAL EMAIL COMPLIANCE</span>
            <h2 className="font-serif rv d1" style={{ fontSize:'clamp(36px,4.5vw,60px)',fontWeight:700,color:'#fff',lineHeight:1.12,marginBottom:12 }}>
              ONE SYSTEM.
            </h2>
            <h2 className="font-serif rv d2" style={{ fontSize:'clamp(36px,4.5vw,60px)',fontWeight:700,color:'var(--orange)',lineHeight:1.12,marginBottom:32 }}>
              MANY MARKETS.
            </h2>
            <p className="rv d3" style={{ fontSize:16,color:'rgba(255,255,255,0.52)',lineHeight:1.85,marginBottom:48,maxWidth:440 }}>
              Compliance-focused email practices and market-specific deliverability guidance — so your campaigns stay out of trouble regardless of where your audience lives.
            </p>

            {/* Market cards */}
            <div
              className="compliance-cards"
              style={{
                display:'grid',
                gridTemplateColumns:'1fr 1fr',
                gap:8
              }}
            >
              {markets.map(m=>(
                <button key={m.id} className={`compliance-card${sel===m.id?' active':''}`}
                  onClick={()=>setSel(m.id)}>
                  <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start' }}>
                    <div style={{ fontSize:15,fontWeight:700,color:'#fff',marginBottom:6 }}>{m.label}</div>
                    <div style={{ width:8,height:8,borderRadius:'50%',background:m.id===sel?'var(--orange)':'rgba(255,255,255,0.20)',transition:'background 200ms',flexShrink:0,marginTop:4 }}/>
                  </div>
                  <div style={{ fontSize:11,color:'rgba(255,255,255,0.35)',letterSpacing:'0.06em' }}>{m.status}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: selected detail */}
          <div>
            <div className="glass" style={{ borderRadius:8,padding:'40px 36px',marginBottom:20 }}>
              <div style={{ fontSize:9,letterSpacing:'0.20em',color:'var(--orange)',fontWeight:700,marginBottom:20 }}>COMPLIANCE OVERVIEW — {active.label.toUpperCase()}</div>
              <h3 className="font-serif" style={{ fontSize:32,fontWeight:700,color:'#fff',marginBottom:12 }}>{active.label}</h3>
              <div style={{ height:1,background:'rgba(255,255,255,0.08)',marginBottom:24 }}/>
              <div style={{ fontSize:11,letterSpacing:'0.14em',color:'rgba(255,255,255,0.35)',marginBottom:12,fontWeight:600 }}>RELEVANT REGULATIONS</div>
              <div style={{ display:'flex',flexWrap:'wrap',gap:8,marginBottom:28 }}>
                {active.regs.split(', ').map(r=>(
                  <span key={r} style={{ padding:'7px 14px',background:'rgba(255,97,1,0.10)',border:'1px solid rgba(255,97,1,0.25)',borderRadius:3,fontSize:12,color:'rgba(255,255,255,0.80)',fontWeight:500 }}>{r}</span>
                ))}
              </div>
              <div style={{ padding:'16px 20px',background:'rgba(255,255,255,0.03)',borderRadius:4,border:'1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize:11,color:'rgba(255,255,255,0.35)',letterSpacing:'0.10em',marginBottom:6,fontWeight:600 }}>OSPREON GUIDANCE</div>
                <p style={{ fontSize:14,color:'rgba(255,255,255,0.60)',lineHeight:1.7 }}>
                  We implement compliance-focused email practices aligned with {active.label} regulations. This is market-specific operational guidance — consult legal counsel for jurisdiction-specific advice.
                </p>
              </div>
            </div>
            <div style={{ display:'flex',gap:24,fontSize:12,color:'rgba(255,255,255,0.35)',letterSpacing:'0.06em' }}>
              <span>◉ Consent management</span>
              <span>◉ Unsubscribe compliance</span>
              <span>◉ Data handling</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── India map ── */
const cities = [
  { name:'Delhi',     x:38.5, y:25 },
  { name:'Gurgaon',  x:37.5, y:26 },
  { name:'Noida',    x:39.5, y:25.5 },
  { name:'Mumbai',   x:29,   y:51 },
  { name:'Bangalore',x:36,   y:71 },
  { name:'Hyderabad',x:39.5, y:62 },
  { name:'Pune',     x:31,   y:57 },
  { name:'Chennai',  x:41,   y:76 },
  { name:'Kolkata',  x:61,   y:41 },
  { name:'Ahmedabad',x:26,   y:43 },
]

/* ── Partners section ── */
const partnerLogos = [
  {
    url: '/images/IMG_6560.PNG',
    slug: 'aarp',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6545.PNG',
    slug: 'renewalbyandersen',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6549.PNG',
    slug: 'lifeline',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6546.PNG',
    slug: 'photostick',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6547.PNG',
    slug: 'metalroof',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6558.PNG',
    slug: 'brinks',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6559.PNG',
    slug: 'adthomesecurity',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6542.PNG',
    slug: 'trugreen',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6548.PNG',
    slug: 'medvi',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6552.PNG',
    slug: 'himsed',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6553.PNG',
    slug: 'hiltongrandvacation',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6544.PNG',
    slug: 'saatva',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6557.PNG',
    slug: 'aspirecc',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6551.PNG',
    slug: 'jacuzzibathremodel',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6541.PNG',
    slug: 'usawildseafood',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6554.PNG',
    slug: 'globelife',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6543.PNG',
    slug: 'taxrelief',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6555.PNG',
    slug: 'financebuzz',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6550.PNG',
    slug: 'leaffilter',
    color: '#B69B7C',
  },
  {
    url: '/images/IMG_6556.PNG',
    slug: 'costco',
    color: '#B69B7C',
  },
];
/* ─── MAIN HOME ─── */
export default function Home({ navigate }: Props) {
  useReveal()
  const [activeProc, setActiveProc] = useState(0)
  const [activeCity, setActiveCity] = useState<string|null>('Delhi')
  const [hovCity, setHovCity] = useState<string|null>(null)
  const [openAccordion, setOpenAccordion] = useState<number | null>(0)
  const [openService, setOpenService] = useState<number | null>(null)

  const steps = [
    { n:'01',t:'DISCOVER',   d:'Deep audit of your current email setup, audience, infrastructure and deliverability posture.' },
    { n:'02',t:'STRATEGIZE', d:'Full strategy development — segmentation, journey mapping, infrastructure planning, KPI definition.' },
    { n:'03',t:'BUILD',      d:'SMTP setup, authentication, automation architecture, template development, list preparation.' },
    { n:'04',t:'LAUNCH',     d:'Controlled rollout with IP warmup sequences, real-time monitoring and rapid-response protocols.' },
    { n:'05',t:'MEASURE',    d:'Comprehensive analytics layer capturing delivery, engagement, attribution and revenue data.' },
    { n:'06',t:'OPTIMIZE',   d:'Continuous A/B testing, segment refinement, technical tuning and creative improvement cycles.' },
    { n:'07',t:'SCALE',      d:'Volume expansion, channel diversification and system hardening for sustainable growth at scale.' },
  ]

  return (
    <div className="home-page" style={{ background:'#323232' }}>

      {/* ══ HERO ══ */}
      <section style={{ minHeight:'100vh',position:'relative',background:'#282828',display:'flex',alignItems:'center',overflow:'hidden' }}>
        <div className="grid-overlay" style={{ position:'absolute',inset:0,zIndex:0 }}/>
        {/* <ParticleField/> */}
        {/* Ambient glows */}
        {/* <div className="glow-blob" style={{ width:800,height:700,background:'radial-gradient(ellipse,rgba(255,97,1,0.09) 0%,transparent 65%)',top:'-10%',right:'-5%',zIndex:0 }}/>
        <div className="glow-blob" style={{ width:400,height:400,background:'radial-gradient(ellipse,rgba(255,97,1,0.06) 0%,transparent 65%)',bottom:'10%',left:'5%',zIndex:0 }}/> */}

        <div
          className="cx home-hero-inner"
          style={{
            position:'relative',
            zIndex:1,
            display:'grid',
            gridTemplateColumns:'1.05fr 0.95fr',
            gap:48,
            alignItems:'center',
            paddingTop:100,
            paddingBottom:60
          }}
        >
          <div className="home-hero-copy">
            {/* Eyebrow pill */}
            <div style={{ display:'inline-flex',alignItems:'center',gap:10,padding:'8px 16px',background:'rgba(255,97,1,0.10)',border:'1px solid rgba(255,97,1,0.28)',borderRadius:40,marginBottom:36 }}>
              <span style={{ width:6,height:6,borderRadius:'50%',background:'var(--orange)',animation:'pulse-glow 1.8s ease-in-out infinite',display:'block' }}/>
              <span style={{ fontSize:10,letterSpacing:'0.20em',color:'var(--orange)',fontWeight:700 }}>EMAIL & PERFORMANCE GROWTH PARTNER</span>
            </div>

            <h1 className="font-serif" style={{ fontSize:'clamp(32px,4vw,64px)',fontWeight:700,lineHeight:1.1,letterSpacing:'-0.03em',color:'#fff',marginBottom:32 }}>
              OWN THE <span style={{ color:'var(--orange)',fontStyle:'italic' }}>INBOX.</span><br/> SCALE WITH<br/>
              PRECISION.
            </h1>

            <p style={{ fontSize:18,color:'rgba(255,255,255,0.58)',lineHeight:1.80,maxWidth:580,marginBottom:48 }}>
              We build performance-driven email, automation and infrastructure systems for businesses that demand measurable growth.
            </p>

            <div className="home-hero-actions" style={{ display:'flex',gap:14,flexWrap:'wrap',alignItems:'center' }}>
              <button className="cta-primary" style={{ fontSize:12 }} onClick={()=>navigate('contact')}>
                START A CONVERSATION <span className="arr">➜</span>
              </button>
              <button className="cta-glass" style={{ fontSize:12 }} onClick={()=>navigate('services')}>
                EXPLORE SERVICES
              </button>
            </div>

            {/* Quick stats bar */}
            <div
              className="home-hero-stats"
              style={{
                display:'flex',
                gap:32,
                marginTop:56,
                paddingTop:32,
                borderTop:'1px solid rgba(255,255,255,0.08)'
              }}
            >
              {[{v:'1.2M+',l:'Emails Monthly'},{v:'98%',l:'Delivery Target'},{v:'10+',l:'Cities Served'}].map(s=>(
                <div key={s.l}>
                  <div style={{ fontFamily:'var(--serif)',fontSize:26,fontWeight:700,color:'#fff',lineHeight:1 }}>{s.v}</div>
                  <div style={{ fontSize:11,color:'rgba(255,255,255,0.35)',marginTop:4,letterSpacing:'0.08em' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="home-hero-orbit" style={{ display:'flex',justifyContent:'center',alignItems:'center' }}>
            <EmailOrbit/>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position:'absolute',bottom:36,left:'50%',transform:'translateX(-50%)',display:'flex',flexDirection:'column',alignItems:'center',gap:10 }}>
          <span style={{ fontSize:9,letterSpacing:'0.24em',color:'rgba(255,255,255,0.25)',fontWeight:600 }}>SCROLL TO EXPLORE</span>
          <div style={{ width:1,height:40,background:'linear-gradient(to bottom,var(--orange) 0%,transparent 100%)',animation:'scroll-line 2s ease-in-out infinite' }}/>
        </div>
      </section>

      {/* ══ BRAND STATEMENT ══ */}
      <section className="sp-xl" style={{ background:'#323232',position:'relative',overflow:'hidden' }}>
        <div className="glow-blob" style={{ width:600,height:400,background:'radial-gradient(ellipse,rgba(255,97,1,0.07) 0%,transparent 70%)',bottom:0,right:0 }}/>
        <div className="cx" style={{ position:'relative',zIndex:1 }}>
          <span className="eyebrow rv" style={{ marginBottom:32,display:'flex' }}>THE OSPREON APPROACH</span>
          <div className="brand-statement-heading" style={{ maxWidth:1260 }}>
            <h2 className="font-serif rv d1" style={{ fontSize:'clamp(38px,4vw,64px)',fontWeight:700,lineHeight:1.08,color:'#fff' }}>EMAIL ISN'T JUST A CHANNEL.</h2>
             <h2 className="font-serif rv d2" style={{ fontSize:'clamp(38px,3.8vw,64px)',fontWeight:700,lineHeight:1.2,color:'var(--orange)' }}>IT'S INFRASTRUCTURE.</h2>
            <h2 className="font-serif rv d3" style={{ fontSize:'clamp(38px,3.2vw,64px)',fontWeight:700,lineHeight:1.2,color:'rgba(255,255,255,0.25)' }}>IT'S DATA. IT'S GROWTH.</h2>
          </div>
          <div
            className="brand-statement-copy"
            style={{
              display:'grid',
              gridTemplateColumns:'1fr 1fr',
              gap:60,
              marginTop:60,
              paddingTop:60,
              borderTop:'1px solid rgba(255,255,255,0.07)'
            }}
          >
            <p className="rv d2" style={{ fontSize:17,color:'rgba(255,255,255,0.52)',lineHeight:1.85 }}>
              We don't press send and hope for the best. We engineer the complete email growth system — from the infrastructure that delivers reliably to the strategy that converts consistently.
            </p>
            <p className="rv d3" style={{ fontSize:17,color:'rgba(255,255,255,0.38)',lineHeight:1.85 }}>
              Every OSPREON engagement starts with the technical foundation and builds upward — ensuring that when your campaigns are live, they perform at the level your business demands.
            </p>
          </div>
        </div>
      </section>

      {/* ══ PERFORMANCE NUMBERS ══ */}
      <section className="sp" style={{ background:'#242424',position:'relative' }}>
        <div className="divider" style={{ position:'absolute',top:0,left:0,right:0 }}/>
        <div className="divider" style={{ position:'absolute',bottom:0,left:0,right:0 }}/>
        <div className="cx">
          <div className="performance-grid" style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:3 }}>
            {[
              {to:12,suffix:'M+',label:'Emails Processed Monthly',sub:'placeholder metric*'},
              {to:98,suffix:'%', label:'Delivery Infrastructure Target',sub:'placeholder metric*'},
              {to:48,suffix:'%', label:'Average Engagement Lift',sub:'placeholder metric*'},
              {to:3,  suffix:'.2X',label:'Revenue Efficiency Potential',sub:'placeholder metric*'},
            ].map((s,i)=>(
              <div key={i} className="stat-card glass rv" style={{ transitionDelay:`${i*0.10}s` }}>
                <div className="font-serif" style={{ fontSize:'clamp(40px,4vw,64px)',fontWeight:700,color:'#fff',lineHeight:1,marginBottom:10 }}>
                  <Counter to={s.to} suffix={s.suffix}/>
                </div>
                <div style={{ fontSize:11,letterSpacing:'0.13em',color:'rgba(255,255,255,0.42)',marginBottom:6,fontWeight:600 }}>{s.label}</div>
                <div style={{ fontSize:9,letterSpacing:'0.06em',color:'rgba(255,255,255,0.20)' }}>{s.sub}</div>
                <div style={{ marginTop:20,height:2,background:'linear-gradient(90deg,var(--orange) 0%,transparent 100%)',width:'36%',borderRadius:1 }}/>
              </div>
            ))}
          </div>
          <p style={{ fontSize:11,color:'rgba(255,255,255,0.18)',marginTop:20,letterSpacing:'0.04em' }}>* Design placeholder metrics. Not verified company performance claims.</p>
        </div>
      </section>

      {/* ══ APPROACH STICKY ══ */}
      <ApproachSection/>

      {/* ══ WHAT WE DO / PERFORMANCE ══ */}
      <section className="sp" style={{ background:'#323232' }}>
        <div className="cx">
          <div
            className="what-we-do-grid"
            style={{
              display:'grid',
              gridTemplateColumns:'1fr 1fr',
              gap:80,
              alignItems:'center'
            }}
          >
            <div>
              <span className="eyebrow rv" style={{ marginBottom:24,display:'flex' }}>WHAT WE DO</span>
              <h2 className="font-serif rv d1" style={{ fontSize:'clamp(34px,4vw,52px)',fontWeight:700,color:'#fff',lineHeight:1.15,marginBottom:10 }}>
                WE DON'T JUST<br/>SEND EMAIL.
              </h2>
              <h2 className="font-serif rv d2" style={{ fontSize:'clamp(34px,4vw,52px)',fontWeight:700,color:'var(--orange)',lineHeight:1.15,marginBottom:36 }}>
                WE ENGINEER<br/>PERFORMANCE.
              </h2>
              <p className="rv d3" style={{ fontSize:16,color:'rgba(255,255,255,0.55)',lineHeight:1.88,marginBottom:44,maxWidth:460 }}>
                From audience strategy and campaign execution to infrastructure, deliverability and optimization — OSPREON MEDIA connects every layer of the email growth system into one unified performance engine.
              </p>
              <button className="cta-primary rv d4" onClick={()=>navigate('services')}>
                OUR CAPABILITIES <span className="arr">➜</span>
              </button>
            </div>

            {/* Image editorial grid */}
            <div
              className="rv-scale what-we-do-images"
              style={{
                display:'grid',
                gridTemplateColumns:'1fr 1fr',
                gap:10
              }}
            >
              {[
                ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=380&fit=crop','EMAIL STRATEGY',300],
                ['https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&h=300&fit=crop','AUTOMATION',240],
                ['https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&h=300&fit=crop','INFRASTRUCTURE',240],
                ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=380&fit=crop','ANALYTICS',300],
              ].map(([src,label,h],i)=>(
                <div key={label} className="img-card" style={{ borderRadius:10,height:h as number }}>
                  <img src={src as string} alt={label as string} style={{ filter:'brightness(0.60) saturate(1)' }}/>
                  <div className="overlay"/>
                  <div style={{ position:'absolute',inset:0,padding:18,display:'flex',flexDirection:'column',justifyContent:'flex-end' }}>
                    <div style={{ fontSize:8,letterSpacing:'0.20em',color:'var(--orange)',fontWeight:700,marginBottom:6 }}>{label}</div>
                    <div style={{ display:'flex',alignItems:'center',gap:6 }}>
                      <div className="card-line" style={{ height:1,width:18,background:'var(--orange)' }}/>
                      <span className="card-arr" style={{ color:'var(--orange)',fontSize:13 }}>➜</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ MARQUEE ══ */}
      <section style={{ background:'#1e1e1e',padding:'22px 0',borderTop:'1px solid rgba(255,255,255,0.05)',borderBottom:'1px solid rgba(255,255,255,0.05)',overflow:'hidden' }}>
        <div style={{ display:'flex',gap:64,whiteSpace:'nowrap',animation:'marquee 22s linear infinite' }}>
          {['SCALE','PRECISION','DELIVERABILITY','PERFORMANCE','GROWTH','INFRASTRUCTURE','DATA','AUTOMATION','SCALE','PRECISION','DELIVERABILITY','PERFORMANCE','GROWTH','INFRASTRUCTURE'].map((w,i)=>(
            <span key={i} className="font-serif" style={{ fontSize:'clamp(36px,4vw,80px)',fontWeight:700,color:i%2===0?'rgba(255,255,255,0.06)':'rgba(255,97,1,0.13)',letterSpacing:'-0.02em' }}>{w}</span>
          ))}
        </div>
      </section>

      {/* ══ WHY EMAIL ACCORDION ══ */}
      <section className="sp" style={{ background:'#282828' }}>
        <div className="cx">
          <div
            className="why-email-grid"
            style={{
              display:'grid',
              gridTemplateColumns:'1fr 1fr',
              gap:96,
              alignItems:'start'
            }}
          >
            {/* Left image collage */}
            <div
              className="rv-scale why-email-images"
              style={{
                display:'grid',
                gridTemplateColumns:'1fr 1fr',
                gap:10
              }}
            >
              {[
                ['https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=280',320],
                ['https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=260',240],
                ['https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=260',240],
                ['https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=280',320],
              ].map(([src,h],i)=>(
                <div key={i} style={{ borderRadius:5,overflow:'hidden',height:h as number }}>
                  <img src={src as string} alt="" style={{ width:'100%',height:'100%',objectFit:'cover',filter:'brightness(0.45) saturate(1)',display:'block' }}/>
                </div>
              ))}
            </div>

            <div className="why-email-copy">
              <span className="eyebrow rv" style={{ marginBottom:24,display:'flex' }}>THE CHANNEL</span>
              <h2 className="font-serif rv d1" style={{ fontSize:'clamp(30px,3.8vw,52px)',fontWeight:700,color:'#fff',lineHeight:1.18,marginBottom:48 }}>
                WHY EMAIL STILL<br/><span style={{ color:'var(--orange)' }}>MATTERS.</span>
              </h2>
              <div className="rv d2">
                {[
                  [
                    '01',
                    'Direct Audience Access',
                    'Email puts your message directly in front of your customer — no algorithm, no bid, no gatekeeper.'
                  ],
                  [
                    '02',
                    'Personalized at Scale',
                    'Modern email enables hyper-personalized messaging that converts like individual conversations.'
                  ],
                  [
                    '03',
                    'Measurable Performance',
                    'Every open, click and conversion is tracked with a depth no other channel can match.'
                  ],
                  [
                    '04',
                    'Owned Relationships',
                    'Your email list is a permanent, owned asset that grows in value as your business does.'
                  ],
                  [
                    '05',
                    'Higher Retention',
                    'Consistent, valuable email communication dramatically increases repeat purchase and retention rates.'
                  ],
                  [
                    '06',
                    'Scalable Infrastructure',
                    'From 1,000 to 10 million sends — the right infrastructure handles growth without degrading results.'
                  ],
                ].map(([num, title, body], i) => (
                  <AccItem
                    key={num}
                    num={num}
                    title={title}
                    body={body}
                    isOpen={openAccordion === i}
                    onToggle={() =>
                      setOpenAccordion(
                        openAccordion === i ? null : i
                      )
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SERVICES EXPANDABLE ══ */}
      <section className="sp capabilities-section" style={{ background:'#1e1e1e',position:'relative',overflow:'hidden' }}>
        <div className="grid-overlay" style={{ position:'absolute',inset:0 }}/>
        <div className="cx" style={{ position:'relative',zIndex:1 }}>
          <div
            className="services-header-grid"
            style={{
              display:'grid',
              gridTemplateColumns:'1fr 1fr',
              gap:80,
              marginBottom:64
            }}
          >
            <div>
              <span className="eyebrow rv" style={{ marginBottom:24,display:'flex' }}>CAPABILITIES</span>
              <h2 className="font-serif rv d1" style={{ fontSize:'clamp(36px,4.5vw,64px)',fontWeight:700,color:'#fff',lineHeight:1.12 }}>
                PERFORMANCE<br/>INFRASTRUCTURE<br/>
                <em style={{ color:'var(--orange)',fontSize:'0.75em',fontStyle:'italic' }}>for modern businesses.</em>
              </h2>
            </div>
            <div className="rv d2" style={{ display:'flex',alignItems:'flex-end',paddingBottom:8 }}>
              <p style={{ fontSize:16,color:'rgba(255,255,255,0.48)',lineHeight:1.85 }}>
                Six integrated capability areas designed to build, scale and sustain email performance for ambitious organizations — from early-stage to enterprise.
              </p>
            </div>
          </div>

          <div style={{ borderTop:'1px solid rgba(255,255,255,0.08)' }}>
            {[
              ['01','Email Marketing','Campaign strategy, creative direction, audience segmentation, A/B testing and full-service execution — built for measurable performance over vanity metrics.'],
              ['02','Email Automation','Behavioral triggers, lifecycle journeys, welcome sequences and drip campaigns that engage customers at exactly the right moment, every time.'],
              ['03','Deliverability Engineering','Inbox placement optimization, sender reputation management, authentication setup (SPF, DKIM, DMARC) and proactive ISP relationship management.'],
              ['04','SMTP Infrastructure','Dedicated sending infrastructure, IP warmup strategies, high-volume distribution systems and 24/7 real-time monitoring at scale.'],
              ['05','Audience & Data','List building, segmentation architecture, hygiene, personalization data management and consent compliance across all markets.'],
              ['06','Performance Marketing','Paid social, lead generation campaigns, LinkedIn outreach and integrated digital growth strategies beyond the inbox.'],
            ].map(([n, t, d], i) => (
              <SvcRow
                key={n as string}
                num={n as string}
                title={t as string}
                desc={d as string}
                delay={i * 0.07}
                isOpen={openService === i}
                onToggle={() =>
                  setOpenService(
                    openService === i ? null : i
                  )
                }
              />
            ))}
          </div>

          <div className="rv" style={{ marginTop:56,textAlign:'center' }}>
            <button className="cta-primary" onClick={()=>navigate('services')}>
              VIEW ALL SERVICES <span className="arr">➜</span>
            </button>
          </div>
        </div>
      </section>

      {/* ══ INFRASTRUCTURE VISUAL ══ */}
      <section
        className="infrastructure-section"
        style={{
          background:'#242424',
          position:'relative',
          overflow:'hidden'
        }}
      >
        <div style={{ position:'absolute',inset:0,backgroundImage:'url(https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1800&h=1000&fit=crop&auto=format)',backgroundSize:'cover',backgroundPosition:'center',opacity:0.07 }}/>
        <div className="cx sp" style={{ position:'relative',zIndex:1 }}>
          <div
            className="infrastructure-grid"
            style={{
              display:'grid',
              gridTemplateColumns:'1fr 1fr',
              gap:80,
              alignItems:'center'
            }}
          >
            <div>
              <span className="eyebrow rv" style={{ marginBottom:32,display:'flex' }}>INFRASTRUCTURE</span>
              <h2 className="font-serif rv d1" style={{ fontSize:'clamp(56px,7vw,96px)',fontWeight:700,color:'#fff',lineHeight:0.97,letterSpacing:'-0.02em' }}>
                PERFORMANCE
              </h2>
              <h2 className="font-serif rv d2" style={{ fontSize:'clamp(56px,7vw,96px)',fontWeight:700,color:'var(--orange)',lineHeight:0.97,letterSpacing:'-0.02em' }}>
                INFRA-<br/>STRUCTURE
              </h2>
              <h2 className="font-serif rv d3" style={{ fontSize:'clamp(28px,3.5vw,52px)',fontWeight:400,fontStyle:'italic',color:'rgba(255,255,255,0.38)',lineHeight:1.2,marginBottom:52 }}>
                for ambitious brands.
              </h2>
              <button className="cta-primary rv d4" onClick={()=>navigate('services')}>
                EXPLORE INFRASTRUCTURE <span className="arr">➜</span>
              </button>
            </div>

            <div className="rv d2">
              {['HIGH-VOLUME EMAIL DISTRIBUTION','ADVANCED LIST SEGMENTATION','CAMPAIGN EXECUTION','SMTP INFRASTRUCTURE MANAGEMENT','DELIVERABILITY MONITORING','IP & DOMAIN REPUTATION MANAGEMENT','REAL-TIME ANALYTICS & REPORTING'].map((item,i)=>(
                <div key={item}
                  style={{ display:'flex',alignItems:'center',gap:18,padding:'18px 0',borderBottom:'1px solid rgba(255,255,255,0.07)',cursor:'pointer' }}
                  onMouseEnter={e=>{const t=e.currentTarget.querySelector('span:last-child') as HTMLElement;if(t) t.style.color='#fff';const n=e.currentTarget.querySelector('.infra-num') as HTMLElement;if(n) n.style.color='var(--orange)'}}
                  onMouseLeave={e=>{const t=e.currentTarget.querySelector('span:last-child') as HTMLElement;if(t) t.style.color='rgba(255,255,255,0.60)';const n=e.currentTarget.querySelector('.infra-num') as HTMLElement;if(n) n.style.color='rgba(255,97,1,0.55)'}}
                >
                  <span className="infra-num" style={{ fontSize:10,color:'rgba(255,97,1,0.55)',fontWeight:700,minWidth:26,transition:'color 200ms' }}>0{i+1}</span>
                  <span style={{ fontSize:12,letterSpacing:'0.10em',color:'rgba(255,255,255,0.60)',fontWeight:600,flex:1,transition:'color 200ms' }}>{item}</span>
                  <span style={{ color:'rgba(255,97,1,0.35)',fontSize:14 }}>+</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ INDUSTRIES ══ */}
      <section className="sp" style={{ background:'#323232' }}>
        <div className="cx">
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:56,flexWrap:'wrap',gap:24 }}>
            <div>
              <span className="eyebrow rv" style={{ marginBottom:18,display:'flex' }}>INDUSTRIES WE SERVE</span>
              <h2 className="font-serif rv d1" style={{ fontSize:'clamp(30px,4vw,56px)',fontWeight:700,color:'#fff',lineHeight:1.15,maxWidth:920 }}>
                BUILT AROUND THE WAY<br/><span style={{ fontSize:'clamp(30px,3vw,52px)', color:'var(--orange)' }}>YOUR BUSINESS GROWS.</span>
              </h2>
            </div>
            <button className="cta-glass rv d2" onClick={()=>navigate('industries')}>ALL INDUSTRIES <span className="arr">➜</span></button>
          </div>

          <div
            className="industries-grid"
            style={{
              display:'grid',
              gridTemplateColumns:'repeat(4,1fr)',
              gap:10
            }}
          >
            {[
              ['E-Commerce',        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=380&fit=crop','Cart recovery, loyalty & repeat purchase automation.'],
              ['Healthcare',        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=380&fit=crop','Compliant patient communication & healthcare marketing.'],
              ['Real Estate',       'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=380&fit=crop','Long-cycle lead nurturing with precision sequences.'],
              ['Finance',           'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=380&fit=crop','Regulated, high-trust communication at scale.'],
              ['IT & SaaS',         'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=380&fit=crop','Onboarding, activation and churn reduction programs.'],
              ['Education',         'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=380&fit=crop','Enrollment campaigns & student engagement.'],
              ['Travel & Tourism',  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=380&fit=crop','Seasonal campaigns and booking recovery flows.'],
              ['Restaurants & Hotels','https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=380&fit=crop','Reservation driving campaigns and loyalty programs.'],
            ].map(([name,img,desc],i)=>(
              <IndCard key={name as string} name={name as string} img={img as string} desc={desc as string} delay={i*0.07}/>
            ))}
          </div>
        </div>
      </section>

      {/* ══ GLOBAL COMPLIANCE ══ */}
      <ComplianceSection/>

      {/* ══ PROCESS ══ */}
      <section className="sp process-section" style={{ background:'#323232' }}>
        <div className="cx">
          <span className="eyebrow rv" style={{ marginBottom:24,display:'flex' }}>HOW WE WORK</span>
          <h2 className="font-serif rv d1" style={{ fontSize:'clamp(30px,3.8vw,52px)',fontWeight:700,color:'#fff',marginBottom:56,lineHeight:1.15 }}>
            A SYSTEM BUILT FOR <span style={{ color:'var(--orange)' }}>SCALE.</span>
          </h2>

          <div
            className="process-steps"
            style={{
              display:'grid',
              gridTemplateColumns:'repeat(7,1fr)',
              gap:0,
              marginBottom:3
            }}
          >
            {steps.map((s,i)=>(
              <button key={s.n} className={`proc-step${activeProc===i?' active':''}`}
                onClick={()=>setActiveProc(i)}
                style={{ width:'100%',textAlign:'left',border:'none',cursor:'pointer' }}>
                <div style={{ fontSize:10,color:activeProc===i?'var(--orange)':'rgba(255,255,255,0.25)',fontWeight:700,letterSpacing:'0.14em',marginBottom:10,transition:'color 250ms' }}>{s.n}</div>
                <div className="font-serif" style={{ fontSize:15,color:activeProc===i?'#fff':'rgba(255,255,255,0.25)',fontWeight:700,transition:'color 250ms',lineHeight:1.2 }}>{s.t}</div>
              </button>
            ))}
          </div>

          <div
            className="glass process-detail"
            style={{
              borderRadius:6,
              padding:'40px 48px'
            }}
          >
            <div
              className="compliance-grid"
              style={{
                display:'grid',
                gridTemplateColumns:'1fr 1fr',
                gap:72,
                alignItems:'start'
              }}
            >
              <div className="font-serif" style={{ fontSize:80,fontWeight:700,color:'rgba(255,97,1,0.12)',lineHeight:1 }}>{steps[activeProc].n}</div>
              <div>
                <h3 className="font-serif" style={{ fontSize:30,fontWeight:700,color:'#fff',marginBottom:16 }}>{steps[activeProc].t}</h3>
                <p style={{ fontSize:16,color:'rgba(255,255,255,0.55)',lineHeight:1.85,maxWidth:680 }}>{steps[activeProc].d}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CASE STUDIES ══ */}
      <section className="sp" style={{ background:'#242424' }}>
        <div className="cx">
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:56,flexWrap:'wrap',gap:24 }}>
            <div>
              <span className="eyebrow rv" style={{ marginBottom:18,display:'flex' }}>RESULTS</span>
              <h2 className="font-serif rv d1" style={{ fontSize:'clamp(30px,4vw,56px)',fontWeight:700,color:'#fff',lineHeight:1.15 }}>
                PROVEN ACROSS <span style={{ color:'var(--orange)' }}>INDUSTRIES.*</span>
              </h2>
            </div>
            <span className="rv d2" style={{ fontSize:12,color:'rgba(255,255,255,0.25)',letterSpacing:'0.06em',maxWidth:280,lineHeight:1.6 }}>
            </span>
          </div>
          <div
            className="case-study-grid"
            style={{
              display:'grid',
              gridTemplateColumns:'repeat(3,1fr)',
              gap:10
            }}
          >
            {cases.map((c,i)=><CaseStudyCard key={i} c={c} i={i}/>)}
          </div>
        </div>
      </section>

      {/* ══ PARTNERS ══ */}
      <section className="sp" style={{ background:'#1e1e1e' }}>
        <div className="cx">
          <div style={{ textAlign:'center',marginBottom:56 }}>
            <span className="eyebrow rv" style={{ marginBottom:18,justifyContent:'center' }}>CLIENTS & PARTNERS</span>
            <h2 className="font-serif rv d1" style={{ fontSize:'clamp(28px,3.5vw,48px)',fontWeight:700,color:'#fff',lineHeight:1.2 }}>
              BUILT FOR AMBITIOUS <span style={{ color:'var(--orange)' }}>BUSINESSES.</span>
            </h2>
          </div>

          {/* Brand ecosystem — 5 × 4 */}
          <div className="rv d2 partner-grid">
            {partnerLogos.map(({ url, slug, color }) => (
              <div
                key={url}
                className="partner-card"
                style={{
                  '--brand-color': color,
                } as React.CSSProperties}
              >
                <div className="partner-logo">
                  <img
                    src={url}
                    alt={slug}
                    className="partner-logo-image"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FINAL CTA ══ */}
      <section className="sp-xl" style={{ background:'#323232',position:'relative',overflow:'hidden',textAlign:'center' }}>
        <div className="glow-blob" style={{ width:700,height:700,background:'radial-gradient(circle,rgba(255,97,1,0.14) 0%,transparent 60%)',top:'50%',left:'50%',transform:'translate(-50%,-50%)',animation:'pulse-glow 3.5s ease-in-out infinite' }}/>
        <div className="grid-overlay" style={{ position:'absolute',inset:0 }}/>
        <div className="cx final-cta-inner" style={{ position:'relative',zIndex:1 }}>
          <span className="eyebrow rv" style={{ marginBottom:28,justifyContent:'center' }}>READY TO SCALE?</span>
          <h2 className="font-serif rv d1" style={{ fontSize:'clamp(64px,7vw,96px)',fontWeight:700,color:'#fff',lineHeight:0.92,letterSpacing:'.1em',marginBottom:20 }}>
            OWN YOUR<br/><span style={{ fontStyle:'italic', color:'var(--orange)', fontSize:'clamp(64px,5vw,72px)', fontWeight:700, lineHeight:0.92, letterSpacing:'.1em'}}>Growth.</span>
          </h2>
          <p className="font-serif rv d2" style={{ fontSize:22,fontStyle:'italic',color:'rgba(255,255,255,0.35)',marginBottom:60 }}>
            One campaign at a time. One system at a time.
          </p>
          <div className="rv d3">
            <button className="cta-primary" style={{ padding:'20px 52px',fontSize:13 }} onClick={()=>navigate('contact')}>
              START A CONVERSATION <span className="arr">➜</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ── Reusable sub-components ── */
function AccItem({
  num,
  title,
  body,
  isOpen,
  onToggle,
}: {
  num: string
  title: string
  body: string
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div
      className={`acc-row${isOpen ? ' open' : ''}`}
      onClick={onToggle}
      style={{
        paddingLeft: isOpen ? 6 : 0,
        transition: 'padding 300ms',
        cursor: 'pointer',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '22px 0',
          gap: 18,
        }}
      >
        <span
          style={{
            fontSize: 11,
            color: 'var(--orange)',
            fontWeight: 700,
            minWidth: 28,
          }}
        >
          {num}
        </span>

        <span
          className="font-serif"
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: '#fff',
            flex: 1,
          }}
        >
          {title}
        </span>

        <span
          style={{
            color: isOpen
              ? 'var(--orange)'
              : 'rgba(255,255,255,0.35)',
            fontSize: 20,
            transform: isOpen
              ? 'rotate(45deg)'
              : 'none',
            transition: 'all 250ms',
            flexShrink: 0,
          }}
        >
          +
        </span>
      </div>

      <div
        style={{
          maxHeight: isOpen ? 240 : 0,
          overflow: 'hidden',
          transition:
            'max-height 350ms cubic-bezier(.16,1,.3,1)',
          paddingLeft: 46,
        }}
      >
        <p
          style={{
            fontSize: 14,
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.85,
            paddingBottom: 22,
            margin: 0,
          }}
        >
          {body}
        </p>
      </div>
    </div>
  )
}

function SvcRow({
  num,
  title,
  desc,
  delay,
  isOpen,
  onToggle,
}: {
  num: string
  title: string
  desc: string
  delay: number
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div
      className="svc-row rv"
      style={{
        transitionDelay: `${delay}s`,
        cursor: 'pointer',
      }}
      onClick={onToggle}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '28px 0',
          gap: 24,
        }}
      >
        <span
          className="font-serif"
          style={{
            fontSize: 13,
            color: 'rgba(255,97,1,0.55)',
            minWidth: 40,
          }}
        >
          {num}
        </span>

        <span
          className="font-serif"
          style={{
            fontSize: 'clamp(18px,2.4vw,26px)',
            fontWeight: 700,
            color: '#fff',
            flex: 1,
          }}
        >
          {title}
        </span>

        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            border: `1px solid ${
              isOpen
                ? 'rgba(255,97,1,0.55)'
                : 'rgba(255,255,255,0.14)'
            }`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: isOpen ? 'rotate(45deg)' : 'none',
            transition: 'all 250ms',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              color: isOpen
                ? 'var(--orange)'
                : 'rgba(255,255,255,0.38)',
              fontSize: 20,
              lineHeight: 1,
            }}
          >
            +
          </span>
        </div>
      </div>

      <div
        style={{
          maxHeight: isOpen ? 360 : 0,
          overflow: 'hidden',
          transition:
            'max-height 380ms cubic-bezier(.16,1,.3,1)',
        }}
      >
        <div
          style={{
            paddingLeft: 64,
            paddingBottom: 28,
          }}
        >
          <p
            style={{
              fontSize: 15,
              color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.88,
              marginBottom: 22,
            }}
          >
            {desc}
          </p>

          <button
            className="cta-glass"
            style={{
              fontSize: 10,
              padding: '10px 20px',
            }}
            onClick={(e) => {
              e.stopPropagation()
            }}
          >
            EXPLORE CAPABILITY
            <span className="arr">➜</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function IndCard({ name, img, desc, delay }: { name:string; img:string; desc:string; delay:number }) {
  const [hov, setHov] = useState(false)
  return (
    <div className="img-card rv" style={{ borderRadius:5,height:280,transitionDelay:`${delay}s` }}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}>
      <img src={img} alt={name} style={{ filter:'brightness(0.40) saturate(0.65)',transform:hov?'scale(1.06)':'scale(1)',transition:'transform 700ms cubic-bezier(.16,1,.3,1)' }}/>
      <div className="overlay"/>
      <div style={{ position:'absolute',inset:0,padding:22,display:'flex',flexDirection:'column',justifyContent:'flex-end' }}>
        <span style={{ fontSize:8,letterSpacing:'0.22em',color:'var(--orange)',fontWeight:700,marginBottom:7 }}>INDUSTRY</span>
        <h3 className="font-serif" style={{ fontSize:17,fontWeight:700,color:'#fff',marginBottom:6,lineHeight:1.2 }}>{name}</h3>
        <p style={{ fontSize:12,color:hov?'rgba(255,255,255,0.55)':'rgba(255,255,255,0)',transition:'color 300ms',lineHeight:1.55,marginBottom:10 }}>{desc}</p>
        <div style={{ display:'flex',alignItems:'center',gap:6 }}>
          <div className="card-line" style={{ height:1,width:16,background:'var(--orange)' }}/>
          <span className="card-arr" style={{ color:'var(--orange)',fontSize:13 }}>➜</span>
        </div>
      </div>
    </div>
  )
}
