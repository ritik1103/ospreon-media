import { useState } from 'react'

type FS = 'idle'|'loading'|'success'

function Field({ label, type='text', placeholder, req, half }: { label:string;type?:string;placeholder?:string;req?:boolean;half?:boolean }) {
  const [foc, setFoc] = useState(false)
  return (
    <div style={{ gridColumn: half ? 'span 1' : 'span 2' }}>
      <label style={{ display:'block',fontSize:9,letterSpacing:'0.20em',color:foc?'var(--orange)':'rgba(255,255,255,0.38)',fontWeight:700,marginBottom:10,transition:'color 200ms' }}>
        {label}{req&&<span style={{ color:'var(--orange)',marginLeft:4 }}>*</span>}
      </label>
      <input type={type} placeholder={placeholder} required={req}
        style={{ width:'100%',background:'rgba(255,255,255,0.04)',border:`1px solid ${foc?'rgba(255,97,1,0.55)':'rgba(255,255,255,0.10)'}`,borderRadius:3,padding:'14px 16px',color:'#fff',fontSize:14,fontFamily:'var(--sans)',outline:'none',transition:'border-color 200ms, box-shadow 200ms',boxShadow:foc?'0 0 0 3px rgba(255,97,1,0.10)':'none' }}
        onFocus={()=>setFoc(true)} onBlur={()=>setFoc(false)}
      />
    </div>
  )
}

