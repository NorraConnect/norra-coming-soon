import type { ReactNode } from "react";

import { PublicFrame } from "../_chrome/public-frame";

/** The website pages: header and footer of the public website. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return <PublicFrame>{children}</PublicFrame>;
}
