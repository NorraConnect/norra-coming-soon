import type { AllMessages } from "./messages";

/** Typed message keys so `t("Home.title")` fails at compile time when a key is missing. */
declare module "next-intl" {
  interface AppConfig {
    Locale: "nl";
    Messages: AllMessages;
  }
}
