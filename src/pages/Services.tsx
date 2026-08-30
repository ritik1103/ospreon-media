import { useState, useEffect } from 'react'

type Page = 'home'|'about'|'services'|'contact'|'careers'|'industries'|'locations'

function useRv() {
  useEffect(()=>{
    const obs = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); obs.unobserve(e.target) } }),{ threshold:0.10 })
    document.querySelectorAll('.rv,.rv-left,.rv-scale').forEach(el=>obs.observe(el))
    return ()=>obs.disconnect()
  },[])
}

const svcs = [
  { n:'01',t:'Email Marketing',s:'Campaign strategy, creative, segmentation and execution.',img:'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=480&fit=crop',benefits:['Audience segmentation & personalization','A/B testing frameworks','Performance reporting & attribution','Template design & development'],desc:'Full-service email marketing built around your growth goals. From audience strategy and creative development to deployment, testing and optimization — every campaign is engineered to outperform.' },
  { n:'02',t:'Email Automation',s:'Lifecycle journeys, behavioral triggers and drip campaigns.',img:'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&h=480&fit=crop',benefits:['Welcome & onboarding sequences','Behavioral trigger flows','Cart abandonment recovery','Re-engagement campaigns'],desc:'Automated email systems that work 24/7 — engaging customers at exactly the right moment with exactly the right message. We build lifecycle journeys that convert and retain.' },
  { n:'03',t:'Email Deliverability',s:'Inbox placement, reputation management and optimization.',img:'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700&h=480&fit=crop',benefits:['SPF, DKIM, DMARC setup','IP warming strategies','Blacklist monitoring & recovery','ISP relationship management'],desc:'The most technically demanding layer of email. We ensure your messages reach the inbox through meticulous infrastructure management, authentication and proactive reputation monitoring.' },
  { n:'04',t:'Bulk Email Services',s:'High-volume sending infrastructure and managed delivery.',img:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=700&h=480&fit=crop',benefits:['Managed SMTP infrastructure','Dedicated IP pools','Real-time delivery monitoring','Bounce & complaint management'],desc:'Sending at scale requires more than just a good ESP. We manage the complete infrastructure stack — from dedicated IP pools to real-time monitoring at millions of sends per day.' },
  { n:'05',t:'Cold Email Marketing',s:'Compliant outbound email for B2B lead generation.',img:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&h=480&fit=crop',benefits:['Domain & mailbox setup','Sequence strategy & copywriting','Reply handling systems','Lead qualification frameworks'],desc:'Carefully engineered outbound email campaigns for B2B prospecting. Built for deliverability, compliance and genuine engagement — not spray-and-pray volume approaches.' },
  { n:'06',t:'SMTP Infrastructure',s:'Dedicated sending servers and delivery system architecture.',img:'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700&h=480&fit=crop',benefits:['Server provisioning & configuration','MTA setup (Postfix, PowerMTA)','Load balancing & redundancy','Monitoring & alerting systems'],desc:'Custom SMTP infrastructure built for reliability, performance and scale. Whether you need a dedicated server or a distributed architecture handling millions of daily sends — we design and operate it.' },
  { n:'07',t:'Lead Generation',s:'Data-driven lead acquisition and qualification systems.',img:'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=700&h=480&fit=crop',benefits:['Audience targeting & research','Landing page optimization','Lead magnet development','CRM integration'],desc:'Systematic lead generation programs that fill your pipeline with qualified prospects — combining email, content and paid channels into an integrated acquisition system.' },
  { n:'08',t:'Digital Marketing',s:'Paid social, SEO and integrated digital growth.',img:'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=700&h=480&fit=crop',benefits:['Meta & Google Ads management','LinkedIn campaign execution','SEO content strategy','Cross-channel attribution'],desc:'Beyond the inbox — integrated digital marketing that amplifies your email investment through paid social, search and content, all connected to the same performance goal.' },
]

export default function Services({ navigate }: { navigate:(p:Page)=>void }) {
  useRv()
  const [open, setOpen] = useState<number>(0)

  return (
    <div style={{ background:'#323232' }}>
      {/* Hero */}
      <section
      className="services-main-hero"
        style={{
          paddingTop: 148,
          paddingBottom: 96,
          background:
            'linear-gradient(180deg,#1e1e1e 0%,#282828 55%,#323232 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          className="glow-blob"
          style={{
            width: 900,
            height: 700,
            background:
              'radial-gradient(ellipse,rgba(255,97,1,0.08) 0%,transparent 60%)',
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
          className="cx"
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'grid',
            gridTemplateColumns: '1.05fr 0.95fr',
            gap: 70,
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
              CAPABILITIES
            </span>

            <h1
              className="font-serif rv d1"
              style={{
                fontSize: 'clamp(32px,5vw,78px)',
                fontWeight: 700,
                color: 'var(--orange)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                marginBottom: 28,
              }}
            >
              PERFORMANCE
              <br />

              <span
                style={{
                  fontSize: 'clamp(32px,4vw,78px)',
                  color: '#fff',
                  fontStyle: 'normal',
                }}
              >
                INFRASTRUCTURE
              </span>

              <br />

              <span
                style={{
                  fontSize: '0.62em',
                  fontStyle: 'italic',
                  color: 'rgba(255,255,255,0.38)',
                }}
              >
                for modern businesses.
              </span>
            </h1>

            <p
              className="rv d2"
              style={{
                fontSize: 18,
                color: 'rgba(255,255,255,0.48)',
                lineHeight: 1.80,
                maxWidth: 520,
                marginBottom: 48,
              }}
            >
              Eight integrated service areas.
              <br />
              One objective: measurable email performance at scale.
            </p>

            <div
              className="rv d3"
              style={{
                display: 'flex',
                gap: 40,
              }}
            >
              {[
                ['8', 'Services'],
                ['10+', 'Cities'],
                ['6', 'Verticals'],
              ].map(([v, l]) => (
                <div key={l}>
                  <div
                    className="font-serif"
                    style={{
                      fontSize: 40,
                      fontWeight: 700,
                      color: '#fff',
                      lineHeight: 1,
                    }}
                  >
                    {v}
                  </div>

                  <div
                    style={{
                      fontSize: 11,
                      color: 'rgba(255,255,255,0.35)',
                      letterSpacing: '0.10em',
                      marginTop: 4,
                    }}
                  >
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — INFRASTRUCTURE VISUAL */}
          <div
            className="rv-scale"
            style={{
              position: 'relative',
              height: 470,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div className="service-visual">

              {/* Ambient glow */}
              <div className="service-visual-glow" />

              {/* Static orbit rings */}
              <div className="orbit orbit-1" />
              <div className="orbit orbit-2" />
              <div className="orbit orbit-3" />

              {/* Rotating node system */}
              <div className="node-orbit">

                {/* 01 — SMTP */}
                <div className="orbit-position node-top">
                  <div className="node-counter">
                    <div className="visual-node">
                      <span>1</span>
                      <b>SMTP</b>
                    </div>
                  </div>
                </div>

                {/* 02 — AUTOMATION */}
                <div className="orbit-position node-right">
                  <div className="node-counter">
                    <div className="visual-node">
                      <span>2</span>
                      <b>AUTO</b>
                    </div>
                  </div>
                </div>

                {/* 03 — DATA */}
                <div className="orbit-position node-bottom">
                  <div className="node-counter">
                    <div className="visual-node">
                      <span>3</span>
                      <b>DATA</b>
                    </div>
                  </div>
                </div>

                {/* 04 — LEADS */}
                <div className="orbit-position node-left">
                  <div className="node-counter">
                    <div className="visual-node">
                      <span>4</span>
                      <b>LEADS</b>
                    </div>
                  </div>
                </div>

              </div>

              {/* Center */}
              <div className="visual-center">

                <div className="visual-center-icon">
                  @
                </div>

                <div className="visual-center-title">
                  EMAIL
                </div>

                <div className="visual-center-sub">
                  PERFORMANCE
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Services list */}
      <section
        className="sp services-hero"
        style={{
          background: '#323232',
          position: 'relative',
        }}
      >
        <div className="cx">

          <div
            className="services-list"
            style={{
              borderTop: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {svcs.map((s, i) => {
              const isOpen = open === i

              return (
                <div
                  key={s.n}
                  className={`svc-row ${isOpen ? 'is-open' : ''}`}
                  onClick={() => {
                    setOpen(isOpen ? -1 : i)
                  }}
                >

                  {/* ROW HEADER */}
                  <div className="svc-header">

                    {/* Number */}
                    <div className="svc-number">
                      {s.n}
                    </div>

                    {/* Title + subtitle */}
                    <div className="svc-heading">

                      <div className="svc-title font-serif">
                        {s.t}
                      </div>

                      <div className="svc-subtitle">
                        {s.s}
                      </div>

                    </div>

                    {/* Arrow */}
                    <div className="svc-toggle">
                      <span>
                        +
                      </span>
                    </div>

                  </div>


                  {/* OPEN CONTENT */}
                  <div
                    className="svc-content"
                    style={{
                      gridTemplateRows: isOpen
                        ? '1fr'
                        : '0fr',
                    }}
                  >
                    <div className="svc-content-inner">

                      <div className="svc-content-grid">

                        {/* IMAGE */}
                        <div className="svc-image-wrap">

                          <img
                            src={s.img}
                            alt={s.t}
                            loading="lazy"
                            className="svc-image"
                          />

                          <div className="svc-image-overlay" />

                          <div className="svc-image-label">
                            <span>{s.n}</span>
                            <span>{s.t.toUpperCase()}</span>
                          </div>

                        </div>


                        {/* TEXT */}
                        <div className="svc-details">

                          <p className="svc-description">
                            {s.desc}
                          </p>

                          <div className="svc-deliverables">

                            <div className="svc-deliverables-label">
                              KEY DELIVERABLES
                            </div>

                            {s.benefits.map(b => (
                              <div
                                key={b}
                                className="svc-benefit"
                              >
                                <span>◉</span>
                                <span>{b}</span>
                              </div>
                            ))}

                          </div>

                          <button
                            className="cta-primary"
                            style={{
                              fontSize: 10,
                              padding: '11px 22px',
                              marginTop: 22,
                            }}
                            onClick={(e) => {
                              e.stopPropagation()
                              navigate('contact')
                            }}
                          >
                            GET STARTED
                            <span className="arr">➜</span>
                          </button>

                        </div>

                      </div>

                    </div>
                  </div>

                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section style={{ background:'#1e1e1e',padding:'80px 0',textAlign:'center',position:'relative',overflow:'hidden' }}>
        <div className="glow-blob" style={{ width:500,height:400,background:'radial-gradient(ellipse,rgba(255,97,1,0.10) 0%,transparent 65%)',top:'50%',left:'50%',transform:'translate(-50%,-50%)' }}/>
        <div className="cx" style={{ position:'relative',zIndex:1 }}>
          <h2 className="font-serif rv" style={{ fontSize:'clamp(30px,4vw,56px)',fontWeight:700,color:'#fff',marginBottom:18,lineHeight:1.2 }}>
            Not sure where to start?
          </h2>
          <p className="rv d1" style={{ fontSize:16,color:'rgba(255,255,255,0.45)',marginBottom:40 }}>
            We'll audit your current email setup and identify the highest-impact opportunities.
          </p>
          <button className="cta-primary rv d2" style={{ padding:'18px 44px' }} onClick={()=>navigate('contact')}>
            REQUEST AN AUDIT <span className="arr">➜</span>
          </button>
        </div>
      </section>
    </div>
  )
}
