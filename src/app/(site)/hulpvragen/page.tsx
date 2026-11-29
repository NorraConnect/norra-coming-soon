import type { Metadata } from "next";

import { ComingSoonPage, comingSoonMetadata } from "../_site/coming-soon-page";

/** Page title. */
export function generateMetadata(): Promise<Metadata> {
  return comingSoonMetadata("nearby");
}

/** `/hulpvragen`: not live yet; says what will be possible here once Norra starts. */
export default function NearbyPage() {
  return <ComingSoonPage part="nearby" />;
}
