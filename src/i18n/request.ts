import { getRequestConfig } from "next-intl/server";

import { allMessages } from "./messages";

/**
 * next-intl configuration without locale routing: the MVP is Dutch only.
 * `messages/nl.json` and `messages/site/*.json` (see ./messages.ts) hold all UI text.
 */
export default getRequestConfig(() =>
  Promise.resolve({
    locale: "nl",
    timeZone: "Europe/Amsterdam",
    messages: allMessages,
  }),
);
