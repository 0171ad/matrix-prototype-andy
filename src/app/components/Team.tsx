"use client";

import Image from "next/image";
import { Fragment, useRef, useState } from "react";

import {
  TEAM_ASSET,
  companyHref,
  people,
  sectionLeads,
  teamGroups,
  type TeamGroup,
} from "@/lib/content";
import { socialIcon, socialLabel } from "./Icons";

/**
 * Team section: sticky intro on the left, a sticky tab row and the portrait
 * grid on the right. Tabs are a real tablist — arrow keys move between them.
 */
export default function Team() {
  const [group, setGroup] = useState<TeamGroup>("investing");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const members = people.filter((person) => person.group === group);

  function onTabKey(event: React.KeyboardEvent, index: number) {
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (index + delta + teamGroups.length) % teamGroups.length;
    setGroup(teamGroups[next].id);
    tabs.current[next]?.focus();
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
                  <p className="text-size-large">{sectionLeads.team}</p>
                </div>
              </div>

              <div className="layout-col nav-padding-bottom">
                <div className="tab__wr">
                  <div className="flex-layout is-sticky" role="tablist" aria-label="Team">
                    {teamGroups.map(({ id, label }, i) => (
                      <button
                        type="button"
                        key={id}
                        role="tab"
                        id={`team-tab-${id}`}
                        aria-selected={group === id}
                        aria-controls="team-panel"
                        tabIndex={group === id ? 0 : -1}
                        ref={(node) => {
                          tabs.current[i] = node;
                        }}
                        onClick={() => setGroup(id)}
                        onKeyDown={(event) => onTabKey(event, i)}
                        className={`tab-link-team__link${group === id ? " is--current" : ""}`}
                      >
                        <div className="tab-link-team__dot" />
                        <div>{label}</div>
                      </button>
                    ))}
                  </div>

                  <div className="tab-content__wr">
                    <div
                      className="collection-wrapper"
                      id="team-panel"
                      role="tabpanel"
                      aria-labelledby={`team-tab-${group}`}
                    >
                      <div role="list" className="team-layout">
                        {members.map((person) => (
                          <div role="listitem" className="collection-item" key={person.name}>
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
                        ))}
                      </div>
                    </div>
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
