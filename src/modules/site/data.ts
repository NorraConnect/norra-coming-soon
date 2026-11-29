import { basisPoints } from "@/lib/money";
import type { FeeConfig } from "@/modules/payments/types";


/**
 * The facts the website shows, copied from the platform's settings on
 * 29 November 2026 (`service_categories`, `pricing_bands`, `platform_fees`,
 * `app_settings.cancellation_policy`). The platform reads them from its
 * database; this site has none, so change them here when the platform changes.
 */

/** One kind of help as the platform stores it. */
export interface ServiceCategory {
  readonly id: number;
  readonly code: string;
  readonly nameNl: string;
  readonly descriptionNl: string;
  readonly boundaryTextNl: string;
  readonly minProviderAge: number;
  readonly requiresSupportReview: boolean;
}

export const CATEGORIES: readonly ServiceCategory[] = [
  {
    id: 1,
    code: "home_help",
    nameNl: "Hulp in en om het huis",
    descriptionNl: "Huishoudelijke hulp en praktische taken in en om huis. Denk aan: Boodschappen, planten verzorgen, meubels verplaatsen of monteren, afval wegbrengen.",
    boundaryTextNl: "Hulp bij kleine, alledaagse klussen is welkom. Werkzaamheden waarvoor specialistische kennis, gereedschappen of een vakman nodig zijn, zoals elektra, loodgieterswerk of verbouwingen, vallen buiten Norra. Ook gevaarlijke werkzaamheden worden niet aangeboden.\n\nLet op: boodschappen doen kan alleen als de hulpaanbieder niet hoeft te betalen met eigen geld of geld van de hulpvrager. De hulpvrager gaat dus mee, of de hulpaanbieder haalt alleen boodschappen op die al betaald zijn.",
    minProviderAge: 16,
    requiresSupportReview: false
  },
  {
    id: 2,
    code: "companionship",
    nameNl: "Gezelschap",
    descriptionNl: "Gezelschap en ondersteuning tijdens een activiteit of bezigheid. Denk aan: Thee drinken, wandelen, fietsen, spelletjes spelen, voorlezen, samen hobby's doen en gezelschap tijdens een activiteit.",
    boundaryTextNl: "Norra is er voor gezelschap en sociale ondersteuning. Medische zorg, persoonlijke verzorging, professionele begeleiding en toezicht waarbij iemands gezondheid of veiligheid afhankelijk is van de hulpaanbieder, vallen buiten het platform.",
    minProviderAge: 16,
    requiresSupportReview: false
  },
  {
    id: 3,
    code: "outside_support",
    nameNl: "Ondersteuning buitenshuis",
    descriptionNl: "Een extra handje buiten de deur. Denk aan: Meegaan naar de huisarts, het ziekenhuis, de winkel, de gemeente, de apotheek of een sociale activiteit.",
    boundaryTextNl: "Een hulpaanbieder kan meegaan voor gezelschap en praktische ondersteuning. Medische handelingen, het nemen van medische beslissingen en professionele zorgbegeleiding vallen hier niet onder. Vervoer waarbij de hulpaanbieder als chauffeur optreedt, bieden we voorlopig niet aan.",
    minProviderAge: 16,
    requiresSupportReview: false
  },
  {
    id: 4,
    code: "digital_help",
    nameNl: "Digitale hulp",
    descriptionNl: "Alledaagse digitale ondersteuning. Denk aan: Hulp met telefoon, computer, tablet, e-mail, wifi, televisie en videobellen.",
    boundaryTextNl: "Norra helpt bij alledaagse digitale vragen. Hulpaanbieders nemen geen wachtwoorden, pincodes of DigiD-inloggegevens over en voeren geen bankzaken of betalingen uit namens de hulpvrager. Specialistische IT-reparaties en werkzaamheden aan elektrische installaties vallen buiten het platform.",
    minProviderAge: 16,
    requiresSupportReview: false
  },
  {
    id: 5,
    code: "admin_help",
    nameNl: "Administratieve hulp",
    descriptionNl: "Alledaagse hulp bij administratie. Denk aan: Post ordenen, formulieren begrijpen en eenvoudige administratie.",
    boundaryTextNl: "Hulp bij het ordenen van post, begrijpen van brieven en invullen van eenvoudige formulieren is welkom. Financiële beslissingen, belastingadvies, juridisch advies, het beheren van geld en het uitvoeren van betalingen vallen buiten Norra. De hulpvrager houdt zelf de regie over persoonlijke gegevens en beslissingen.",
    minProviderAge: 18,
    requiresSupportReview: false
  },
  {
    id: 6,
    code: "other",
    nameNl: "Andere hulpvraag?",
    descriptionNl: "Voor hulpvragen die niet direct onder een van de andere categorieën vallen. Norra beoordeelt deze hulpvraag eerst en neemt daarna contact met u op.",
    boundaryTextNl: "Staat uw hulpvraag niet tussen de categorieën? Beschrijf dan waarmee u hulp zoekt. Norra is bedoeld voor lichte, niet-medische ondersteuning. Aanvragen voor medische of persoonlijke zorg, financiële dienstverlening, specialistische werkzaamheden of andere risicovolle taken zijn niet toegestaan. Norra kan hulpvragen die buiten deze grenzen vallen weigeren of verwijderen.",
    minProviderAge: 16,
    requiresSupportReview: true
  }
];

/** Usual price per hour (general band). */
export const PRICE_BAND = { minCentsPerHour: 1600, maxCentsPerHour: 2200 } as const;

/** 10% service fee for both sides, plus 21% VAT on that fee. */
export const FEE_CONFIG: FeeConfig = {
  requesterFeeBps: basisPoints(1000),
  providerFeeBps: basisPoints(1000),
  vatBps: basisPoints(2100),
};

/** Full refund up to 24 hours before; under 2 hours the provider gets 50%. */
export const CANCELLATION_POLICY = { fullHours: 24, lateHours: 2, compensationPct: 50 } as const;
