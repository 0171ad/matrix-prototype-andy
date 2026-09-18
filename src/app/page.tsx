import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import SiteFooter from "./components/SiteFooter";
import SiteNav from "./components/SiteNav";
import Team from "./components/Team";

export default function Home() {
  return (
    <div className="page-wrapper">
      <SiteNav />
      <main className="main-wrapper">
        <Hero />
        <div className="section-wrapper">
          <div className="section-spacer-block-xsmall" />
          {/* Team's nav link aims here so the heading clears the fixed nav. */}
          <div className="trigger" id="team-anchor">
            <div className="section-spacer-block-small" />
            <Team />
          </div>
          <Portfolio />
          <Contact />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
