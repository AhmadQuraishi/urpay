import {CardIssuanceFeeType, CardIssuanceResType} from '../api/types';
import type {ISSUANCE_TYPE} from 'src/v2/features/cards/util/constants';

export interface EligibilityData {
  cardProduct: string;
  eligibleCount: number;
  disableReason?: string;
  waitingExpiryDate?: string;
}

export type CardIssuanceType =
  (typeof ISSUANCE_TYPE)[keyof typeof ISSUANCE_TYPE];

export interface AddressLineType {
  city: string;
  district: string;
  streetName: string;
  postalCode: string;
  additionalNo: string;
  buildingNo: string;
}

export interface CardsContextType {
  // Card data
  currentCard: any | null;
  cardsDetails: any | null;
  addressLine: AddressLineType | null;
  issuanceType: string;
  braceletColor?: {label: string; value: string};
  sourcePage?: string | null;
  onRefresh: () => void;
  vpan?: string | null;
  feeDetails: CardIssuanceFeeType | null;
  requestUUID: string | null;
  otpRequestID: string | null;
  confirmPin: string | null;
  canViewCardDetails: boolean;
  securityInfo: any | null;
  // Actions
  setCurrentCard: (card: any | null) => void;
  setCardsDetails: (cardsDetails: any | null) => void;
  setCards: (cards: any) => void;
  setAddressLine: (addressLine: AddressLineType | null) => void;
  setSourcePage: (page: string) => void;
  setFeeDetails: (feeDetails: CardIssuanceFeeType) => void;
  setRequestUUID: (requestUUID: string) => void;
  setVpan: (vpan: string) => void;
  setOnRefresh: (onRefresh: () => void) => void;
  setOtpRequestID: (otpRequestID: string) => void;
  // Card selection data for navigation
  selectedCardType?: 'PHYSICAL' | 'DIGITAL';
  onSuccess: () => void;
  setOnSuccess: (onSuccess: () => void) => void;
  // Setters for navigation data
  setSelectedCardType: (type: 'PHYSICAL' | 'DIGITAL') => void;
  setIssuanceType: (type: CardIssuanceType) => void;
  setBraceletColor: (config: {value: string; label: string}) => void;
  setConfirmPin: (confirmPin: string) => void;
  // Card details function
  getCardDetails: (vPan: string) => Promise<void>;
  setCanViewCardDetails: (canViewCardDetails: boolean) => void;
  setSecurityInfo: (securityInfo: any) => void;
}
