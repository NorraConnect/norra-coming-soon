import messages from "@messages/nl.json";
import about from "@messages/site/about.json";
import askHelp from "@messages/site/askHelp.json";
import comingSoon from "@messages/site/comingSoon.json";
import contact from "@messages/site/contact.json";
import costs from "@messages/site/costs.json";
import faq from "@messages/site/faq.json";
import home from "@messages/site/home.json";
import howItWorks from "@messages/site/howItWorks.json";
import kinds from "@messages/site/kinds.json";
import legal from "@messages/site/legal.json";
import offerHelp from "@messages/site/offerHelp.json";
import safety from "@messages/site/safety.json";
import shared from "@messages/site/shared.json";

/**
 * All UI texts: `messages/nl.json` (the app) plus the public website, one file
 * per page in `messages/site/` under the namespace `Site` (ADR-025). The
 * website copy is long and changes on its own rhythm; separate files keep
 * nl.json readable. The writing guide and its test cover both.
 */
export const allMessages = {
  ...messages,
  Site: {
    shared,
    home,
    howItWorks,
    askHelp,
    offerHelp,
    safety,
    costs,
    kinds,
    about,
    faq,
    contact,
    legal,
    comingSoon,
  },
};

export type AllMessages = typeof allMessages;
