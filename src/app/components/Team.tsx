"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";

import {
  TEAM_ASSET,
  companyHref,
  people,
  sectionLeads,
  teamGroups,
  type Person,
  type TeamGroup,
} from "@/lib/content";
import { socialIcon, socialLabel } from "./Icons";
import ScrollLead from "./ScrollLead";

/** Gap left between the sticky tab row and the card a tab scrolls to. */
const SCROLL_GAP = 16;

/**
 * Team section: sticky intro on the left; on the right every group in one
 * continuous run — Investing, Operations, Emeritus — under a sticky row of
 * group links, as published.
 *
 * The row is a scrollspy rather than tabs: the group whose card is crossing a
 * band just above the middle of the viewport is marked current, and a link
 * smooth-scrolls to its group's first card, stopping clear of the sticky row.
 * They're real anchors, so without JS they still jump to the group.
 */
export default function Team() {
  const [current, setCurrent] = useState<TeamGroup>(teamGroups[0].id);
  const barRef = useRef<HTMLElement>(null);
  const groupRefs = useRef<Partial<Record<TeamGroup, HTMLDivElement | null>>>({});

  /* The published band: 25% down from the top to 35% of the viewport. */
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>("#team [data-team-group]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCurrent(entry.target.getAttribute("data-team-group") as TeamGroup);
          }
        }
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  function scrollToGroup(event: React.MouseEvent, id: TeamGroup) {
    const group = groupRefs.current[id];
    const bar = barRef.current;
    if (!group || !bar) return;
    event.preventDefault();
    /* Measured live: the row sticks at a different top per breakpoint. */
    const offset = (parseFloat(getComputedStyle(bar).top) || 0) + bar.offsetHeight + SCROLL_GAP;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: group.getBoundingClientRect().top + window.scrollY - offset,
      behavior: still ? "auto" : "smooth",
    });
  }

  return (
    <section id="team" className="section">
      <div className="container height-100">
        <div className="padding-all height-100">
          <div className="header-layout">
            <div className="layout-2-col">
              <div className="layout-left-col is-sticky">
                <div className="max-width-medium margin-bottom margin-xlarge tablet-margin-small">
                  <p className="text-size-large">Team</p>
                </div>
                <div className="max-width-medium indent">
                  <ScrollLead className="text-size-large" text={sectionLeads.team} />
                </div>
              </div>

              <div className="layout-col nav-padding-bottom">
                <div className="tab__wr">
                  <nav className="flex-layout is-sticky" aria-label="Team groups" ref={barRef}>
                    {teamGroups.map(({ id, label }) => (
                      <a
                        key={id}
                        href={`#team-${id}`}
                        aria-current={current === id ? "true" : undefined}
                        onClick={(event) => scrollToGroup(event, id)}
                        className={`tab-link-team__link w-inline-block${current === id ? " is--current" : ""}`}
                      >
                        <div className="tab-link-team__dot" />
                        <div>{label}</div>
                      </a>
                    ))}
                  </nav>

                  <div className="tab-content__wr">
                    {teamGroups.map(({ id, label }) => (
                      <div
                        className="collection-wrapper"
                        id={`team-${id}`}
                        key={id}
                        ref={(node) => {
                          groupRefs.current[id] = node;
                        }}
                      >
                        <div role="list" aria-label={label} className="team-layout">
                          {people
                            .filter((person) => person.group === id)
                            .map((person) => (
                              <TeamCard person={person} key={person.name} />
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TeamCard({ person }: { person: Person }) {
  return (
    <div role="listitem" className="collection-item" data-team-group={person.group}>
      <div className="team-layout-item">
        <Image
          src={`${TEAM_ASSET}${person.image}`}
          alt=""
          width={1036}
          height={1036}
          sizes="(max-width: 767px) 50vw, (max-width: 991px) 33vw, 240px"
          className="img aspect-ratio-square"
        />
        <div className="team-item-details">
          <div className="margin-bottom margin-xxsmall">{person.name}</div>
          <div className="text-color-grey margin-bottom margin-small min-2lines">
            {person.focus}
          </div>
          <div className="projects-rt">
            <p>
              {person.companies.map((company, i) => {
                const href = companyHref(company);
                return (
                  <Fragment key={company}>
                    {i > 0 && ", "}
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer">
                        {company}
                      </a>
                    ) : (
                      company
                    )}
                  </Fragment>
                );
              })}
            </p>
          </div>
          <div className="flex-layout gap-0-5 text-color-grey">
            {person.socials.map((social) => {
              const Icon = socialIcon[social.kind];
              return (
                <a
                  key={social.kind}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${person.name} on ${socialLabel[social.kind]}`}
                  className="social-icon"
                >
                  <div className="icon-embed-xxsmall">
                    <Icon />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
