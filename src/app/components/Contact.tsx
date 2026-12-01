import Image from "next/image";
import { Fragment } from "react";

import { SITE_ASSET, contactEmail, offices, sectionLeads } from "@/lib/content";

/** The two offices. The page's footer row lives in SiteFooter. */
export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section-spacer-block" />
      <div className="container height-100">
        <div className="padding-all height-100 mobile-padding-h-0">
          <div className="header-layout">
            <div className="layout-2-col">
              <div className="layout-left-col is-sticky mobile-padding-h">
                <div className="max-width-medium margin-bottom margin-xlarge tablet-margin-small">
                  <p className="text-size-large">Contact</p>
                </div>
                <div className="max-width-medium indent">
                  <p className="text-size-large">{sectionLeads.contact}</p>
                </div>
              </div>

              <div className="layout-col nav-padding-bottom">
                {offices.map((office, i) => (
                  <Fragment key={office.city}>
                    {i > 0 && <div className="spacer-xxlarge" />}
                    <div className="flex-layout margin-bottom margin-custom1 mobile-padding-h">
                      <div className="text-size-large indent-1 mobile-indent-0">{office.city}</div>
                    </div>
                    <Image
                      src={`${SITE_ASSET}${office.image}`}
                      alt={`Matrix ${office.city} office`}
                      width={824}
                      height={552}
                      sizes="(max-width: 991px) 100vw, 824px"
                      className="img office-photo"
                    />
                    <div className="img-caption mobile-padding-h">
                      <div className="location-address">
                        {office.address.map((line) => (
                          <Fragment key={line}>
                            {line}
                            <br />
                          </Fragment>
                        ))}
                        <a href={office.phoneHref} className="contact-link">
                          {office.phone}
                        </a>
                        {i === offices.length - 1 && (
                          <>
                            <br />
                            <br />
                            <a href={`mailto:${contactEmail}`} className="contact-link">
                              {contactEmail}
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*
        Deliberately outside the grid. Inside it, this space lengthened the row
        the sticky intro travels down, so "Contact" kept sliding on well past
        the offices. Out here it only holds the gap before the footer.
      */}
      <div className="section-spacer-block" />
    </section>
  );
}
