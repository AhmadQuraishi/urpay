import {LabelTranslationType} from 'src/v2/components/atoms/text';

export interface ICountryItem {
  code: string;
  name: string;
  name_en: string;
  name_ar: string;
  /** ISO 2-letter country code used for flag rendering */
  icon: string;
  /** Raw ISO code from the API (may be 2 or 3 letters) */
  countryIsoCode?: string;
  /** Alias kept for HOI Bills / telecom compatibility */
  countryCode?: string;
  /** Dialling prefix, e.g. "966" */
  prefix?: string;
  /** ISO3 value used as a unique identifier in some features */
  value?: string;
  /** Display label (may be localised at the call-site) */
  label?: string;
}

export interface ICountrySelectionBaseProps {
  title?: LabelTranslationType;
  subtitle?: LabelTranslationType;
  countries: ICountryItem[];
  withSearch?: boolean;
  onCountrySelect: (country: ICountryItem) => void;
  searchPlaceholder?: string;
}
