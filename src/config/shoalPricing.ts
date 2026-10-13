/**
 * SHOAL PRICING CONFIG
 * ---------------------------------------------------------------
 * This is the ONLY place to edit Shoal's offerings.
 * Change `price` strings, feature bullets, names or order freely —
 * the /shoal page renders straight from this array.
 */
export type ShoalService = {
  id: string;
  name: string;
  price: string;
};

export const SHOAL_SERVICES: ShoalService[] = [
  {
    id: "surface",
    name: "Surface",
    price: "Starting at $150",
  },
  {
    id: "systems",
    name: "Systems",
    price: "Starting at $450",
  },
  {
    id: "automation",
    name: "Automation",
    price: "Starting at $900",
  },
  {
    id: "custom",
    name: "Custom",
    price: "Contact for pricing",
  },
];

/** Maintenance policy shown in the banner on /shoal. */
export const MAINTENANCE_NOTE =
  "Ongoing maintenance is included for the first 3 months after deployment. After that, maintenance continues as a paid monthly service.";
