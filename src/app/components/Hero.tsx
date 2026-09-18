import Image from "next/image";

import { copyright, heroCopy, SITE_ASSET, tagline } from "@/lib/content";
import HeroPattern from "./HeroPattern";
import HeroTagline from "./HeroTagline";

const PARTNER_LOGO = `${SITE_ASSET}693a883f72be51f736aa82cc_matrix_partner_logo.svg`;

/**
 * Full-viewport opening screen: copy down the left, the blue pattern on the
 * right, and a three-up row pinned to the bottom of the fold.
 */
export default function Hero() {
  return (
    <section id="header" className="section section-home-header">
      <div className="container height-100">
        <div className="padding-all height-100">
          <div className="header-layout">
            <div className="layout-2-col">
              <div className="layout-left-col-home">
                <div className="spacer-xxxhuge" />
                {heroCopy.map((paragraph, i) => (
                  <div className="max-width-small indent mobile-max-width-full" key={i}>
                    <p className={i === 0 ? "text-size-small margin-bottom margin-custom1" : "text-size-small"}>
                      {paragraph}
                    </p>
                  </div>
                ))}
                <div className="click-trigger" />
              </div>
              <HeroPattern />
            </div>
            <div className="layout-3-col hide-tablet">
              <div>
                <HeroTagline>{tagline}</HeroTagline>
              </div>
              <div>
                <div className="text-size-small">{copyright}</div>
              </div>
              <div className="logo-wrapper is-hero">
                <Image
                  src={PARTNER_LOGO}
                  alt="Matrix Partners"
                  width={94}
                  height={46}
                  className="logo-bottom"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
