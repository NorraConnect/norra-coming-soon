import Link from "next/link";

import type { CallNorra, NavItem } from "./nav-items";

/** One column of links in the footer. */
export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavItem[];
}

/** The dark blue footer: contact details, three columns of links and the documents. */
export function SiteFooter({
  tagline,
  call,
  email,
  columns,
  documents,
  documentsLabel,
  pilot,
}: {
  tagline: string;
  call: CallNorra;
  email: string;
  columns: readonly FooterColumn[];
  documents: readonly NavItem[];
  documentsLabel: string;
  pilot: string;
}) {
  return (
    <footer className="on-navy" data-print="hide">
      <div className="wrap site-footer">
        <div className="footer-grid">
          <div className="flow gap-2.5">
            <p className="text-[40px] leading-none font-semibold tracking-[-0.04em]">norra</p>
            <p>{tagline}</p>
            <a href={call.href} className="pt-2 text-[24px] font-semibold no-underline">
              {call.number}
            </a>
            <a href={`mailto:${email}`} className="self-start">
              {email}
            </a>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-[24px] leading-tight tracking-[-0.01em] laptop:text-[25px]">
                {column.title}
              </h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} prefetch={false}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>{pilot}</p>
          <nav aria-label={documentsLabel}>
            <ul>
              {documents.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} prefetch={false}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
