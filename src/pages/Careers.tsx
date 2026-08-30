import { useState, useEffect } from 'react'

function useRv() {
  useEffect(()=>{
    const obs = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); obs.unobserve(e.target) } }),{ threshold:0.10 })
    document.querySelectorAll('.rv,.rv-left,.rv-scale').forEach(el=>obs.observe(el))
    return ()=>obs.disconnect()
  },[])
}

const jobs = [
  { t:'Senior Email Marketing Strategist',d:'Strategy',l:'Delhi / Remote',e:'4–7 years',type:'Full-time',desc:'Lead end-to-end email strategy for high-growth clients across e-commerce, SaaS and finance verticals.',resp:['Develop omni-channel email strategies','Drive A/B testing frameworks','Manage client relationships','Report on campaign performance'],req:['4+ years email marketing','Expert-level ESPs (Klaviyo, Mailchimp, etc.)','Strong data analysis skills'] },
  { t:'Email Deliverability Engineer',d:'Infrastructure',l:'Bangalore / Remote',e:'3–5 years',type:'Full-time',desc:'Own inbox placement, sender reputation and SMTP infrastructure for high-volume sending operations.',resp:['Monitor and optimize delivery rates','Configure SPF, DKIM, DMARC','Manage IP warming','Work with ISPs on reputation issues'],req:['Deep understanding of email protocols','Experience with MTAs (Postfix, PowerMTA)','SMTP infrastructure knowledge'] },
  { t:'Campaign Creative Lead',d:'Creative',l:'Mumbai / Hybrid',e:'3–6 years',type:'Full-time',desc:'Design high-converting email templates and lead creative direction for major campaign launches.',resp:['Design responsive email templates','Create campaign concepts','A/B test creative elements','Maintain brand consistency'],req:['Strong HTML/CSS for email','Experience in ospreon','Portfolio of email campaigns'] },
  { t:'Business Development Manager',d:'Sales',l:'Delhi / Hybrid',e:'2–5 years',type:'Full-time',desc:"Drive new business acquisition across OSPREON's full service portfolio.",resp:['Generate and qualify new leads','Present service proposals','Manage sales pipeline','Meet quarterly revenue targets'],req:['B2B sales experience','Knowledge of digital marketing','Excellent communication skills'] },
  { t:'Data & Analytics Specialist',d:'Analytics',l:'Hyderabad / Remote',e:'2–4 years',type:'Full-time',desc:'Build reporting frameworks and extract performance insights across campaigns and infrastructure.',resp:['Build custom dashboards','Analyze campaign data','Create attribution models','Present insights to clients'],req:['SQL and data visualization','Experience with GA4 and ESPs','Strong analytical thinking'] },
]

