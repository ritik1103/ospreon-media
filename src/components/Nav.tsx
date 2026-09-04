import { useState, useEffect } from 'react'
import type { Page } from '../types'

interface NavProps { navigate:(p:Page)=>void; currentPage:Page }

const menus = {
  services: {
    title:'CAPABILITIES',
    featured:{ label:'Email Deliverability', desc:'Inbox placement & reputation management — the technical edge most brands miss.', page:'services' as Page },
    cols:[
      { heading:'Core Services', items:['Email Marketing','Email Automation','Email Deliverability','Bulk Email Services','Cold Email Marketing'] },
      { heading:'Infrastructure', items:['SMTP Infrastructure','IP Reputation Management','Domain Configuration','Email Authentication'] },
      { heading:'Growth', items:['Lead Generation','Digital Marketing','Social Media Advertising','Performance Analytics'] },
    ],
  },
  industries: {
    title:'INDUSTRIES',
    items:['E-Commerce','Healthcare','Real Estate','Finance','Restaurants','Hotels','Manufacturing','Education','IT & SaaS','Travel','NGOs & Nonprofits','Small Business'],
  },
  locations: {
    title:'LOCATIONS',
    items:['Delhi','Mumbai','Bangalore','Hyderabad','Pune','Chennai','Kolkata','Gurgaon','Noida','Ahmedabad'],
  },
}

