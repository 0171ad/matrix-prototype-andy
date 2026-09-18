import Image from "next/image";

import { SITE_ASSET, copyright, footerLinks } from "@/lib/content";
import Wordmark from "./Wordmark";

const PARTNER_LOGO = `${SITE_ASSET}693a883f72be51f736aa82cc_matrix_partner_logo.svg`;

/**
 * Closes the site: the wordmark at full page width, then the footer row —
 * links, copyright and the Matrix Partners mark — beneath it.
 */
export default function SiteFooter() {
  return (
    <footer className="sitefoot">
      <div className="container">
        <div className="padding-all">
          <Wordmark display decorative />

          <div className="layout-3-col sitefoot__row">
            <div className="layout-3-col-box">
              {footerLinks.map((link) => (
                <p className="text-size-small mobiler-smaller" key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer" className="link">
                    {link.label}
                  </a>
                </p>
              ))}
            </div>
            <p className="text-size-small mobiler-smaller">{copyright}</p>
            <div className="logo-wrapper in-footer">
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
    </footer>
  );
}
