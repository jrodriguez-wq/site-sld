import { CONTACT_INFO } from "@/config/contact";

const { address } = CONTACT_INFO;

export const getDirectionsUrl = (street: string, city: string) =>
  `https://www.google.com/maps/dir//${encodeURIComponent(`${street}, ${city}`)}`;

/** Principal place of business. Add an office here only with a verified street address. */
export const MAIN_OFFICE = {
  name: "LaBelle office",
  address: address.street,
  city: `${address.city}, ${address.state} ${address.zip}`,
  lat: 26.7616,
  lng: -81.4382,
} as const;