function JobRow({
  job,
  onApply,
}: {
  job: typeof jobs[0]
  onApply: (job: typeof jobs[0]) => void
}) {
  const [open, setOpen] = useState(false)

  return (
    <div
      style={{
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >

      <button
        className="career-job-trigger"
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '28px 0',
          display: 'grid',
          gridTemplateColumns: '64px 1fr auto',
          gap: 20,
          alignItems: 'center',
          textAlign: 'left',
        }}
      >

        <span
          className="career-job-number"
          style={{
            fontFamily: 'var(--serif)',
            fontSize: 12,
            color: 'rgba(255,97,1,0.55)',
          }}
        >
          {String(jobs.indexOf(job) + 1).padStart(2, '0')}
        </span>

        <div>

          <div
            className="career-job-title font-serif"
            style={{
              fontSize: 'clamp(17px,2.2vw,24px)',
              fontWeight: 700,
              color: open ? 'var(--orange)' : '#fff',
              marginBottom: 9,
              transition: 'color 250ms',
            }}
          >
            {job.t}
          </div>

          <div
            className="career-job-meta"
            style={{
              display: 'flex',
              gap: 20,
              flexWrap: 'wrap',
            }}
          >
            {[job.d, job.l, job.e, job.type].map(tag => (
              <span
                key={tag}
                style={{
                  fontSize: 10,
                  color: 'rgba(255,255,255,0.30)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

        </div>

        <div
          className="svc-toggle"
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: `1px solid ${
              open
                ? 'rgba(255,97,1,0.55)'
                : 'rgba(255,255,255,0.14)'
            }`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: open ? 'rotate(45deg)' : 'none',
            transition: 'all 250ms',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              color: open
                ? 'var(--orange)'
                : 'rgba(255,255,255,0.38)',
              fontSize: 20,
              lineHeight: 1,
            }}
          >
            +
          </span>
        </div>

      </button>


      <div
        style={{
          maxHeight: open ? 640 : 0,
          overflow: 'hidden',
          transition:
            'max-height 420ms cubic-bezier(.16,1,.3,1)',
        }}
      >

        <div
          style={{
            padding: '0 0 42px 104px',
          }}
        >

          <p
            style={{
              fontSize: 15,
              color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.85,
              marginBottom: 28,
              maxWidth: 720,
            }}
          >
            {job.desc}
          </p>


          <div
            className="career-open-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)',
              columnGap: 72,
              alignItems: 'start',
              marginBottom: 34,
            }}
          >
            
            {/* RESPONSIBILITIES */}

            <div className="career-open-column">

              <div className="career-section-label">
                RESPONSIBILITIES
              </div>

              <div className="career-items">
                {job.resp.map(item => (
                  <div
                    key={item}
                    className="career-list-item"
                  >
                    <span className="career-list-icon">
                      ➜
                    </span>

                    <span>
                      {item}
                    </span>
                  </div>
                ))}
              </div>

            </div>


            {/* REQUIREMENTS */}

            <div className="career-open-column">

              <div className="career-section-label">
                REQUIREMENTS
              </div>

              <div className="career-items">
                {job.req.map(item => (
                  <div
                    key={item}
                    className="career-list-item"
                  >
                    <span className="career-list-icon">
                      ◉
                    </span>

                    <span>
                      {item}
                    </span>
                  </div>
                ))}
              </div>

            </div>

          </div>


          <button
            className="cta-primary"
            style={{
              fontSize: 11,
            }}
            onClick={(e) => {
              e.stopPropagation()
              onApply(job)
            }}
          >
            APPLY FOR THIS ROLE
            <span className="arr">➜</span>
          </button>

        </div>

      </div>

    </div>
  )
}


export default function Careers() {
  useRv()

  const [applicationOpen, setApplicationOpen] = useState(false)
  const [selectedJob, setSelectedJob] = useState<typeof jobs[0] | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const openApplication = (job: typeof jobs[0] | null = null) => {
    setSelectedJob(job)
    setSubmitted(false)
    setApplicationOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeApplication = () => {
    setApplicationOpen(false)
    setSubmitted(false)
    setSelectedJob(null)
    document.body.style.overflow = ''
  }

  return (
    <div style={{ background: '#323232' }}>

      {/* =========================================
          HERO
      ========================================= */}

      <section
        style={{
          paddingTop: 148,
          paddingBottom: 110,
          background: '#1e1e1e',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div
          className="glow-blob"
          style={{
            width: 700,
            height: 600,
            background:
              'radial-gradient(ellipse,rgba(255,97,1,0.09) 0%,transparent 65%)',
            top: '-15%',
            right: '-10%',
          }}
        />

        <div
          className="cx careers-hero"
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'grid',
            gridTemplateColumns: '1fr 0.9fr',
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
              JOIN OSPREON
            </span>

            <h1
              className="font-serif rv d1"
              style={{
                fontSize:
                  'clamp(58px,5vw,96px)',
                fontWeight: 700,
                color: '#fff',
                lineHeight: 0.91,
                letterSpacing: '-0.035em',
                marginBottom: 32,
              }}
            >
              BUILD
              <br />

              <span
                style={{
                  color: 'var(--orange)',
                  fontStyle: 'italic',
                }}
              >
                WHAT'S NEXT.
              </span>
            </h1>

            <p
              className="rv d2"
              style={{
                fontSize: 17,
                color:
                  'rgba(255,255,255,0.45)',
                lineHeight: 1.85,
                maxWidth: 500,
                marginBottom: 42,
                fontStyle: 'italic',
              }}
            >
              We're building a team that thinks
              bigger, moves faster and cares deeply
              about the work. If you're looking for
              meaningful problems to solve — let's talk.
            </p>

            <div
              className="rv d3"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                flexWrap: 'wrap',
              }}
            >

              <button
                className="cta-primary"
                onClick={() =>
                  document
                    .getElementById('open-positions')
                    ?.scrollIntoView({
                      behavior: 'smooth',
                    })
                }
              >
                VIEW OPEN POSITIONS
                <span className="arr">➜</span>
              </button>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                }}
              >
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
                    {jobs.length}
                  </span>

                  <span
                    style={{
                      fontSize: 9,
                      color: 'rgba(255,255,255,0.30)',
                      letterSpacing: '0.15em',
                      fontWeight: 600,
                    }}
                  >
                    OPEN ROLES
                  </span>
                </div>

                
              </div>

            </div>

          </div>


          {/* RIGHT */}

          <div
            className="rv-scale careers-hero-visual"
            style={{
              position: 'relative',
              height: 520,
            }}
          >

            <div className="careers-photo-frame">

              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1100&h=1300&fit=crop&auto=format"
                alt="OSPREON team"
                className="careers-photo"
              />

              <div className="careers-photo-overlay" />

              <div className="careers-photo-caption">
                <span>OSPREON MEDIA</span>
                <span>PEOPLE / 01</span>
              </div>

            </div>

            <div className="careers-floating-card">

              <div className="careers-card-label">
                <span>THE TEAM</span>
                <span>●</span>
              </div>

              <div
                className="font-serif"
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#fff',
                  lineHeight: 1.35,
                  marginTop: 10,
                }}
              >
                Smart people.
                <br />
                Serious ambition.
              </div>

              <div
                style={{
                  height: 1,
                  width: 30,
                  background: 'var(--orange)',
                  marginTop: 18,
                }}
              />

            </div>

            <div className="careers-location">
              DELHI · MUMBAI · BANGALORE · HYDERABAD
            </div>

          </div>

        </div>
      </section>


      {/* =========================================
          CULTURE
      ========================================= */}

      <section
        className="sp careers-culture"
        style={{
          background: '#282828',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div className="cx">

          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                '0.75fr 1.25fr',
              gap: 90,
            }}
          >

            <div>

              <span
                className="eyebrow rv"
                style={{
                  marginBottom: 24,
                  display: 'flex',
                }}
              >
                OUR CULTURE
              </span>

              <h2
                className="font-serif rv d1"
                style={{
                  fontSize:
                    'clamp(32px,4vw,58px)',
                  color: '#fff',
                  lineHeight: 1.12,
                  fontWeight: 700,
                }}
              >
                How we
                <br />

                <span
                  style={{
                    color: 'var(--orange)',
                    fontStyle: 'italic',
                  }}
                >
                  work.
                </span>
              </h2>

              <p
                className="rv d2"
                style={{
                  marginTop: 28,
                  maxWidth: 330,
                  fontSize: 14,
                  color:
                    'rgba(255,255,255,0.38)',
                  lineHeight: 1.85,
                }}
              >
                We care about the quality of the
                thinking, the speed of execution and
                the impact of what we build.
              </p>

            </div>


            <div>

              {[
                ['01','OWNERSHIP','Take full responsibility for outcomes, not just outputs.'],
                ['02','CURIOSITY','Question assumptions. Find better ways. Never stop learning.'],
                ['03','EXECUTION','Ideas without execution are just ideas. We ship.'],
                ['04','INTEGRITY','We say what we mean and deliver what we promise.'],
                ['05','GROWTH','Yours, our clients’ and the company’s — together.'],
              ].map(([num, word, desc], i) => (

                <div
                  key={num}
                  className="careers-value rv"
                  style={{
                    transitionDelay:
                      `${i * 0.08}s`,
                  }}
                >

                  <span className="careers-value-number">
                    {num}
                  </span>

                  <div className="careers-value-content">

                    <h3 className="font-serif">
                      {word}
                    </h3>

                    <p>
                      {desc}
                    </p>

                  </div>

                  <span className="careers-value-arrow">
                    ↗
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>
      </section>


      {/* =========================================
          OPEN POSITIONS
      ========================================= */}

      <section
        id="open-positions"
        className="sp"
        style={{
          background: '#323232',
          position: 'relative',
        }}
      >

        <div className="cx">

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: 48,
              flexWrap: 'wrap',
              gap: 16,
            }}
          >

            <div>

              <span
                className="eyebrow rv"
                style={{
                  marginBottom: 16,
                  display: 'flex',
                }}
              >
                OPEN POSITIONS
              </span>

              <h2
                className="font-serif rv d1"
                style={{
                  fontSize:
                    'clamp(28px,3.5vw,48px)',
                  fontWeight: 700,
                  color: '#fff',
                  margin: 0,
                }}
              >
                Current Openings
              </h2>

            </div>

            <span
              className="rv d2"
              style={{
                fontSize: 13,
                color:
                  'rgba(255,255,255,0.35)',
                letterSpacing: '0.06em',
              }}
            >
              {jobs.length} positions available
            </span>

          </div>


          <div
            style={{
              borderTop:
                '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {jobs.map(job => (
              <JobRow
                key={job.t}
                job={job}
                onApply={openApplication}
              />
            ))}
          </div>


          {/* GENERAL APPLICATION */}

          <div
            className="rv"
            style={{
              marginTop: 52,
              padding: '44px 40px',
              background:
                'rgba(255,97,1,0.035)',
              border:
                '1px solid rgba(255,97,1,0.16)',
              borderRadius: 6,
              textAlign: 'center',
            }}
          >

            <div
              style={{
                fontSize: 9,
                color: 'var(--orange)',
                letterSpacing: '0.18em',
                fontWeight: 700,
                marginBottom: 14,
              }}
            >
              TALENT WITHOUT A TITLE
            </div>

            <h3
              className="font-serif"
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: '#fff',
                marginBottom: 12,
              }}
            >
              Don't see your role?
            </h3>

            <p
              style={{
                fontSize: 15,
                color:
                  'rgba(255,255,255,0.45)',
                marginBottom: 24,
              }}
            >
              We're always interested in exceptional
              talent. Send us your details.
            </p>

            <button
              className="cta-glass"
              onClick={() => openApplication(null)}
            >
              SEND OPEN APPLICATION
              <span className="arr">➜</span>
            </button>

          </div>

        </div>
      </section>

      {applicationOpen && (
        <div
          className="application-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeApplication()
            }
          }}
        >

          <div className="application-modal">

            {!submitted ? (

              <>

                {/* HEADER */}

                <div className="application-modal-header">

                  <div>

                    <div className="application-modal-eyebrow">
                      {selectedJob
                        ? 'APPLICATION'
                        : 'OPEN APPLICATION'}
                    </div>

                    <h2 className="font-serif application-modal-title">

                      {selectedJob
                        ? selectedJob.t
                        : 'Join OSPREON.'}

                    </h2>

                    {selectedJob && (

                      <div className="application-role-meta">

                        <span>
                          {selectedJob.d}
                        </span>

                        <span>
                          {selectedJob.l}
                        </span>

                        <span>
                          {selectedJob.e}
                        </span>

                        <span>
                          {selectedJob.type}
                        </span>

                      </div>

                    )}

                    <p className="application-modal-subtitle">

                      {selectedJob
                        ? `Apply for the ${selectedJob.t} position.`
                        : 'Tell us where you can make an impact.'}

                    </p>

                  </div>


                  <button
                    type="button"
                    className="application-modal-close"
                    onClick={closeApplication}
                  >
                    ×
                  </button>

                </div>


                {/* FORM */}

                <form
                  className="application-form"
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSubmitted(true)
                  }}
                >

                  {/* SELECTED ROLE */}

                  <div className="application-field">

                    <label>
                      APPLYING FOR
                    </label>

                    <select
                      name="role"
                      defaultValue={
                        selectedJob?.t || 'open-application'
                      }
                    >

                      <option
                        value="open-application"
                      >
                        Open Application
                      </option>

                      {jobs.map(job => (
                        <option
                          key={job.t}
                          value={job.t}
                        >
                          {job.t}
                        </option>
                      ))}

                    </select>

                  </div>


                  {/* NAME */}

                  <div className="application-form-grid">

                    <div className="application-field">

                      <label>
                        FIRST NAME *
                      </label>

                      <input
                        name="firstName"
                        type="text"
                        placeholder="First name"
                        required
                      />

                    </div>


                    <div className="application-field">

                      <label>
                        LAST NAME *
                      </label>

                      <input
                        name="lastName"
                        type="text"
                        placeholder="Last name"
                        required
                      />

                    </div>

                  </div>


                  {/* EMAIL */}

                  <div className="application-field">

                    <label>
                      EMAIL ADDRESS *
                    </label>

                    <input
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                    />

                  </div>


                  {/* PHONE */}

                  <div className="application-field">

                    <label>
                      PHONE NUMBER *
                    </label>

                    <input
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      required
                    />

                  </div>


                  {/* LOCATION */}

                  <div className="application-form-grid">

                    <div className="application-field">

                      <label>
                        CURRENT CITY *
                      </label>

                      <input
                        name="city"
                        type="text"
                        placeholder="Mumbai"
                        required
                      />

                    </div>


                    <div className="application-field">

                      <label>
                        NOTICE PERIOD
                      </label>

                      <select
                        name="noticePeriod"
                        defaultValue=""
                      >

                        <option value="" disabled>
                          Select
                        </option>

                        <option>
                          Immediate
                        </option>

                        <option>
                          15 Days
                        </option>

                        <option>
                          30 Days
                        </option>

                        <option>
                          60 Days
                        </option>

                        <option>
                          90 Days
                        </option>

                      </select>

                    </div>

                  </div>


                  {/* EXPERIENCE */}

                  <div className="application-form-grid">

                    <div className="application-field">

                      <label>
                        EXPERIENCE *
                      </label>

                      <select
                        name="experience"
                        defaultValue=""
                        required
                      >

                        <option value="" disabled>
                          Select experience
                        </option>

                        <option>0–1 years</option>
                        <option>1–3 years</option>
                        <option>3–5 years</option>
                        <option>5–8 years</option>
                        <option>8+ years</option>

                      </select>

                    </div>


                    <div className="application-field">

                      <label>
                        CURRENT / LAST COMPANY
                      </label>

                      <input
                        name="company"
                        type="text"
                        placeholder="Company name"
                      />

                    </div>

                  </div>


                  {/* LINKEDIN */}

                  <div className="application-field">

                    <label>
                      LINKEDIN PROFILE
                    </label>

                    <input
                      name="linkedin"
                      type="url"
                      placeholder="https://linkedin.com/in/..."
                    />

                  </div>


                  {/* PORTFOLIO */}

                  <div className="application-field">

                    <label>
                      PORTFOLIO / WEBSITE
                    </label>

                    <input
                      name="portfolio"
                      type="url"
                      placeholder="https://..."
                    />

                  </div>


                  {/* RESUME */}

                  <div className="application-field">

                    <label>
                      RESUME / CV *
                    </label>

                    <label className="application-upload">

                      <input
                        type="file"
                        name="resume"
                        accept=".pdf,.doc,.docx"
                        required
                      />

                      <div className="application-upload-icon">
                        ↑
                      </div>

                      <div className="application-upload-title">
                        Upload resume
                      </div>

                      <div className="application-upload-sub">
                        PDF / DOC / DOCX · Max 10MB
                      </div>

                    </label>

                  </div>


                  {/* COVER LETTER */}

                  <div className="application-field">

                    <label>
                      COVER LETTER / MESSAGE
                    </label>

                    <textarea
                      name="message"
                      rows={5}
                      placeholder={
                        selectedJob
                          ? `Why are you a strong fit for ${selectedJob.t}?`
                          : 'Tell us about yourself and where you can contribute.'
                      }
                    />

                  </div>


                  {/* CONSENT */}

                  <label className="application-consent">

                    <input
                      type="checkbox"
                      required
                    />

                    <span>
                      I confirm that the information provided is
                      accurate and I agree to be contacted regarding
                      opportunities at OSPREON MEDIA.
                    </span>

                  </label>


                  {/* SUBMIT */}

                  <button
                    type="submit"
                    className="cta-primary application-submit"
                  >
                    SUBMIT APPLICATION
                    <span className="arr">➜</span>
                  </button>

                </form>

              </>

            ) : (

              /* =================================================
                SUBMITTED
              ================================================= */

              <div className="application-success">

                <div className="application-success-icon">
                  ✓
                </div>

                <div className="application-modal-eyebrow">
                  APPLICATION SUBMITTED
                </div>

                <h2 className="font-serif">
                  You're in.
                </h2>

                <p>
                  Thank you for applying to OSPREON MEDIA.
                  Our team will review your application and
                  contact you if your profile matches the
                  opportunity.
                </p>


                {selectedJob && (

                  <div className="application-success-role">

                    <span>
                      APPLICATION FOR
                    </span>

                    <strong>
                      {selectedJob.t}
                    </strong>

                    <div>
                      {selectedJob.d} · {selectedJob.l}
                    </div>

                  </div>

                )}


                <div className="application-success-actions">

                  <button
                    type="button"
                    className="cta-primary"
                    onClick={closeApplication}
                  >
                    BACK TO CAREERS
                    <span className="arr">➜</span>
                  </button>

                </div>

              </div>

            )}

          </div>

        </div>
      )}

    </div>
  )
}
