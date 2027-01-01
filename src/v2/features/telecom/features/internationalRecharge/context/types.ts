export interface InternationalCountryType {
  label: string;
  value: string;
  mobileMinLength: number;
  mobileMaxLength: number;
  prefix: string;
  countryCode: string;
}

export interface InternationalProviderType {
  providerCode: string;
  providerName: string;
  providerLogos: Array<{ x: string }>;
  countryCode: string;
}

export interface InternationalProductType {
  productCode: string;
  productName: string;
  productDescription: string;
  productType: string;
  productValidity: number;
  productValue: number;
  receiveValue: number;
  receiveCurrency: string;
  benefits: string[];
  providerCode?: string;
}

export interface InternationalContactType {
  name: string;
  mobile: string;
  profilePicture?: string;
}

export interface InternationalExecuteDataType {
  debitAmount: {
    currency: string;
    value: number;
  };
  fees?: Array<{
    category: string;
    feeAmount: {
      currency: string;
      value: number;
    };
    isVisible: string;
    mode: string;
    percentage: number;
    type: string;
    vatAmount: {
      currency: string;
      value: number;
    };
  }>;
}

export interface InternationalRechargeContextType {
  // State
  country: InternationalCountryType | null;
  mobileNumber: string | null;
  provider: InternationalProviderType | null;
  product: InternationalProductType | null;
  products: InternationalProductType[];
  contact: InternationalContactType | null;
  executeData: InternationalExecuteDataType | null;
  isReorder: boolean;

  // Setters
  setCountry: (country: InternationalCountryType | null) => void;
  setMobileNumber: (mobileNumber: string | null) => void;
  setProvider: (provider: InternationalProviderType | null) => void;
  setProduct: (product: InternationalProductType | null) => void;
  setProducts: (products: InternationalProductType[]) => void;
  setContact: (contact: InternationalContactType | null) => void;
  setExecuteData: (executeData: InternationalExecuteDataType | null) => void;
  setIsReorder: (isReorder: boolean) => void;

  // Actions
  resetFlow: () => void;
}

