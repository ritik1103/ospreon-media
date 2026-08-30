import { useEffect } from 'react'
import type { Page } from '../types'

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
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    document
      .querySelectorAll('.rv,.rv-left,.rv-scale')
      .forEach(el => obs.observe(el))

    return () => obs.disconnect()
  }, [])
}


interface TermsConditionProps {
  navigate: (p: Page) => void
}


const sections = [
  {
    num: '01',
    title: 'Acceptance of Terms',
    content: (
      <>
        <p>
          By accessing or using the OSPREON MEDIA website, services,
          platforms or related resources, you agree to be bound by
          these Terms & Conditions.
        </p>

        <p>
          If you do not agree with any part of these terms, you should
          discontinue use of our website and services.
        </p>

        <p>
          These Terms & Conditions apply to all visitors, prospective
          clients, clients, partners and other users accessing our
          services.
        </p>
      </>
    ),
  },

  {
    num: '02',
    title: 'Our Services',
    content: (
      <>
        <p>
          OSPREON MEDIA provides email marketing, email automation,
          deliverability, SMTP infrastructure, audience and data
          services, performance marketing and related digital growth
          services.
        </p>

        <p>
          The exact scope of services provided to a client may vary
          according to the applicable proposal, statement of work,
          agreement or commercial arrangement.
        </p>

        <p>
          We reserve the right to modify, improve, discontinue or
          introduce services from time to time.
        </p>
      </>
    ),
  },

  {
    num: '03',
    title: 'Client Responsibilities',
    content: (
      <>
        <p>
          Clients are responsible for providing accurate, complete and
          timely information required for the performance of agreed
          services.
        </p>

        <p>
          Clients must ensure that any data, email lists, customer
          information, creative assets and other materials supplied to
          OSPREON MEDIA may lawfully be used for the intended purpose.
        </p>

        <p>
          Clients remain responsible for obtaining appropriate
          permissions, consents and rights relating to their audiences
          and communications.
        </p>
      </>
    ),
  },

  {
    num: '04',
    title: 'Acceptable Use',
    content: (
      <>
        <p>
          You agree not to use our website, infrastructure or services
          for unlawful, fraudulent, abusive, deceptive or malicious
          activities.
        </p>

        <p>
          This includes sending communications that violate applicable
          laws, regulations, industry standards or third-party platform
          policies.
        </p>

        <p>
          OSPREON MEDIA may suspend or terminate access where we
          reasonably believe that our services are being misused.
        </p>
      </>
    ),
  },

  {
    num: '05',
    title: 'Email & Deliverability',
    content: (
      <>
        <p>
          Email deliverability depends on numerous factors, including
          sender reputation, recipient engagement, authentication,
          content, infrastructure and policies implemented by receiving
          mailbox providers.
        </p>

        <p>
          While we use reasonable technical and strategic measures to
          improve deliverability, OSPREON MEDIA does not guarantee that
          every email will reach the recipient's inbox.
        </p>

        <p>
          Clients acknowledge that mailbox providers and external
          platforms operate independently of OSPREON MEDIA.
        </p>
      </>
    ),
  },

  {
    num: '06',
    title: 'Intellectual Property',
    content: (
      <>
        <p>
          Unless otherwise agreed in writing, all website content,
          branding, graphics, designs, copy, layouts, software,
          documentation and other materials belonging to OSPREON MEDIA
          remain our intellectual property.
        </p>

        <p>
          You may not reproduce, redistribute, modify, publish, sell or
          commercially exploit our proprietary materials without
          appropriate authorization.
        </p>

        <p>
          Client-owned materials remain the property of the respective
          client.
        </p>
      </>
    ),
  },

  {
    num: '07',
    title: 'Confidentiality',
    content: (
      <>
        <p>
          Both parties may receive confidential or commercially
          sensitive information while working together.
        </p>

        <p>
          Each party agrees to take reasonable steps to protect
          confidential information and use it only for legitimate
          business purposes.
        </p>

        <p>
          Confidentiality obligations may continue after the
          termination of a service relationship where applicable.
        </p>
      </>
    ),
  },

  {
    num: '08',
    title: 'Third-Party Services',
    content: (
      <>
        <p>
          Our services may rely on third-party platforms,
          infrastructure providers, analytics systems, email service
          providers, payment processors or other external technologies.
        </p>

        <p>
          These third parties may maintain their own terms, policies and
          privacy practices.
        </p>

        <p>
          OSPREON MEDIA is not responsible for independent failures,
          changes or interruptions caused by third-party services.
        </p>
      </>
    ),
  },

  {
    num: '09',
    title: 'Payments & Commercial Terms',
    content: (
      <>
        <p>
          Fees, payment schedules, billing arrangements, refunds and
          other commercial terms will be governed by the applicable
          proposal, invoice, agreement or statement of work.
        </p>

        <p>
          Failure to make required payments may result in suspension or
          termination of services.
        </p>

        <p>
          Any applicable taxes, transaction charges or governmental
          levies may be payable in addition to agreed service fees.
        </p>
      </>
    ),
  },

  {
    num: '10',
    title: 'Limitation of Liability',
    content: (
      <>
        <p>
          OSPREON MEDIA will use reasonable professional and technical
          measures when providing its services.
        </p>

        <p>
          However, we cannot guarantee uninterrupted website access,
          continuous availability of third-party systems, specific
          marketing results or particular revenue outcomes.
        </p>

        <p>
          To the extent permitted by applicable law, OSPREON MEDIA shall
          not be liable for indirect, incidental, consequential or
          unforeseeable losses arising from the use of our website or
          services.
        </p>
      </>
    ),
  },

  {
    num: '11',
    title: 'Suspension & Termination',
    content: (
      <>
        <p>
          We may suspend or terminate access to our website or services
          where there is a material breach of these Terms & Conditions,
          misuse of our infrastructure, non-payment or activity that
          presents legal, security or reputational risk.
        </p>

        <p>
          Upon termination, outstanding commercial obligations may
          remain payable.
        </p>
      </>
    ),
  },

  {
    num: '12',
    title: 'Changes to These Terms',
    content: (
      <>
        <p>
          We may update these Terms & Conditions periodically to reflect
          changes in our services, technology, business practices or
          applicable requirements.
        </p>

        <p>
          Updated terms will be published on this page with an updated
          effective date where appropriate.
        </p>

        <p>
          Continued use of our website or services after an update may
          constitute acceptance of the revised terms.
        </p>
      </>
    ),
  },

  {
    num: '13',
    title: 'Governing Law',
    content: (
      <>
        <p>
          These Terms & Conditions shall be interpreted and governed by
          the applicable laws of India, subject to the jurisdiction of
          the appropriate courts.
        </p>

        <p>
          Nothing in these terms is intended to exclude any mandatory
          legal rights that cannot lawfully be excluded.
        </p>
      </>
    ),
  },

  {
    num: '14',
    title: 'Contact',
    content: (
      <>
        <p>
          If you have questions regarding these Terms & Conditions,
          please contact OSPREON MEDIA.
        </p>

        <div className="terms-contact-box">
          <div>
            <span className="terms-contact-label">
              EMAIL
            </span>

            <a href="mailto:hello@ospreonmedia.com">
              hello@ospreonmedia.com
            </a>
          </div>

          <div>
            <span className="terms-contact-label">
              WEBSITE
            </span>

            <span>
              OSPREON MEDIA
            </span>
          </div>
        </div>
      </>
    ),
  },
]


