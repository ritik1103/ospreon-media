import { useState, useEffect } from 'react'

import Nav from './components/Nav'
import { Preloader } from './components/preloader'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Careers from './pages/Careers'
import Industries from './pages/Industries'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsCondition from './pages/TermsCondition'
import type { Page } from './types'


/* =========================================================
   PLACEHOLDER PAGE
   ========================================================= */

function PlaceholderPage({
  title,
  sub,
  cta,
  navigate,
}: {
  title: string
  sub: string
  cta: string
  navigate: (p: Page) => void
}) {
  return (
    <div
      className="app-root"
      style={{
        minHeight: '100vh',
        width: '100%',
        maxWidth: 'none',
        margin: 0,
        padding: 0,
        background: '#323232',
        overflowX: 'hidden',
      }}
    >

      <section
        style={{
          paddingTop: 160,
          paddingBottom: 96,
          background:
            'linear-gradient(180deg,#1e1e1e 0%,#323232 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div
          className="glow-blob"
          style={{
            width: 600,
            height: 500,
            background:
              'radial-gradient(ellipse,rgba(255,97,1,0.08) 0%,transparent 65%)',
            top: 0,
            right: 0,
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
          }}
        >

          <h1
            className="font-serif"
            style={{
              fontSize: 'clamp(52px,8vw,108px)',
              fontWeight: 700,
              color: '#fff',
              lineHeight: 0.94,
              letterSpacing: '-0.02em',
              marginBottom: 28,
            }}
            dangerouslySetInnerHTML={{
              __html: title,
            }}
          />

          <p
            style={{
              fontSize: 18,
              color: 'rgba(255,255,255,0.48)',
              lineHeight: 1.8,
              maxWidth: 520,
              marginBottom: 48,
            }}
          >
            {sub}
          </p>

          <button
            className="cta-primary"
            onClick={() => navigate('contact')}
          >
            {cta}

            <span className="arr">
              ➜
            </span>
          </button>

        </div>

      </section>

    </div>
  )
}


/* =========================================================
   APP
   ========================================================= */

export default function App() {

  /* =======================================================
     PRELOADER
     ======================================================= */

  const [loading, setLoading] = useState(true)


  /* =======================================================
     PAGE CONFIG
     ======================================================= */

  const pageConfig: Record<
    Page,
    {
      path: string
      title: string
      description: string
    }
  > = {

    home: {
      path: '/',
      title:
        'OSPREON MEDIA | Email Marketing, Automation & Deliverability Experts',
      description:
        'OSPREON MEDIA builds email marketing, automation, deliverability and performance infrastructure for modern businesses.',
    },

    about: {
      path: '/about',
      title:
        'About OSPREON MEDIA | Email Marketing Experts',
      description:
        'Learn about OSPREON MEDIA, our approach, infrastructure and expertise in email marketing and deliverability.',
    },

    services: {
      path: '/services',
      title:
        'Email Marketing Services | OSPREON MEDIA',
      description:
        'Explore OSPREON MEDIA email marketing, automation, deliverability, SMTP infrastructure and performance services.',
    },

    contact: {
      path: '/contact',
      title:
        'Contact OSPREON MEDIA | Start a Conversation',
      description:
        'Get in touch with OSPREON MEDIA to discuss email marketing, automation, deliverability and growth.',
    },

    careers: {
      path: '/careers',
      title:
        'Careers at OSPREON MEDIA | Join Our Team',
      description:
        'Explore career opportunities at OSPREON MEDIA.',
    },

    industries: {
      path: '/industries',
      title:
        'Industries We Serve | OSPREON MEDIA',
      description:
        'OSPREON MEDIA serves businesses across multiple industries with tailored email marketing and performance infrastructure.',
    },

    locations: {
      path: '/locations',
      title:
        'Locations | OSPREON MEDIA',
      description:
        'Explore OSPREON MEDIA locations and local expertise across India.',
    },

    privacy: {
      path: '/privacy',
      title:
        'Privacy Policy | OSPREON MEDIA',
      description:
        'Read the OSPREON MEDIA Privacy Policy covering information collection, usage, security, cookies and privacy rights.',
    },

    terms: {
      path: '/terms-and-conditions',
      title: 'Terms & Conditions | OSPREON MEDIA',
      description:
        'Read the Terms & Conditions governing the use of OSPREON MEDIA services and website.',
    },

  }


  /* =======================================================
     GET PAGE FROM URL
     ======================================================= */

  const getPageFromPath = (): Page => {

    const path = window.location.pathname

    switch (path) {

      case '/about':
        return 'about'

      case '/services':
        return 'services'

      case '/contact':
        return 'contact'

      case '/careers':
        return 'careers'

      case '/industries':
        return 'industries'

      case '/locations':
        return 'locations'

      case '/privacy':
        return 'privacy'

      case '/terms-and-conditions':
        return 'terms'

      case '/':
      case '':
      default:
        return 'home'
    }
  }


  /* =======================================================
     PAGE STATE
     ======================================================= */

  const [page, setPage] = useState<Page>(
    getPageFromPath
  )


  /* =======================================================
     NAVIGATION
     ======================================================= */

  const navigate = (p: Page) => {

    const config = pageConfig[p]

    if (!config) {
      return
    }


    /* Update browser URL */

    window.history.pushState(
      {
        page: p,
      },
      '',
      config.path
    )


    /* Update React page */

    setPage(p)


    /* Scroll to top */

    window.scrollTo({
      top: 0,
      behavior: 'instant' as ScrollBehavior,
    })
  }


  /* =======================================================
     BROWSER BACK / FORWARD
     ======================================================= */

  useEffect(() => {

    const handlePopState = () => {

      setPage(
        getPageFromPath()
      )

      window.scrollTo({
        top: 0,
        behavior: 'instant' as ScrollBehavior,
      })
    }


    window.addEventListener(
      'popstate',
      handlePopState
    )


    return () => {

      window.removeEventListener(
        'popstate',
        handlePopState
      )

    }

  }, [])


  /* =======================================================
     PAGE TITLE + META
     ======================================================= */

  useEffect(() => {

    const config =
      pageConfig[page]

    if (!config) {
      return
    }


    /* Page title */

    document.title =
      config.title


    /* Meta description */

    let description =
      document.querySelector(
        'meta[name="description"]'
      ) as HTMLMetaElement | null


    if (!description) {

      description =
        document.createElement('meta')

      description.name =
        'description'

      document.head.appendChild(
        description
      )
    }


    description.content =
      config.description


    /* Canonical */

    let canonical =
      document.querySelector(
        'link[rel="canonical"]'
      ) as HTMLLinkElement | null


    if (!canonical) {

      canonical =
        document.createElement('link')

      canonical.rel =
        'canonical'

      document.head.appendChild(
        canonical
      )
    }


    canonical.href =
      `${window.location.origin}${config.path}`

  }, [page])


  /* =======================================================
     PAGE REVEAL ANIMATIONS
     ======================================================= */

  useEffect(() => {

    if (loading) {
      return
    }


    const timer =
      setTimeout(() => {

        const obs =
          new IntersectionObserver(
            entries => {

              entries.forEach(
                entry => {

                  if (
                    entry.isIntersecting
                  ) {

                    entry.target.classList.add(
                      'in'
                    )

                    obs.unobserve(
                      entry.target
                    )
                  }

                }
              )

            },
            {
              threshold: 0.1,

              rootMargin:
                '0px 0px -40px 0px',
            }
          )


        document
          .querySelectorAll(
            '.rv,.rv-left,.rv-scale'
          )
          .forEach(
            el => obs.observe(el)
          )

      }, 80)


    return () => {
      clearTimeout(timer)
    }

  }, [page, loading])


  /* =======================================================
     PAGE RENDER
     ======================================================= */

  const renderPage = () => {

    switch (page) {

      case 'about':
        return (
          <About
            navigate={navigate}
          />
        )


      case 'services':
        return (
          <Services
            navigate={navigate}
          />
        )


      case 'contact':
        return (
          <Contact />
        )


      case 'careers':
        return (
          <Careers />
        )


      case 'industries':
        return (
          <Industries
            navigate={navigate}
          />
        )


      case 'privacy':
        return (
          <PrivacyPolicy
            navigate={navigate}
          />
        )

      case 'terms':
        return (
          <TermsCondition
            navigate={navigate}
          />
        )

      case 'locations':
        return (
          <PlaceholderPage
            title={`
              LOCAL EXPERTISE.
              <br/>
              <span style="color:var(--orange)">
                NATIONAL REACH.
              </span>
            `}
            sub="Our teams operate across 10 major Indian cities with dedicated local support and national-scale infrastructure."
            cta="FIND YOUR LOCATION"
            navigate={navigate}
          />
        )


      case 'home':
      default:
        return (
          <Home
            navigate={navigate}
          />
        )
    }
  }


  /* =======================================================
     PRELOADER
     ======================================================= */

  if (loading) {

    return (
      <Preloader
        onComplete={() => {
          setLoading(false)
        }}
      />
    )
  }


  /* =======================================================
     APPLICATION
     ======================================================= */

  return (

    <div
      style={{
        minHeight: '100vh',
        background: '#323232',
      }}
    >

      <Nav
        navigate={navigate}
        currentPage={page}
      />


      <main>
        {renderPage()}
      </main>


      <Footer
        navigate={navigate}
      />

    </div>

  )
}