"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import CompanyPanel from "./CompanyPanel";
import { ArrowIcon } from "./Icons";
import ScrollLead from "./ScrollLead";

import {
  TEAM_ASSET,
  type Company,
  companies,
  featured,
  portfolioFilters,
  sectionLeads,
} from "@/lib/content";

const ALL = "All";

/** Status filters first, then sectors — the order the published site uses. */
const FILTER_ROWS = [portfolioFilters.status, portfolioFilters.sector];

export default function Portfolio() {
  const [filter, setFilter] = useState(ALL);
  const [selected, setSelected] = useState<Company | null>(null);
  const panelRef = useRef<HTMLDialogElement>(null);
  const list = filter === ALL ? companies : companies.filter((c) => c.tags.includes(filter));
  const half = Math.ceil(list.length / 2);
  const columns = [list.slice(0, half), list.slice(half)];

  const filterLabel = (value: string, isLast: boolean) => (
    <label className={`radio-filter${filter === value ? " is-active-inputactive" : ""}`} key={value}>
      <input
        type="radio"
        name="portfolio-filter"
        className="radio-filter__rb"
        checked={filter === value}
        onChange={() => setFilter(value)}
      />
      <span className="w-form-label">{isLast ? value : `${value},`}</span>
    </label>
  );

  return (
    <section id="portfolio" className="section">
      <div className="section-spacer-block" />
      <div className="container height-100">
        <div className="padding-all height-100">
          <div className="header-layout">
            <div className="layout-2-col">
              <div className="layout-left-col is-sticky">
                <div>
                  <div className="max-width-medium margin-bottom margin-xlarge tablet-margin-small">
                    <p className="text-size-large">Portfolio</p>
                  </div>
                  <div className="max-width-medium indent">
                    <ScrollLead className="text-size-large" text={sectionLeads.portfolio} />
                  </div>
                </div>
              </div>

              <div className="layout-col nav-padding-bottom">
                <div className="flex-layout margin-bottom margin-custom1 is--fixed">
                  <div className="text-size-large">Select Investments</div>
                </div>

                <div className="collection-wrapper">
                  <div role="list" className="_3-col-layout">
                    {featured.map((company) => (
                      <div role="listitem" className="collection-item" key={company.name}>
                        <div className="portfolio-layout-item">
                          <a
                            href={company.href}
                            target="_blank"
                            rel="noreferrer"
                            className="aspect-ratio-square bg-grey flex-centre-centre"
                          >
                            <Image
                              src={`${TEAM_ASSET}${company.logo}`}
                              alt={company.name}
                              width={200}
                              height={65}
                              className="investment-logo"
                            />
                          </a>
                          <div className="team-item-details">
                            <div className="margin-bottom margin-xxsmall">{company.name}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="spacer-xxhuge" />

                <div className="categories-fllter__wr">
                  <div className="anchor-filter" />
                  <div className="sticky-filter__wr">
                    <div className="filter-form">
                      <fieldset className="first-line-filter__wr">
                        <legend className="sr-only">Filter investments</legend>
                        {filterLabel(ALL, false)}
                        <div className="flex-layout__wr">
                          {FILTER_ROWS[0].map((value, i) =>
                            filterLabel(value, i === FILTER_ROWS[0].length - 1),
                          )}
                        </div>
                      </fieldset>
                      <div className="flex-layout__wr">
                        {FILTER_ROWS[1].map((value, i) =>
                          filterLabel(value, i === FILTER_ROWS[1].length - 1),
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="collection-wrapper">
                    <p className="sr-only" role="status">
                      {list.length} companies{filter === ALL ? "" : ` · ${filter}`}
                    </p>
                    {/*
                      Split into two independent columns rather than one grid:
                      the halves stay alphabetical top-down, and opening a row
                      shifts only its own column instead of stretching a grid
                      row shared with the column beside it.
                    */}
                    <div role="list" className="mx-investments">
                      {columns.map((column, columnIndex) => (
                      <div className="mx-investments__col" role="presentation" key={columnIndex}>
                      {column.map((company) => {
                        return (
                          <div role="listitem" className="mx-investment" key={company.name}>
                            <button
                              type="button"
                              className="mx-investment__row"
                              aria-haspopup="dialog"
                              onClick={() => {
                                /* Rendered first, so showModal() can focus what's inside. */
                                flushSync(() => setSelected(company));
                                panelRef.current?.showModal();
                              }}
                            >
                              <span className="mx-investment__name">{company.name}</span>
                              <span className="mx-investment__go" aria-hidden="true">
                                <ArrowIcon />
                              </span>
                            </button>
                            {company.tags.length > 0 && (
                              <div className="mx-investment__detail">
                                <div className="mx-investment__detail-inner">
                                  <span className="mx-investment__tags">
                                    {company.tags.join(" · ")}
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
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
      <CompanyPanel company={selected} ref={panelRef} />
    </section>
  );
}
