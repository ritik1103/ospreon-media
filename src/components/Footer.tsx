import type { Page } from '../types'

interface FooterProps {
  navigate: (p: Page) => void
}

const cols = [
  {
    title: 'COMPANY',
    links: [
      ['About Us', 'about'],
      ['Careers', 'careers'],
      ['Case Studies', 'home'],
    ],
  },
  {
    title: 'SERVICES',
    links: [
      ['Email Marketing', 'services'],
      ['Email Automation', 'services'],
      ['Email Deliverability', 'services'],
      ['Bulk Email Service', 'services'],
      ['Cold Email Marketing', 'services'],
    ],
  },
  {
    title: 'INDUSTRIES',
    links: [
      ['E-Commerce', 'industries'],
      ['Healthcare', 'industries'],
      ['Real Estate', 'industries'],
      ['Finance', 'industries'],
      ['IT & SaaS', 'industries'],
    ],
  },
  {
    title: 'CONTACT',
    links: [
      ['https://www.linkedin.com/ospreon-media/', 'LinkedIn'],
      ['Pune, Maharashtra', 'locations'],
      ['hello@ospreonmedia.com', 'locations'],
    ],
  },
] as const

export default function Footer({ navigate }: FooterProps) {
  return (
    <footer className="site-footer">

      {/* =====================================================
          TOP BRAND STRIP
      ===================================================== */}

      <div className="site-footer-top">
        <div className="cx site-footer-top-inner">

          {/* Logo */}
          <div className="site-footer-brand">

            <img
              src="/images/ospreon-logo.png"
              alt="OSPREON"
              className="site-footer-logo-mark"
            />

            <img
              src="/images/ospreon-name.png"
              alt="OSPREON MEDIA"
              className="site-footer-logo-name"
            />

          </div>

          {/* Tagline */}
          <div className="font-serif tagline-divider site-footer-tagline">
            <span>AIM HIGHER. BUILD BIGGER.</span>
          </div>

        </div>
      </div>


      {/* =====================================================
          NAVIGATION
      ===================================================== */}

      <div className="cx site-footer-content">

        <div className="site-footer-columns">

          {cols.map(col => (
            <div
              key={col.title}
              className="site-footer-column"
            >

              <div className="site-footer-column-title">
                {col.title}
              </div>

              <ul className="site-footer-links">

                {col.links.map(([link, page]) => (

                  <li key={link}>

                    <button
                      onClick={() => navigate(page as Page)}
                      className="site-footer-link"
                    >
                      {link}
                    </button>

                  </li>

                ))}

              </ul>

            </div>
          ))}

        </div>


        {/* Divider */}

        <div
          className="divider site-footer-divider"
        />


        {/* =====================================================
            BOTTOM
        ===================================================== */}

        <div className="site-footer-bottom">

          <div className="site-footer-copy">
            © 2026 OSPREON MEDIA. All rights reserved.
          </div>

          <div className="site-footer-legal">

            <button
              type="button"
              className="site-footer-legal-link"
              onClick={() => navigate('privacy')}
            >
              Privacy Policy
            </button>

            <button
              type="button"
              className="site-footer-legal-link"
              onClick={() => navigate('terms')}
            >
              Terms & Conditions
            </button>

          </div>

        </div>

      </div>

    </footer>
  )
}