export default function Nav({ navigate, currentPage }: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState<string|null>(null)
  const [mob, setMob] = useState(false)
  const [mobClosing, setMobClosing] = useState(false)

  const openMobileMenu = () => {
    setMobClosing(false)
    setMob(true)
  }

  const closeMobileMenu = () => {
    setMobClosing(true)

    setTimeout(() => {
      setMob(false)
      setMobClosing(false)
    }, 450)
  }

  useEffect(()=>{
    const fn = ()=>setScrolled(window.scrollY>50)
    window.addEventListener('scroll', fn, { passive:true })
    return ()=>window.removeEventListener('scroll',fn)
  },[])

  const go = (p:Page)=>{ navigate(p); setMenu(null); setMob(false) }

  const navItemStyle = (active:boolean):React.CSSProperties => ({
    background:'none', border:'none', cursor:'pointer',
    padding:'8px 13px',
    fontSize:10, fontWeight:700, letterSpacing:'0.16em',
    fontFamily:'var(--sans)',
    color: active ? 'var(--orange)' : 'rgba(255,255,255,0.72)',
    transition:'color 150ms',
    display:'flex', alignItems:'center', gap:5,
    position:'relative',
  })

  return (
    <>
    <nav
      className="site-nav"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        transition: 'all 350ms cubic-bezier(.16,1,.3,1)',
        background: scrolled
          ? 'rgba(40,40,40,0.92)'
          : 'transparent',
        backdropFilter: scrolled
          ? 'blur(24px)'
          : 'none',
        WebkitBackdropFilter: scrolled
          ? 'blur(24px)'
          : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(255,255,255,0.08)'
          : '1px solid transparent',
      }}
      onMouseLeave={() => setMenu(null)}
    >

      <div
        className="cx nav-inner"
        style={{
          display: 'flex',
          alignItems: 'center',
          height: 68
        }}
      >
        {/* Logo */}
        <button
          className="nav-logo"
          onClick={() => go('home')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            flexShrink: 0,
          }}
        >
          <img
            src="/images/ospreon-logo.png"
            alt="OSPREON MEDIA"
            className="nav-logo-mark"
            style={{
              height: 28,
              width: 'auto',
              objectFit: 'contain',
              filter:
                'drop-shadow(0 2px 8px rgba(0,0,0,0.4))',
            }}
          />

          <img
            src="/images/ospreon-name.png"
            alt="OSPREON MEDIA"
            className="nav-logo-name"
            style={{
              height: 22,
              width: 'auto',
              objectFit: 'contain',
              filter:
                'drop-shadow(0 2px 8px rgba(0,0,0,0.4))',
            }}
          />
        </button>

        {/* Desktop links */}
        <div className="desktop-only nav-desktop-links" style={{ display:'flex',alignItems:'center',gap:0,marginLeft:'auto' }}>
          {(['services','industries'] as const).map(k=>(
            <button key={k} style={{...navItemStyle(false),color:menu===k?'var(--orange)':'rgba(255,255,255,0.72)'}}
              onMouseEnter={()=>setMenu(k)}
              onClick={()=>{ if(k==='industries') go('industries'); else go('services') }}>
              {k.toUpperCase()} <span style={{ fontSize:10,opacity:0.5,transform:menu===k?'rotate(180deg)':'none',transition:'transform 200ms',display:'inline-block' }}>⮟</span>
            </button>
          ))}
          <button style={navItemStyle(currentPage==='about')} onClick={()=>go('about')}
            onMouseEnter={e=>(e.currentTarget.style.color='var(--orange)')}
            onMouseLeave={e=>(e.currentTarget.style.color=currentPage==='about'?'var(--orange)':'rgba(255,255,255,0.72)')}>
            ABOUT
          </button>
          <div className="nav-cta-wrap" style={{ marginLeft:18 }}>
            <button className="cta-primary" style={{ padding:'10px 22px',fontSize:10 }} onClick={()=>go('contact')}>
              LET'S TALK <span className="arr">➜</span>
            </button>
          </div>
        </div>

        {/* Hamburger */}
        <button
          className="mobile-only nav-mobile-toggle"
          onClick={openMobileMenu}
          aria-label="Open navigation menu"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 8,
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
            alignItems: 'flex-start',
            justifyContent: 'center',
          }}
        >
          {[0, 1, 2].map(i => (
            <span
              key={i}
              style={{
                display: 'block',
                width: 22,
                height: 1.5,
                background: 'rgba(255,255,255,0.8)',
                borderRadius: 1,
              }}
            />
          ))}
        </button>

        <button
          className="mobile-only nav-mobile-cta"
          onClick={() => go('contact')}
          style={{
            background: 'var(--orange)',
            border: 'none',
            cursor: 'pointer',
            color: '#fff',
            fontFamily: 'var(--sans)',
            fontSize: 8,
            fontWeight: 800,
            letterSpacing: '0.12em',
            whiteSpace: 'nowrap',
            padding: '9px 11px',
            minHeight: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 5,
          }}
        >
          
          <span className="arr">➜</span>
        </button>
      </div>

      {/* ── Mega dropdown ── */}
      {menu && (
        <div style={{ position:'absolute',top:'100%',left:0,right:0,background:'rgba(28,28,28,0.98)',backdropFilter:'blur(28px)',WebkitBackdropFilter:'blur(28px)',borderBottom:'1px solid rgba(255,255,255,0.07)',boxShadow:'0 32px 80px rgba(0,0,0,0.50)' }}>
          <div className="cx" style={{ padding:'40px 60px 44px' }}>
            {menu==='services' && (
              <div style={{ display:'grid',gridTemplateColumns:'280px 1fr',gap:48 }}>
                {/* Featured */}
                <div style={{ background:'rgba(255,97,1,0.07)',border:'1px solid rgba(255,97,1,0.18)',borderRadius:6,padding:'28px 24px',cursor:'pointer' }}
                  onClick={()=>go('services')}
                  onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background='rgba(255,97,1,0.12)'}
                  onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background='rgba(255,97,1,0.07)'}>
                  <div style={{ fontSize:8,letterSpacing:'0.22em',color:'var(--orange)',fontWeight:700,marginBottom:12 }}>FEATURED</div>
                  <div style={{ fontFamily:'var(--serif)',fontSize:18,fontWeight:700,color:'#fff',marginBottom:10,lineHeight:1.3 }}>{menus.services.featured.label}</div>
                  <p style={{ fontSize:13,color:'rgba(255,255,255,0.48)',lineHeight:1.65 }}>{menus.services.featured.desc}</p>
                  <div style={{ marginTop:20,display:'flex',alignItems:'center',gap:8,color:'var(--orange)',fontSize:11,fontWeight:700,letterSpacing:'0.10em' }}>LEARN MORE ➜</div>
                </div>
                {/* Columns */}
                <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:32 }}>
                  {menus.services.cols.map(col=>(
                    <div key={col.heading}>
                      <div style={{ fontSize:22,letterSpacing:'0.20em',color:'rgba(255,255,255,0.30)',fontWeight:700,marginBottom:16 }}>{col.heading}</div>
                      {col.items.map(item=>(
                        <button key={item} onClick={()=>go('services')} style={{ display:'flex',alignItems:'center',gap:8,width:'100%',background:'none',border:'none',cursor:'pointer',padding:'9px 0',borderBottom:'1px solid rgba(255,255,255,0.05)',fontSize:13,color:'rgba(255,255,255,0.65)',fontFamily:'var(--sans)',textAlign:'left',transition:'color 150ms' }}
                          onMouseEnter={e=>(e.currentTarget.style.color='#fff')}
                          onMouseLeave={e=>(e.currentTarget.style.color='rgba(255,255,255,0.65)')}>
                          <span style={{ color:'rgba(255,97,1,0.45)',fontSize:9 }}>➜</span>{item}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(menu==='industries'||menu==='locations') && (
              <div>
                <div style={{ fontSize:9,letterSpacing:'0.22em',color:'var(--orange)',fontWeight:700,marginBottom:20 }}>
                  {menu==='industries' ? menus.industries.title : menus.locations.title}
                </div>
                <div style={{ display:'grid',gridTemplateColumns:`repeat(${menu==='industries'?6:5},1fr)`,gap:'8px 48px' }}>
                  {(menu==='industries'?menus.industries.items:menus.locations.items).map(item=>(
                    <button key={item} onClick={()=>go(menu as Page)} style={{ background:'none',border:'none',borderBottom:'1px solid rgba(255,255,255,0.06)',cursor:'pointer',padding:'10px 0',fontSize:13,color:'rgba(255,255,255,0.62)',fontFamily:'var(--sans)',textAlign:'left',display:'flex',gap:8,alignItems:'center',transition:'color 150ms' }}
                      onMouseEnter={e=>(e.currentTarget.style.color='#fff')}
                      onMouseLeave={e=>(e.currentTarget.style.color='rgba(255,255,255,0.62)')}>
                      <span style={{ color:'rgba(255,97,1,0.50)',fontSize:9 }}>{menu==='locations'?'◉':'➜'}</span>{item}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>

    {/* Mobile fullscreen nav */}
    <div className={`mobile-nav-overlay ${mob ? 'mobile-nav-overlay-open' : ''}`}>
      <div className={`mobile-nav-overlay ${ mobClosing ? 'mobile-nav-overlay-closing' : 'mobile-nav-overlay-open' }`}>
        <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',padding:'24px',borderBottom:'1px solid rgba(255,255,255,0.07)' }}>
          <img src="/images/ospreon-logo.png" alt="OSPREON MEDIA" style={{ height:36 }}/>
          <button onClick={closeMobileMenu} style={{ background:'none',border:'none',cursor:'pointer',color:'rgba(255,255,255,0.6)',fontSize:28,padding:4 }}>×</button>
        </div>
        <div style={{ padding:'32px 28px',flex:1,display:'flex',flexDirection:'column' }}>
          {([['ABOUT','about'],['SERVICES','services'],['INDUSTRIES','industries']] as const).map(([label,page])=>(
            <button key={label} className="mob-nav-link" onClick={() => {
              closeMobileMenu()
              setTimeout(() => navigate(page as Page), 450)
            }}>
              {label}
              <span style={{ color:'rgba(255,97,1,0.40)',fontSize:18 }}>➜</span>
            </button>
          ))}
        </div>
        <div style={{ padding:'28px' }}>
          <button className="cta-primary" style={{ width:'100%',justifyContent:'center',padding:'18px',fontSize:13 }} onClick={()=>go('contact')}>
            LET'S TALK <span className="arr">➜</span>
          </button>
        </div>
      </div>
    </div>
    </>
  )
}
