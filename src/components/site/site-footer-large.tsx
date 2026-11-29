import Link from "next/link";

import { MailIcon, PhoneIcon } from "@/components/icons";

import { BandEdge } from "./blocks";

/** One column of the website footer. */
export interface FooterColumn {
  readonly title: string;
  readonly links: readonly { readonly href: string; readonly label: string }[];
}

/**
 * The website footer (norra-design W1): wordmark and tagline with the phone
 * number and e-mail address, three link columns, the documents and "Norra is
 * een pilot in regio Oss." Deep violet; column titles in light lavender.
 */
export function SiteFooterLarge({
  tagline,
  call,
  email,
  columns,
  documents,
  documentsLabel,
  pilot,
}: {
  tagline: string;
  call: { readonly href: string; readonly number: string };
  email: string;
  columns: readonly FooterColumn[];
  documents: readonly { readonly href: string; readonly label: string }[];
  documentsLabel: string;
  pilot: string;
}) {
  return (
    <footer
      className="on-dark relative bg-[var(--band-bg)] text-white [--band-bg:var(--violet-deep)] [&_a:not(.btn)]:text-white"
      data-print="hide"
    >
      <BandEdge shape="arc" />
      <div className="relative mx-auto flex w-full max-w-page flex-col gap-10 page-gutter py-12 lg:px-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-2 lg:col-span-1">
            <p className="font-wordmark text-[1.778rem] leading-none font-bold tracking-[-0.04em]">
              norra
            </p>
            <p>{tagline}</p>
            <a
              href={call.href}
              className="inline-flex min-h-12 items-center gap-2 font-semibold underline underline-offset-4"
            >
              <PhoneIcon size={20} />
              {call.number}
            </a>
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-12 items-center gap-2 underline underline-offset-4"
            >
              <MailIcon size={20} />
              {email}
            </a>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-1">
              <p className="font-bold text-lilac">{column.title}</p>
              <ul className="flex flex-col">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      prefetch={false}
                      className="inline-flex min-h-12 items-center underline underline-offset-4"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-col gap-3 border-t border-white/25 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label={documentsLabel}>
            <ul className="flex flex-wrap gap-x-6">
              {documents.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="inline-flex min-h-12 items-center text-sm underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-sm">{pilot}</p>
        </div>
      </div>
    </footer>
  );
}
