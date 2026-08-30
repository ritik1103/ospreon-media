import { useEffect } from 'react'

type Page =
  | 'home'
  | 'about'
  | 'services'
  | 'contact'
  | 'careers'
  | 'industries'
  | 'locations'
  | 'privacy'

interface PrivacyPolicyProps {
  navigate: (p: Page) => void
}

const sections = [
  {
    id: '01',
    title: 'Information We Collect',
    paragraphs: [
      'When you interact with OSPREON MEDIA, we may collect information that you voluntarily provide to us, information generated through your use of our services, and limited technical information necessary to operate and improve our website.',
      'This may include your name, business name, email address, phone number, company information, communication preferences, and other information you choose to provide through forms or direct communication.',
      'We may also automatically receive technical information such as browser type, device information, IP address, pages visited, referring pages, and general website usage information.',
    ],
  },
  {
    id: '02',
    title: 'How We Use Information',
    paragraphs: [
      'OSPREON MEDIA uses collected information to operate, maintain and improve our website and services.',
      'We may use information to respond to enquiries, provide requested services, communicate with clients and prospects, understand how our website is being used, improve our offerings, and maintain security.',
      'Where appropriate, we may also use information to send relevant business communications or updates. You can request that we stop sending marketing communications at any time.',
    ],
  },
  {
    id: '03',
    title: 'Email Communications',
    paragraphs: [
      'Because OSPREON MEDIA provides email marketing and related performance services, email communication is an important part of our business.',
      'If you communicate with us or subscribe to communications from us, we may process your email address and communication preferences in order to deliver those communications.',
      'Marketing emails may contain links, tracking technologies or other measurement mechanisms that help us understand engagement and improve communication performance.',
    ],
  },
  {
    id: '04',
    title: 'Cookies & Tracking Technologies',
    paragraphs: [
      'Our website may use cookies and similar technologies to remember preferences, understand website usage, improve functionality and measure performance.',
      'Some cookies may be provided by third-party services that help us understand website traffic, analyse performance or provide functionality.',
      'You can manage or disable cookies through your browser settings. Disabling certain cookies may affect some website functionality.',
    ],
  },
  {
    id: '05',
    title: 'Third-Party Services',
    paragraphs: [
      'We may use trusted third-party technology providers to support website hosting, analytics, communication, email delivery, infrastructure, security, payment processing or other business operations.',
      'These providers may process information on our behalf and are expected to use such information only for the purposes for which it has been provided or as otherwise permitted by applicable law.',
    ],
  },
  {
    id: '06',
    title: 'Data Security',
    paragraphs: [
      'OSPREON MEDIA takes reasonable technical and organisational measures to protect information against unauthorised access, alteration, disclosure or destruction.',
      'However, no website, electronic transmission or storage system can be guaranteed to be completely secure. We therefore cannot guarantee absolute security of information transmitted to or through our website.',
    ],
  },
  {
    id: '07',
    title: 'Data Retention',
    paragraphs: [
      'We retain information for as long as reasonably necessary to provide our services, maintain business records, fulfil legitimate business purposes, resolve disputes, enforce agreements or comply with applicable legal obligations.',
      'Retention periods may vary depending on the type and purpose of the information.',
    ],
  },
  {
    id: '08',
    title: 'Your Rights & Choices',
    paragraphs: [
      'Depending on applicable law and your location, you may have rights regarding the personal information we hold about you.',
      'These may include requesting access to information, requesting correction of inaccurate information, requesting deletion where applicable, withdrawing consent where processing is based on consent, or opting out of certain communications.',
      'To make a privacy-related request, please contact us using the details provided below.',
    ],
  },
  {
    id: '09',
    title: 'Children’s Privacy',
    paragraphs: [
      'Our website and services are intended for businesses and general audiences. We do not knowingly collect personal information from children where such collection is prohibited by applicable law.',
    ],
  },
  {
    id: '10',
    title: 'Changes to This Policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time to reflect changes to our services, technology, business practices or legal requirements.',
      'When we make changes, the updated version will be published on this page together with the revised effective date.',
    ],
  },
  {
    id: '11',
    title: 'Contact Us',
    paragraphs: [
      'If you have questions about this Privacy Policy, how your information is handled, or wish to submit a privacy-related request, please contact OSPREON MEDIA.',
    ],
  },
]

