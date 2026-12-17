import { useEffect, useRef, useState } from 'react';
import './LogoLoader.css';

type LogoLoaderProps = {
  onDone: () => void;
};

// Exact geometric R logo paths from src/components/layout/BrandLogo.tsx (viewBox 0 0 294 352)
const R_BODY_PATH =
  'M0 0H144C205.86 0 256 50.14 256 112C256 173.86 205.86 224 144 224H64C46.33 224 32 238.33 32 256V320H64V192H96V352H0V256C0 220.65 28.65 192 64 192H144C188.18 192 224 156.18 224 112C224 67.82 188.18 32 144 32H32V96C32 113.67 46.33 128 64 128H144C152.84 128 160 120.84 160 112C160 103.16 152.84 96 144 96H96V128H64V64H144C170.51 64 192 85.49 192 112C192 138.51 170.51 160 144 160H64C28.65 160 0 131.35 0 96V0Z';
const R_LEG_OUTER_PATH = 'M107.5 204H207.5L292.9 352H192.9Z';
const R_LEG_INNER_PATH = 'M152.3 224H185.7L241.1 320H207.7Z';

const MIN_DISPLAY_MS = 2800;
const FALLBACK_TIMEOUT_MS = 6000;
const EXIT_FADE_MS = 480;
const REDUCED_MOTION_MIN_MS = 600;
const REDUCED_MOTION_EXIT_MS = 150;

const LogoLoader = ({ onDone }: LogoLoaderProps) => {
  const [isExiting, setIsExiting] = useState(false);
  const hasCompletedRef = useRef(false);
  const onDoneRef = useRef(onDone);

  onDoneRef.current = onDone;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const minDelay = prefersReducedMotion ? REDUCED_MOTION_MIN_MS : MIN_DISPLAY_MS;
    const exitDuration = prefersReducedMotion ? REDUCED_MOTION_EXIT_MS : EXIT_FADE_MS;

    let minElapsed = false;
    let pageLoaded = document.readyState === 'complete';
    let minTimerId: number | undefined;
    let fallbackTimerId: number | undefined;
    let exitTimerId: number | undefined;

    const triggerExit = () => {
      if (hasCompletedRef.current) return;
      hasCompletedRef.current = true;

      if (minTimerId !== undefined) window.clearTimeout(minTimerId);
      if (fallbackTimerId !== undefined) window.clearTimeout(fallbackTimerId);
      window.removeEventListener('load', handleWindowLoad);

      setIsExiting(true);
      exitTimerId = window.setTimeout(() => {
        onDoneRef.current();
      }, exitDuration);
    };

    const tryExit = () => {
      if (minElapsed && pageLoaded) {
        triggerExit();
      }
    };

    const handleWindowLoad = () => {
      pageLoaded = true;
      tryExit();
    };

    if (!pageLoaded) {
      window.addEventListener('load', handleWindowLoad, { once: true });
    }

    minTimerId = window.setTimeout(() => {
      minElapsed = true;
      tryExit();
    }, minDelay);

    fallbackTimerId = window.setTimeout(() => {
      triggerExit();
    }, FALLBACK_TIMEOUT_MS);

    return () => {
      window.removeEventListener('load', handleWindowLoad);
      if (minTimerId !== undefined) window.clearTimeout(minTimerId);
      if (fallbackTimerId !== undefined) window.clearTimeout(fallbackTimerId);
      if (exitTimerId !== undefined) window.clearTimeout(exitTimerId);
    };
  }, []);

  return (
    <div
      className={`r-loader${isExiting ? ' r-loader--exit' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading CodeWithRahul"
    >
      <div className="r-loader__logo-wrap">
        <svg
          className="r-loader__svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 294 352"
          fill="none"
          aria-hidden="true"
        >
          <g className="r-loader__outline-group">
            <path className="r-loader__outline-body" pathLength="1" d={R_BODY_PATH} />
            <path className="r-loader__outline-leg" pathLength="1" d={R_LEG_OUTER_PATH} />
            <path className="r-loader__outline-leg" pathLength="1" d={R_LEG_INNER_PATH} />
          </g>
          <g className="r-loader__fill-group">
            <g className="r-loader__cutout">
              <path d="M32 32H144C188.18 32 224 67.82 224 112C224 156.18 188.18 192 144 192H64V160H144C170.51 160 192 138.51 192 112C192 85.49 170.51 64 144 64H64V128C46.33 128 32 113.67 32 96V32Z" />
              <path d="M96 96H144C152.84 96 160 103.16 160 112C160 120.84 152.84 128 144 128H96V96Z" />
              <path d="M32 256C32 238.33 46.33 224 64 224V320H32V256Z" />
              <path d={R_LEG_INNER_PATH} />
            </g>
            <g className="r-loader__shadow">
              <path d="M96 96H144C152.84 96 160 103.16 160 112H96Z" />
              <path d="M256 112C256 173.86 205.86 224 144 224H36V240H144C205.86 240 256 189.86 256 128Z" />
            </g>
            <g className="r-loader__stroke">
              <path d={R_BODY_PATH} />
              <path fillRule="evenodd" d={`${R_LEG_OUTER_PATH}${R_LEG_INNER_PATH}`} />
            </g>
            <g className="r-loader__overlap">
              <path d="M64 224H96V240H64Z" />
              <path d="M185.7 224H219L209.8 209.1C200.5 215.2 190.6 220.2 180.3 224Z" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
};

export default LogoLoader;