export default function TermsCondition({
  navigate,
}: TermsConditionProps) {

  useRv()

  return (
    <div className="terms-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="terms-hero">

        <div className="terms-hero-glow" />

        <div className="grid-overlay terms-grid" />

        <div className="cx terms-hero-inner">

          <div className="terms-hero-label rv">
            LEGAL / TERMS
          </div>

          <h1 className="font-serif terms-hero-title rv d1">
            TERMS <span> & CONDITIONS </span>
          </h1>

          <div className="terms-hero-bottom rv d2">

            <p>
              The rules, responsibilities and conditions
              governing your use of OSPREON MEDIA services.
            </p>

            <div className="terms-effective">
              <span>
                EFFECTIVE DATE
              </span>

              <strong>
                26 AUGUST 2026
              </strong>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CONTENT
      ===================================================== */}

      <section className="terms-content">

        <div className="cx terms-layout">

          {/* LEFT INDEX */}

          <aside className="terms-index">

            <div className="terms-index-label">
              CONTENT
            </div>

            <div className="terms-index-list">

              {sections.map(section => (

                <a
                  key={section.num}
                  href={`#terms-${section.num}`}
                >

                  <span>
                    {section.num}
                  </span>

                  <strong>
                    {section.title}
                  </strong>

                </a>

              ))}

            </div>

          </aside>


          {/* RIGHT CONTENT */}

          <div className="terms-sections">

            <div className="terms-intro rv">

              <span className="eyebrow">
                TERMS OF USE
              </span>

              <h2 className="font-serif">
                Clear terms.
                <br />

                <em>
                  Clear relationships.
                </em>
              </h2>

              <p>
                These Terms & Conditions establish the framework
                for using OSPREON MEDIA's website and services.
                They are intended to make expectations clear for
                both OSPREON MEDIA and the businesses we work with.
              </p>

            </div>


            {sections.map((section, index) => (

              <article
                key={section.num}
                id={`terms-${section.num}`}
                className="terms-section rv"
                style={{
                  transitionDelay:
                    `${Math.min(index * 0.035, 0.3)}s`,
                }}
              >

                <div className="terms-section-number">
                  {section.num}
                </div>

                <div className="terms-section-body">

                  <h3 className="font-serif">
                    {section.title}
                  </h3>

                  <div className="terms-section-copy">
                    {section.content}
                  </div>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="terms-final">

        <div className="terms-final-glow" />

        <div className="cx terms-final-inner">

          <span className="eyebrow rv">
            NEED CLARIFICATION?
          </span>

          <h2 className="font-serif rv d1">
            Let's keep things
            <br />

            <span>
              transparent.
            </span>
          </h2>

          <p className="rv d2">
            If you have any questions about these terms,
            our team is happy to help.
          </p>

          <button
            className="cta-primary rv d3"
            onClick={() => navigate('contact')}
          >
            CONTACT US

            <span className="arr">
              ➜
            </span>
          </button>

        </div>

      </section>

    </div>
  )
}