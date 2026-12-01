import Link from "next/link";
import type { Ref } from "react";

import CompanyLogo from "./CompanyLogo";
import { CloseIcon } from "./Icons";

import { type Company, companyArticles, companyMilestones, portfolioFilters } from "@/lib/content";

/** Descriptions open with the company's name, which links to its website. */
function DescriptionText({ company, description }: { company: Company; description: string }) {
  if (!company.href || !description.startsWith(company.name)) return description;
  return (
    <>
      <a href={company.href} target="_blank" rel="noreferrer">
        {company.name}
      </a>
      {description.slice(company.name.length)}
    </>
  );
}

/**
 * The slide-out for a company in the portfolio list. A native <dialog>, opened
 * with showModal() by Portfolio, so focus trapping, Escape and returning focus
 * to the row all come from the browser. It stays mounted and keeps its company
 * after closing, so the content is still there while it slides away.
 */
export default function CompanyPanel({
  company,
  ref,
}: {
  company: Company | null;
  ref: Ref<HTMLDialogElement>;
}) {
  const sectors = company?.tags.filter((tag) => !portfolioFilters.status.includes(tag)) ?? [];
  const statuses = company?.tags.filter((tag) => portfolioFilters.status.includes(tag)) ?? [];
  /* Sectors first, then the outcome. */
  const tags = [
    ...sectors,
    ...(company?.badge ? [company.badge] : statuses),
    ...(company?.isDraft && company.description ? ["DRAFT"] : []),
  ];
  const related = company ? companyArticles(company.name) : [];
  const milestones = company ? companyMilestones(company) : [];

  return (
    <dialog
      ref={ref}
      className="mx-panel"
      aria-label={company?.name}
      onClick={(event) => {
        /* The inner wrapper fills the panel, so only the backdrop lands here. */
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {company && (
        <div className="mx-panel__inner">
          <form method="dialog">
            <button className="mx-panel__close" aria-label="Close">
              <CloseIcon />
            </button>
          </form>

          <CompanyLogo src={company.logo} name={company.name} href={company.href} key={company.name} />

          {company.description && (
            <p className="mx-panel__description">
              <DescriptionText company={company} description={company.description} />
            </p>
          )}

          {tags.length > 0 && (
            <ul className="mx-panel__tags">
              {tags.map((tag) => (
                <li className="mx-panel__tag" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {milestones.length > 0 && (
            <div className="mx-panel__section">
              <p className="mx-label">Milestones</p>
              <ul className="mx-panel__milestones">
                {milestones.map(({ label, year }) => (
                  <li key={label}>
                    {label} {year}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mx-panel__section">
            <p className="mx-label">News</p>
            {related.length > 0 ? (
              related.map((article) => (
                <Link className="mx-article-link" href={`/articles/${article.slug}`} key={article.slug}>
                  {article.title}
                </Link>
              ))
            ) : (
              <p className="mx-panel__empty">No news yet.</p>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