function SelectField({ label, opts, req }: { label:string;opts:string[];req?:boolean }) {
  const [foc,setFoc]=useState(false)
  return (
    <div style={{ gridColumn:'span 2' }}>
      <label style={{ display:'block',fontSize:9,letterSpacing:'0.20em',color:foc?'var(--orange)':'rgba(255,255,255,0.38)',fontWeight:700,marginBottom:10,transition:'color 200ms' }}>
        {label}{req&&<span style={{ color:'var(--orange)',marginLeft:4 }}>*</span>}
      </label>
      <select required={req} onFocus={()=>setFoc(true)} onBlur={()=>setFoc(false)}
        style={{ width:'100%',background:'rgba(255,255,255,0.04)',border:`1px solid ${foc?'rgba(255,97,1,0.55)':'rgba(255,255,255,0.10)'}`,borderRadius:3,padding:'14px 16px',color:'#fff',fontSize:14,fontFamily:'var(--sans)',outline:'none',transition:'border-color 200ms',appearance:'none',backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='rgba(255,255,255,0.3)' fill='none' strokeWidth='1.5'/%3E%3C/svg%3E")`,backgroundRepeat:'no-repeat',backgroundPosition:'right 16px center',paddingRight:40 }}>
        <option value="" style={{ background:'#242424' }}>Select...</option>
        {opts.map(o=><option key={o} value={o} style={{ background:'#242424' }}>{o}</option>)}
      </select>
    </div>
  )
}

function TextareaField({ label, req }: { label:string;req?:boolean }) {
  const [foc,setFoc]=useState(false)
  return (
    <div style={{ gridColumn:'span 2' }}>
      <label style={{ display:'block',fontSize:9,letterSpacing:'0.20em',color:foc?'var(--orange)':'rgba(255,255,255,0.38)',fontWeight:700,marginBottom:10,transition:'color 200ms' }}>
        {label}{req&&<span style={{ color:'var(--orange)',marginLeft:4 }}>*</span>}
      </label>
      <textarea rows={5} required={req} onFocus={()=>setFoc(true)} onBlur={()=>setFoc(false)}
        placeholder="Tell us about your project, goals, current challenges and timeline..."
        style={{ width:'100%',background:'rgba(255,255,255,0.04)',border:`1px solid ${foc?'rgba(255,97,1,0.55)':'rgba(255,255,255,0.10)'}`,borderRadius:3,padding:'14px 16px',color:'#fff',fontSize:14,fontFamily:'var(--sans)',outline:'none',resize:'vertical',minHeight:120,transition:'border-color 200ms',boxShadow:foc?'0 0 0 3px rgba(255,97,1,0.10)':'none' }}
      />
    </div>
  )
}

export default function Contact() {
  const [fs, setFs] = useState<FS>('idle')
  const [consent, setConsent] = useState(false)

  const submit = (e:React.FormEvent)=>{ e.preventDefault(); setFs('loading'); setTimeout(()=>setFs('success'),2000) }

  return (
    <div className="contact-page" style={{ background:'#323232' }}>
      {/* HERO */}
      <section
        style={{
          paddingTop: 148,
          paddingBottom: 100,
          background: '#1e1e1e',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          className="glow-blob"
          style={{
            width: 800,
            height: 600,
            background:
              'radial-gradient(ellipse,rgba(255,97,1,0.10) 0%,transparent 65%)',
            top: '-20%',
            right: '-10%',
          }}
        />

        <div
          className="cx"
          style={{
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr 0.75fr',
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
              GET IN TOUCH
            </span>

            <h1
              className="font-serif rv d1"
              style={{
                fontSize:
                  'clamp(56px,8vw,110px)',
                fontWeight: 700,
                color: '#fff',
                lineHeight: 0.91,
                letterSpacing: '-0.035em',
                marginBottom: 32,
              }}
            >
              LET'S
              <br />

              <span
                style={{
                  color: 'var(--orange)',
                  fontStyle: 'italic',
                }}
              >
                TALK.
              </span>
            </h1>

            <p
              className="rv d2"
              style={{
                fontSize: 18,
                color:
                  'rgba(255,255,255,0.45)',
                lineHeight: 1.85,
                maxWidth: 510,
                marginBottom: 42,
              }}
            >
              Tell us what you're trying to achieve.
              We'll map a clear path to get you there —
              from strategy to infrastructure to measurable
              performance.
            </p>

            <div
              className="rv d3"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 18,
              }}
            >
              <span
                className="contact-status-dot"
              />

              <span
                style={{
                  fontSize: 9,
                  letterSpacing: '0.17em',
                  color:
                    'rgba(255,255,255,0.35)',
                }}
              >
                RESPONSE TIME
              </span>

              <strong
                style={{
                  fontSize: 10,
                  letterSpacing: '0.10em',
                  color: 'var(--orange)',
                }}
              >
                &lt; 24 HOURS
              </strong>
            </div>

          </div>

          {/* RIGHT — CONTACT DESK */}

<div
  className="rv-scale contact-desk-wrap"
  style={{
    position: 'relative',
    height: 430,
  }}
>
  <div className="contact-desk">

    {/* TOP LABEL */}
    <div className="contact-desk-top">
      <span>OSPREON / CONTACT</span>
      <span>01 — 01</span>
    </div>

    {/* MAIN MESSAGE */}
    <div className="contact-desk-main">

      <div className="contact-desk-index">
        01
      </div>

      <div>
        <span className="contact-desk-eyebrow">
          TELL US WHAT YOU'RE BUILDING
        </span>

        <h2 className="font-serif">
          Let's make
          <br />
          <em>it happen.</em>
        </h2>
      </div>

    </div>


    {/* DIVIDER */}
    <div className="contact-desk-divider" />


    {/* CONTACT ROWS */}
    <div className="contact-desk-links">

      <a href="mailto:hello@ospreonmedia.com">
        <span>EMAIL</span>
        <strong>hello@ospreonmedia.com</strong>
        <b>↗</b>
      </a>

      <a href="tel:+919876543210">
        <span>LinkedIN</span>
        <strong>https://www.linkedin.com/ospreon-media/</strong>
        <b>↗</b>
      </a>

    </div>


    {/* BOTTOM */}
    <div className="contact-desk-bottom">

      <div>
        <span>AVAILABLE FOR</span>
        <strong>NEW PROJECTS</strong>
      </div>

      <div>
        <span>RESPONSE</span>
        <strong>WITHIN 24 HOURS</strong>
      </div>

      <div className="contact-desk-status">
        <i />
        OPEN
      </div>

    </div>

  </div>

  {/* ORANGE OFFSET FRAME */}
  <div className="contact-desk-frame" />

</div>

        </div>
      </section>

      {/* Form split */}
      <section className="sp" style={{ background:'#323232' }}>
        <div className="cx">
          <div
            className="contact-layout"
            style={{
              display: 'grid',
              gridTemplateColumns: '330px 1fr',
              gap: 90,
              alignItems: 'start',
            }}
          >
            {/* Left info */}
            <div>
              <h2 className="font-serif" style={{ fontSize:32,fontWeight:700,color:'#fff',marginBottom:40,lineHeight:1.25 }}>
                Start a<br/><span style={{ color:'var(--orange)' }}>Conversation.</span>
              </h2>
              {[
                { icon:'✉',label:'EMAIL',val:'hello@ospreonmedia.com' },
                { icon:'◎',label:'LinkedIn',val:'https://www.linkedin.com/ospreon-media/' },
                { icon:'◉',label:'HEADQUARTERS',val:'Pune, Maharashtra, India' },
              ].map(item=>(
                <div
                  key={item.label}
                  className="contact-info-row"
                  style={{
                    display:'flex',
                    gap:16,
                    padding:'22px 0',
                    borderBottom:'1px solid rgba(255,255,255,0.07)'
                  }}
                >
                  <div style={{ width:40,height:40,borderRadius:'50%',background:'rgba(255,97,1,0.10)',border:'1px solid rgba(255,97,1,0.22)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,color:'var(--orange)',fontSize:15 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize:9,letterSpacing:'0.20em',color:'var(--orange)',fontWeight:700,marginBottom:5 }}>{item.label}</div>
                    <div style={{ fontSize:14,color:'rgba(255,255,255,0.70)' }}>{item.val}</div>
                  </div>
                </div>
              ))}
              <div style={{ marginTop:36 }}>
                <div style={{ fontSize:9,letterSpacing:'0.20em',color:'rgba(255,255,255,0.25)',fontWeight:700,marginBottom:16 }}>OUR LOCATIONS</div>
                <div style={{ display:'flex',flexWrap:'wrap',gap:7 }}>
                  {['Delhi','Mumbai','Bangalore','Hyderabad','Pune','Chennai','Kolkata','Gurgaon','Noida','Ahmedabad'].map(c=>(
                    <span key={c} style={{ fontSize:11,color:'rgba(255,255,255,0.38)',padding:'6px 12px',background:'rgba(255,255,255,0.04)',borderRadius:3,border:'1px solid rgba(255,255,255,0.07)' }}>{c}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="glass" style={{ borderRadius:8,padding:'48px 44px' }}>
              <div
                className="contact-form-heading"
                style={{
                  marginBottom: 30,
                }}
              >
                <div
                  style={{
                    fontSize: 9,
                    letterSpacing: '0.20em',
                    color: 'var(--orange)',
                    fontWeight: 700,
                    marginBottom: 10,
                  }}
                >
                  PROJECT ENQUIRY
                </div>

                <h2
                  className="font-serif"
                  style={{
                    fontSize: 28,
                    color: '#fff',
                    fontWeight: 700,
                    margin: 0,
                  }}
                >
                  Tell us what you're building.
                </h2>

                <p
                  style={{
                    fontSize: 13,
                    color: 'rgba(255,255,255,0.32)',
                    lineHeight: 1.7,
                    marginTop: 10,
                  }}
                >
                  The more context you give us, the better
                  we can help.
                </p>
              </div>
              {fs==='success' ? (
                <div style={{ textAlign:'center',padding:'60px 0' }}>
                  <div style={{ width:64,height:64,borderRadius:'50%',background:'rgba(255,97,1,0.12)',border:'2px solid var(--orange)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 24px',fontSize:22,color:'var(--orange)' }}>✓</div>
                  <h3 className="font-serif" style={{ fontSize:34,fontWeight:700,color:'#fff',marginBottom:14 }}>MESSAGE RECEIVED.</h3>
                  <p style={{ fontSize:15,color:'rgba(255,255,255,0.48)',lineHeight:1.75 }}>We'll be in touch within 24 hours.<br/>Expect a thoughtful response — not a template.</p>
                </div>
              ):(
                <form onSubmit={submit}>
                  <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginBottom:0 }}>
                    <Field label="FULL NAME"     placeholder="John Smith"           req half/>
                    <Field label="BUSINESS EMAIL" type="email" placeholder="john@company.com" req half/>
                    <Field label="PHONE NUMBER"   type="tel"   placeholder="+91 98765 43210" half/>
                    <Field label="COMPANY NAME"   placeholder="Your Company"         req half/>
                    <Field label="WEBSITE"        type="url"   placeholder="https://yourwebsite.com"/>
                    <SelectField label="WHAT DO YOU NEED?" req opts={['Email Marketing','Email Automation','Email Deliverability','SMTP Infrastructure','Bulk Email Services','Cold Email Marketing','Lead Generation','Digital Marketing','Full Service']}/>
                    <SelectField label="MONTHLY EMAIL VOLUME" opts={['Under 10,000','10,000–100,000','100,000–500,000','500,000–1M','1M+','Not sure yet']}/>
                    <TextareaField label="YOUR MESSAGE" req/>

                    {/* Consent */}
                    <div style={{ gridColumn:'span 2',display:'flex',gap:14,alignItems:'flex-start' }}>
                      <div onClick={()=>setConsent(!consent)} style={{ width:18,height:18,borderRadius:2,marginTop:2,flexShrink:0,border:`2px solid ${consent?'var(--orange)':'rgba(255,255,255,0.22)'}`,background:consent?'var(--orange)':'transparent',display:'flex',alignItems:'center',justifyContent:'center',transition:'all 200ms',cursor:'pointer' }}>
                        {consent&&<span style={{ color:'#fff',fontSize:10,lineHeight:1 }}>✓</span>}
                      </div>
                      <span style={{ fontSize:12,color:'rgba(255,255,255,0.38)',lineHeight:1.65 }}>I agree to be contacted by OSPREON MEDIA regarding my enquiry and relevant services.</span>
                    </div>

                    <div style={{ gridColumn:'span 2' }}>
                      <button type="submit" className="cta-primary" style={{ width:'100%',justifyContent:'center',padding:'17px',opacity:fs==='loading'?0.6:1,pointerEvents:fs==='loading'?'none':'auto' }}>
                        {fs==='loading'?'SENDING...':<>SEND ENQUIRY <span className="arr">➜</span></>}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
