import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const reviewUrl = "https://g.page/r/CTFsHK_hEWzDEBM/review";
const mapUrl = "https://www.google.com/maps?q=Eluwa%20Prime%20Global&output=embed";
const directionsUrl = "https://www.google.com/maps/search/?api=1&query=Eluwa%20Prime%20Global";

export function GoogleBusinessSection() {
  return (
    <section className="section google-business-section" id="visit-us">
      <div className="container">
        <div className="google-business-section__intro">
          <SectionHeading
            eyebrow="Find us & share your experience"
            title="Connect with Eluwa Prime Global."
            description="Find our business on Google Maps or leave a review to let others know about your experience with our team."
          />
        </div>

        <div className="google-business-section__grid">
          <Reveal className="google-business-section__review">
            <span className="google-business-section__eyebrow">Google Reviews</span>
            <div className="google-business-section__stars" aria-label="Google reviews">
              <span aria-hidden="true">★★★★★</span>
              <span className="google-business-section__google">Google</span>
            </div>
            <h3>Your feedback helps our business grow.</h3>
            <p>Worked with us? Share an honest review on Google and help other businesses discover Eluwa Prime Global.</p>
            <a className="button button-primary" href={reviewUrl} target="_blank" rel="noreferrer noopener">
              Write a Google Review <span aria-hidden="true">↗</span>
            </a>
          </Reveal>

          <Reveal className="google-business-section__map-card" delay={100}>
            <div className="google-business-section__map-heading">
              <div>
                <span className="google-business-section__eyebrow">Visit our business</span>
                <h3>Find us on Google Maps</h3>
              </div>
              <a href={directionsUrl} target="_blank" rel="noreferrer noopener" aria-label="Get directions to Eluwa Prime Global on Google Maps">
                Get directions <span aria-hidden="true">↗</span>
              </a>
            </div>
            <iframe
              className="google-business-section__map"
              src={mapUrl}
              title="Google Maps search for Eluwa Prime Global"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>

      <style jsx>{`
        .google-business-section { padding-top: 2rem; }
        .google-business-section__intro { max-width: 46rem; margin-bottom: 2rem; }
        .google-business-section__grid { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 1.4rem; align-items: stretch; }
        .google-business-section__review, .google-business-section__map-card { border: 1px solid rgba(19, 55, 72, .12); border-radius: 1.6rem; background: rgba(255,255,255,.88); box-shadow: 0 18px 30px rgba(9,37,50,.08); }
        .google-business-section__review { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; padding: clamp(1.5rem, 3vw, 2.5rem); }
        .google-business-section__eyebrow { color: #0f9ecb; font-size: .78rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
        .google-business-section__stars { display: flex; align-items: center; gap: .65rem; margin: 1rem 0; }
        .google-business-section__stars > span:first-child { color: #fbbc04; font-size: 1.45rem; letter-spacing: .08em; }
        .google-business-section__google { color: #4f6772; font-size: .95rem; font-weight: 700; }
        .google-business-section__review h3, .google-business-section__map-heading h3 { margin: 0; color: #133748; font-family: var(--font-heading), sans-serif; font-size: 1.35rem; }
        .google-business-section__review p { margin: .8rem 0 1.4rem; color: #4f6772; line-height: 1.7; }
        .google-business-section__map-card { overflow: hidden; padding: 1rem; }
        .google-business-section__map-heading { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: .5rem .4rem 1rem; }
        .google-business-section__map-heading h3 { margin-top: .25rem; }
        .google-business-section__map-heading a { flex: 0 0 auto; color: #0c83aa; font-weight: 700; }
        .google-business-section__map { display: block; width: 100%; height: 22rem; border: 0; border-radius: 1.1rem; background: #eff7fa; }
        @media (max-width: 760px) {
          .google-business-section__grid { grid-template-columns: 1fr; }
          .google-business-section__map { height: 19rem; }
        }
        @media (max-width: 480px) {
          .google-business-section__map-heading { align-items: flex-start; flex-direction: column; }
        }
      `}</style>
    </section>
  );
}
