import i18n from 'src/i18next/i18n';
import {Util} from 'src/util';

// the cardsList is not used in the cards dashboard, we are using the firebaseCardList instead
export const cardsList = {
  '0001': {
    icon: 'VisaLogoCard',
    labelDigital: 'Cards.PlatinumDigital.Type',
    labelPhysical: 'Cards.PlatinumPhysical.Type',
  },
  '0003': {
    icon: 'MadaLogoCard',
    labelDigital: 'Cards.MadaDigital.Type',
    labelPhysical: 'Cards.MadaPhysical.Type',
  },
  '0004': {
    icon: 'VisaLogoCard',
    labelDigital: 'Cards.SignatureDigital.Type',
    labelPhysical: 'Cards.SignaturePhysical.Type',
  },
  '0005': {
    icon: 'VisaLogoCard',
    labelDigital: 'Cards.AlahliDigital.Type',
    labelPhysical: 'Cards.AlahliPhysical.Type',
  },
};


export const CARD_CODE = {
  AL_AHLI: '0005',
  MADA: '0003',
  MADA_STA: '0003',
  SIGNATURE: '0004',
  PLATINUM: '0001',
  BRACELET: '0009',
};

export const CARD_STATUS = {
  NORMAL: '00',
  PIN_TRIES_EXCEEDED: '01',
  NOT_YET_ISSUED: '02',
  CARD_EXPIRED: '03',
  LOST: '04',
  STOLEN: '05',
  CUSTOMER_CLOSE: '06',
  BANK_CANCELLED: '07',
  FRAUD: '08',
  DAMAGED: '09',
  PENDING_ISSUANCE: '20',
  CARD_EXTRACTED: '21',
  EXTRACTION_FAILED: '22',
  FAILED_PRINTING_BULK: '23',
  FAILED_PRINTING_INST: '24',
  PENDING_ACTIVATION: '30',
  SAFE_BLOCK: '50',
  TEMPORARY_BLOCK: '51',
  PREMIUM_DEACTIVATED: '54',
};

export const ISSUANCE_TYPE = {
  PRINT: 'PRINT_PHYSICAL_COPY',
  ISSUANCE: 'NEW_CARD',
  NEW_BRACELET: 'NEW_BRACELET',
  LINK_BRACELET: 'LINK_BRACELET',
  NFC_ACTIVATION: 'NFC_ACTIVATION',
  REGISTRATION: 'REGISTRATION',
};

export const CARD_TYPE = {
  PHYSICAL: 'PHYSICAL',
  DIGITAL: 'DIGITAL',
};

export class Constants {
  CARD_CODE = CARD_CODE;

  CARD_TYPE = CARD_TYPE;

  CARD_STATUS = CARD_STATUS;
}
