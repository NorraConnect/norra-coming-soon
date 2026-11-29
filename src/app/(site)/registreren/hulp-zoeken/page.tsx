import type { Metadata } from "next";

import { ComingSoonPage, comingSoonMetadata } from "../../_site/coming-soon-page";

/** Page title. */
export function generateMetadata(): Promise<Metadata> {
  return comingSoonMetadata("findHelp");
}

/** `/registreren/hulp-zoeken`: not live yet; says what will be possible here once Norra starts. */
export default function FindHelpPage() {
  return <ComingSoonPage part="findHelp" />;
}
