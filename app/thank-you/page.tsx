import type { Metadata } from 'next';
import { Header, Footer } from '../components';
import { TestimonialsRail } from '../booking-components';

export const metadata: Metadata = {
  title: 'Thank You - Book A Meeting',
  description: 'Choose a convenient time to speak with the Stealth Agents team.',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="sa-booking-page">
        <div className="container sa-booking-grid">
          <div className="sa-booking-left">
            <p className="sa-booking-kicker">You’re one step away.</p>
            <h1>Next, choose a time for your consultation.</h1>
            <p className="sa-booking-lead">No commitment. No risk. Just expert guidance.</p>
            <img className="sa-booking-image" src="/thank-you-hero-619.webp" srcSet="/thank-you-hero-320.webp 320w, /thank-you-hero-619.webp 619w" sizes="(max-width: 800px) calc(100vw - 40px), 400px" decoding="async" alt="Stealth Agents team ready to help" width="619" height="402" />
            <TestimonialsRail />
          </div>
          <section className="sa-booking-calendar" aria-labelledby="booking-calendar-title">
            <h2 id="booking-calendar-title">Pick a Time That Works for You</h2>
            <iframe
              src="https://go.oncehub.com/StealthAgentsTeam"
              id="SOI_StealthAgentsTeam"
              name="ScheduleOnceIframe"
              title="Schedule a meeting with Stealth Agents"
              scrolling="yes"
              frameBorder="0"
              height="850"
              width="100%"
              className="sa-oncehub-frame"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <p className="booking-fallback">If the scheduler does not load, <a href="https://go.oncehub.com/StealthAgentsTeam">open the StealthAgents booking page</a>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
