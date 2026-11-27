import styles from "./google-business.module.css";
import { Reveal } from "@/components/ui/reveal";
import { companyProfile } from "@/data/site-content";
import { SectionHeading } from "@/components/ui/section-heading";

const reviewUrl = "https://g.page/r/CTFsHK_hEWzDEBM/review";
const mapQuery = encodeURIComponent(`${companyProfile.plusCode} ${companyProfile.address}`);
const mapUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

export function GoogleBusinessSection() {
  return (
    <section className={`section ${styles.section}`} id="visit-us">
      <div className="container">
        <div className={styles.intro}>
          <SectionHeading
            eyebrow="Find us & share your experience"
            title="Connect with Eluwa Prime Global."
            description="Find our business on Google Maps or leave a review to let others know about your experience with our team."
          />
        </div>

        <div className={styles.grid}>
          <Reveal className={styles.review}>
            <span className={styles.eyebrow}>Google Reviews</span>
            <div className={styles.stars} aria-label="Google reviews">
              <span aria-hidden="true">★★★★★</span>
              <span className={styles.google}>Google</span>
            </div>
            <h3>Your feedback helps our business grow.</h3>
            <p>Worked with us? Share an honest review on Google and help other businesses discover Eluwa Prime Global.</p>
            <a className="button button-primary" href={reviewUrl} target="_blank" rel="noreferrer noopener">
              Write a Google Review <span aria-hidden="true">↗</span>
            </a>
          </Reveal>

          <Reveal className={styles.mapCard} delay={100}>
            <div className={styles.mapHeading}>
              <div>
                <span className={styles.eyebrow}>Visit our business</span>
                <h3>Find us on Google Maps</h3>
                <p className={styles.address}>{companyProfile.address}</p>
              </div>
              <a href={directionsUrl} target="_blank" rel="noreferrer noopener" aria-label="Get directions to Eluwa Prime Global on Google Maps">
                Get directions <span aria-hidden="true">↗</span>
              </a>
            </div>
            <iframe
              className={styles.map}
              src={mapUrl}
              title="Google Map showing Eluwa Prime Global at Capital Plaza, Osogbo"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>

    </section>
  );
}
