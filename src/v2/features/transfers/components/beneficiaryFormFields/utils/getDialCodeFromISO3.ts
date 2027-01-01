/**
 * Converts an ISO3 country code (e.g. "ARG") to the phone dialing code (e.g. "54").
 */
import CountriesISO from 'country-iso-3-to-2';
import {allCountries} from 'country-telephone-data';

export const getDialCodeFromISO3 = (iso3: string): string | undefined => {
  const iso2 = CountriesISO(iso3)?.toLowerCase();
  if (!iso2) return undefined;
  const country = allCountries.find((c: any) => c.iso2 === iso2);
  return country?.dialCode;
};
