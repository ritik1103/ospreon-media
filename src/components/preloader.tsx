import { useEffect, useRef, useState } from 'react'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0)
  const [isExiting, setIsExiting] = useState(false)

  const completedRef = useRef(false)
  const exitTimerRef =
    useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    let startTime = Date.now()
    let animationFrame: number

    const duration = 2700

    const updateProgress = () => {
      const elapsed = Date.now() - startTime
      const raw = Math.min(elapsed / duration, 1)

      const eased =
        1 - Math.pow(1 - raw, 2.2)

      setProgress(Math.round(eased * 100))

      if (raw < 1) {
        animationFrame =
          requestAnimationFrame(updateProgress)
      } else {
        if (completedRef.current) return

        completedRef.current = true

        setTimeout(() => {
          setIsExiting(true)

          exitTimerRef.current = setTimeout(() => {
            onComplete()
          }, 850)
        }, 250)
      }
    }

    animationFrame =
      requestAnimationFrame(updateProgress)

    return () => {
      cancelAnimationFrame(animationFrame)

      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current)
      }
    }
  }, [onComplete])

  return (
    <div
      className={`preloader ${
        isExiting ? 'preloader-exit' : ''
      }`}
    >

      {/* Ambient particles */}
      <div className="preloader-particles">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            style={{
              '--particle-x': `${8 + ((i * 37) % 84)}%`,
              '--particle-y': `${35 + ((i * 53) % 58)}%`,
              '--particle-delay': `${(i * 0.17) % 2.5}s`,
              '--particle-duration': `${2.4 + (i % 5) * 0.55}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>


      {/* Subtle ambient glow */}
      <div className="preloader-ambient-glow" />


      <div className="preloader-content">

        {/* =================================================
            LOGO
            ================================================= */}

        <div className="preloader-logo-wrap">

          <div className="preloader-logo-halo" />

          <img
            src="/images/ospreon-logo.png"
            alt="OSPREON"
            className="preloader-logo"
          />

        </div>


        {/* =================================================
            WORDMARK
            ================================================= */}

        <div className="preloader-wordmark">

          <div className="preloader-ospreon">

            <span>O</span>
            <span>S</span>
            <span>P</span>
            <span>R</span>

            <span className="preloader-orange-e" aria-label="E">
              <span className="e-line e-line-top" />
              <span className="e-line e-line-middle" />
              <span className="e-line e-line-bottom" />
            </span>

            <span>O</span>
            <span>N</span>

          </div>

          <div className="preloader-media">
            MEDIA
          </div>

        </div>


        {/* =================================================
            TAGLINE
            ================================================= */}

        <div className="preloader-tagline-row">

          <div className="preloader-line preloader-line-left" />

          <div className="preloader-tagline">
            AIM HIGHER. BUILD BIGGER.
          </div>

          <div className="preloader-line preloader-line-right" />

        </div>


        {/* =================================================
            LOADING
            ================================================= */}

        {/* <div className="preloader-loading">

          <div className="preloader-loading-label">
            <span>LOADING</span>
            <strong>{progress}%</strong>
          </div>

          <div className="preloader-progress">

            <div
              className="preloader-progress-fill"
              style={{
                width: `${progress}%`,
              }}
            >
              <div className="preloader-progress-glow" />
            </div>

          </div>

          <div className="preloader-loading-status">
            BUILDING PERFORMANCE INFRASTRUCTURE
          </div>

        </div> */}

      </div>
    </div>
  )
}