export default function PrivacyPolicy({
  navigate,
}: PrivacyPolicyProps) {

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    const elements = document.querySelectorAll(
      '.privacy-page .rv, .privacy-page .rv-left, .privacy-page .rv-scale'
    )

    elements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="privacy-page">

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="privacy-hero">

        <div className="privacy-hero-glow" />

        <div className="privacy-grid" />

        <div className="cx privacy-hero-inner">

          <div className="privacy-hero-copy">

            <span className="eyebrow rv">
              LEGAL / PRIVACY
            </span>

            <h1 className="font-serif rv d1">
              YOUR DATA.
              <br />

              <span>
                OUR RESPONSIBILITY.
              </span>
            </h1>

            <p className="rv d2">
              OSPREON MEDIA respects your privacy and is committed
              to handling information responsibly, transparently
              and securely.
            </p>

            <div className="privacy-meta rv d3">

              <span>
                PRIVACY POLICY
              </span>

              <i />

              <span>
                LAST UPDATED: AUGUST 2026
              </span>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTENT
          ===================================================== */}

      <section className="privacy-content">

        <div className="cx privacy-layout">

          {/* SIDEBAR */}

          <aside className="privacy-sidebar rv-left">

            <div className="privacy-sidebar-title">
              ON THIS PAGE
            </div>

            <nav>
              {sections.map(section => (
                <a
                  key={section.id}
                  href={`#privacy-${section.id}`}
                >
                  <span>
                    {section.id}
                  </span>

                  <strong>
                    {section.title}
                  </strong>
                </a>
              ))}
            </nav>

            <div className="privacy-sidebar-note">

              <span>
                OSPREON MEDIA
              </span>

              <p>
                Privacy, transparency and responsible
                data handling are fundamental to how
                we operate.
              </p>

            </div>

          </aside>


          {/* DOCUMENT */}

          <main className="privacy-document">

            <div className="privacy-intro rv">

              <span className="eyebrow">
                PRIVACY POLICY
              </span>

              <h2 className="font-serif">
                A clear view of how
                <br />

                <em>
                  we handle information.
                </em>
              </h2>

              <p>
                This Privacy Policy explains how OSPREON MEDIA
                collects, uses, stores and protects information
                when you visit our website or interact with our
                services.
              </p>

            </div>


            {/* POLICY SECTIONS */}

            {sections.map((section, index) => (

              <article
                key={section.id}
                id={`privacy-${section.id}`}
                className="privacy-section rv"
                style={{
                  transitionDelay: `${index * 0.04}s`,
                }}
              >

                <div className="privacy-number">
                  {section.id}
                </div>

                <div className="privacy-section-content">

                  <h3 className="font-serif">
                    {section.title}
                  </h3>

                  <div className="privacy-orange-line" />

                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i}>
                      {paragraph}
                    </p>
                  ))}


                  {/* CONTACT INFORMATION */}

                  {section.id === '11' && (

                    <div className="privacy-contact">

                      <div>
                        <span>EMAIL</span>

                        <a href="mailto:hello@ospreonmedia.com">
                          hello@ospreonmedia.com
                        </a>
                      </div>

                      <div>
                        <span>PHONE</span>

                        <a href="tel:+919876543210">
                          +91 98765 43210
                        </a>
                      </div>

                      <div>
                        <span>LOCATION</span>

                        <strong>
                          Pune, Maharashtra, India
                        </strong>
                      </div>

                    </div>

                  )}

                </div>

              </article>

            ))}


            {/* FINAL CTA */}

            <div className="privacy-final rv">

              <div>

                <span>
                  QUESTIONS ABOUT PRIVACY?
                </span>

                <h3 className="font-serif">
                  Let's talk
                  <em> openly.</em>
                </h3>

              </div>

              <button
                className="cta-primary"
                onClick={() => navigate('contact')}
              >
                CONTACT US
                <span className="arr">
                  ➜
                </span>
              </button>

            </div>

          </main>

        </div>

      </section>


      {/* =====================================================
          BOTTOM
          ===================================================== */}

      <section className="privacy-bottom">

        <div className="cx">

          <div className="privacy-bottom-inner">

            <span>
              OSPREON MEDIA
            </span>

            <div>

              <button
                onClick={() => navigate('home')}
              >
                BACK TO HOME
              </button>

              <i />

              <span>
                PRIVACY POLICY
              </span>

            </div>

          </div>

        </div>

      </section>

    </div>
  )
}