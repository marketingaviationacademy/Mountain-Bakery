import { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Plane } from 'lucide-react';
import { playCockpitConfirmSound } from './utils/cockpitSound';

const STEP_01_URL = 'https://airways-aviation-india.marketing-aviationacademy.workers.dev/';
const STEP_02_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSepelg2jRJlrXe3YWyiiXhOMpdwsHijW-6y2TnyERWnSzVl9Q/viewform?usp=header';

const LOGO_URL = '/assets/aistudio/images__1__521a170a.png';
const AIRCRAFT_IMAGE_URL = '/src/assets/images/training_aircraft_ramp_1797928855100.jpg';
const PILOT_IMAGE_URL = '/src/assets/images/pilot_training_cockpit_1797928856011.jpg';

interface CardPhotoProps {
  src: string;
  alt: string;
  fallbackLabel: string;
}

function CardPhoto({ src, alt, fallbackLabel }: CardPhotoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#eef1f3] to-[#dde3e7] flex flex-col items-center justify-center gap-2 text-[#455259]">
        <Plane className="w-8 h-8 stroke-[1.5]" aria-hidden="true" />
        <span className="text-xs font-medium">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f1f3f5]">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}

export default function App() {
  // Temporary in-memory page-lifetime state only.
  // Resets automatically on every page refresh or reopen.
  const [hasVisitedWebsite, setHasVisitedWebsite] = useState(false);
  const [stepOnePressing, setStepOnePressing] = useState(false);
  const [stepTwoPressing, setStepTwoPressing] = useState(false);

  const stepOneTimerRef = useRef<number | null>(null);
  const stepTwoTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (stepOneTimerRef.current !== null) {
        window.clearTimeout(stepOneTimerRef.current);
      }
      if (stepTwoTimerRef.current !== null) {
        window.clearTimeout(stepTwoTimerRef.current);
      }
    };
  }, []);

  const handleStepOneClick = () => {
    playCockpitConfirmSound('website');

    // Replay smooth click press animation even on repeat clicks
    setStepOnePressing(false);
    if (stepOneTimerRef.current !== null) {
      window.clearTimeout(stepOneTimerRef.current);
    }
    window.requestAnimationFrame(() => {
      setStepOnePressing(true);
      stepOneTimerRef.current = window.setTimeout(() => {
        setStepOnePressing(false);
        stepOneTimerRef.current = null;
      }, 280);
    });

    // Mark Step 01 as visited in temporary state immediately
    setHasVisitedWebsite(true);
  };

  const handleStepTwoClick = () => {
    playCockpitConfirmSound('registration');

    // Replay smooth click press animation
    setStepTwoPressing(false);
    if (stepTwoTimerRef.current !== null) {
      window.clearTimeout(stepTwoTimerRef.current);
    }
    window.requestAnimationFrame(() => {
      setStepTwoPressing(true);
      stepTwoTimerRef.current = window.setTimeout(() => {
        setStepTwoPressing(false);
        stepTwoTimerRef.current = null;
      }, 280);
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#1e262b] flex flex-col">
      <main className="flex-1 w-full max-w-[1060px] mx-auto px-6 sm:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 flex flex-col justify-center">
        {/* Header / Brand Lockup */}
        <header className="gateway-fade-in text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="flex justify-center mb-7 sm:mb-8">
            <img
              src={LOGO_URL}
              alt="Airways Aviation Academy"
              referrerPolicy="no-referrer"
              className="h-10 sm:h-12 md:h-[52px] w-auto object-contain select-none"
            />
          </div>

          <div className="h-[2px] w-12 bg-[#e5261f] mx-auto mb-6" aria-hidden="true" />

          <h1 className="text-[28px] sm:text-[34px] font-bold tracking-tight text-[#1e262b] leading-tight text-balance mb-3">
            Student Gateway
          </h1>

          <p className="text-[15px] sm:text-[16px] text-[#536068] leading-relaxed">
            Welcome to Airways Aviation Academy. Begin your pilot training journey by exploring our academy website and completing your student registration.
          </p>
        </header>

        {/* Two-Step Side-by-Side Journey Cards */}
        <section
          aria-label="Two-step student journey"
          className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9 items-stretch"
        >
          {/* STEP 01 — Explore Our Website */}
          <article
            className={`card-enter-1 group flex flex-col overflow-hidden rounded-lg border transition-[background-color,border-color,box-shadow] duration-700 ease-out ${
              hasVisitedWebsite
                ? 'bg-[#eff8f2] border-[#a7d5b7] shadow-[0_6px_24px_rgba(27,94,58,0.08)]'
                : 'bg-white border-[#e2e6e9] shadow-[0_4px_20px_rgba(30,38,43,0.045)]'
            }`}
          >
            <CardPhoto
              src={AIRCRAFT_IMAGE_URL}
              alt="Modern Airways Aviation training aircraft parked on the airport ramp"
              fallbackLabel="Flight Training Fleet"
            />

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 h-6 mb-3">
                <span
                  className={`text-[13px] font-semibold tracking-[0.08em] tabular-nums transition-colors duration-700 ease-out ${
                    hasVisitedWebsite ? 'text-[#1b5e3a]' : 'text-[#455259]'
                  }`}
                >
                  STEP 01
                </span>

                {hasVisitedWebsite && (
                  <span
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] text-[#1b5e3a] whitespace-nowrap shrink-0"
                    aria-live="polite"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#1b5e3a] visited-tick-in shrink-0"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span className="visited-label-in">VISITED</span>
                  </span>
                )}
              </div>

              <h2
                className={`text-[21px] sm:text-[22px] font-bold tracking-tight leading-snug mb-3 transition-colors duration-700 ease-out ${
                  hasVisitedWebsite ? 'text-[#14432a]' : 'text-[#1e262b]'
                }`}
              >
                Explore Our Website
              </h2>

              <p className="text-[14.5px] sm:text-[15px] text-[#536068] leading-relaxed">
                Learn more about our commercial pilot training programmes, modern training fleet, aviation campuses, and international career opportunities.
              </p>

              <div className="mt-auto pt-7">
                <a
                  href={STEP_01_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleStepOneClick}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-[13px] sm:text-[13.5px] font-bold tracking-[0.06em] text-white whitespace-nowrap select-none transition-[background-color,box-shadow,transform] duration-700 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                    hasVisitedWebsite
                      ? 'bg-[#1b5e3a] hover:bg-[#154b2e] shadow-[0_2px_8px_rgba(27,94,58,0.22)] focus-visible:ring-[#1b5e3a]'
                      : 'bg-[#e5261f] hover:bg-[#c91e18] shadow-[0_2px_6px_rgba(229,38,31,0.18)] focus-visible:ring-[#e5261f]'
                  } ${stepOnePressing ? 'btn-press-anim' : ''}`}
                >
                  <span>EXPLORE OUR WEBSITE</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* STEP 02 — Student Registration */}
          <article
            className={`card-enter-2 group flex flex-col overflow-hidden rounded-lg border bg-white transition-[background-color,border-color,box-shadow] duration-700 ease-out ${
              hasVisitedWebsite
                ? 'step2-attention-card border-[#e2e6e9]'
                : 'border-[#e2e6e9] shadow-[0_4px_20px_rgba(30,38,43,0.045)]'
            }`}
          >
            <CardPhoto
              src={PILOT_IMAGE_URL}
              alt="Student pilot and instructor reviewing instruments inside a modern glass cockpit"
              fallbackLabel="Pilot Training Cockpit"
            />

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 h-6 mb-3">
                <span className="text-[13px] font-semibold tracking-[0.08em] text-[#455259] tabular-nums">
                  STEP 02
                </span>
              </div>

              <h2 className="text-[21px] sm:text-[22px] font-bold tracking-tight text-[#1e262b] leading-snug mb-3">
                Student Registration
              </h2>

              <p className="text-[14.5px] sm:text-[15px] text-[#536068] leading-relaxed">
                Complete your official candidate registration form to connect with our admissions team and begin your pilot training application.
              </p>

              <div className="mt-auto pt-7">
                <a
                  href={STEP_02_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleStepTwoClick}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#e5261f] hover:bg-[#c91e18] px-6 py-3.5 text-[13px] sm:text-[13.5px] font-bold tracking-[0.06em] text-white whitespace-nowrap select-none shadow-[0_2px_6px_rgba(229,38,31,0.18)] transition-[background-color,box-shadow,transform] duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5261f] focus-visible:ring-offset-2 ${
                    hasVisitedWebsite ? 'step2-attention-button' : ''
                  } ${stepTwoPressing ? 'btn-press-anim' : ''}`}
                >
                  <span>STUDENT REGISTRATION</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="py-6 px-6 text-center border-t border-[#f0f2f4]">
        <p className="text-[12.5px] text-[#7a868e]">
          &copy; {new Date().getFullYear()} Airways Aviation Academy. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
