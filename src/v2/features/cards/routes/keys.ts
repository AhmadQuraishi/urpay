export const CardsRoutesList = {
  CARDS_LIST: 'Cards',
  ADD_NEW: 'addNewCard',
  BENEFITS: 'CardsBenefits',
  LINKED_SERVICES: 'CardsLinkedServices',
  TRANSACTIONS: 'transaction_cards',
  CARDS_SETTINGS: 'cards_settings',
  CARDS_DASHBOARD: 'CardsDashboard',
  ACTIVATION: {
    OTP: 'CardActivationOTP',
    SUCCESS: 'CardActivationSuccess',
  },
  CARD_INFO: {
    PASSCODE_VERFICATION: 'PasscodeVerfication',
    CONFIRMATION: 'CardInfoConfirmation',
  },
  CARDS: 'cards',
  BRACELET: {
    OPTIONS: 'BraceletIssuanceOptions',
    NFC: 'BraceletIssuanceNFC',
    OTP: 'BraceletIssuanceOTP',
    SET_PIN: 'BraceletIssuanceSetPIN',
    CONFIRM_PIN: 'BraceletIssuanceConfirmPin',
    SUCCESS: 'BraceletIssuanceSuccess',
  },
  REGISTRATION: {
    CONFIRMATION: 'CardIssuanceInRegistration',
    SUCCESS: 'CardIssuanceInRegistrationSuccess',
  },
  ISSUANCE: {
    OPTIONS: 'cardIssuance',
    ADDRESS: 'cardsListAddress',
    CONFIRMATION: 'cardConfirmation',
    SET_PIN: 'cardIssuanceSetPin',
    OTP: 'cardVerificationCode',
    SUCCESS: 'cardThankYouScreen',
    IVR: 'CardIssuanceIVR',
    CONFIRM_PIN: 'cardSetPinConfirmation',
    CONVERT_TO_PHYSICAL: 'ConvertToPhysical',
  },
  SETTINGS: {
    SUCCESS: 'CardsSettingsSuccess',
    ACTIVATE: {
      OTP: 'CardsSettingsActivateCardOTP',
      IVR: 'CardsSettingsActivateCardIVR',
    },
    CHANGE_PIN: {
      NEW_PIN: 'CardsSettingsSetNewPin',
      CONFIRM_PIN: 'CardsSettingsConfirmNewPin',
      CHANGE_PIN: 'CardsSettingsChangePinVerificationCode',
    },
    TERMINATE: {
      TERMINATE_CARD: 'cardsSettingsTerminateCard',
      TERMINATE_CARD_CONFIRMATION: 'cardsSettingsTerminateCardConfirmation',
      TERMINATE_CARD_VerfificationCode:
        'cardsSettingsTerminateCardVerfificationCode',
    },
    REPLACEMENT: {
      REPLACEMENT_CARD: 'cardsSettingsReplacementCard',
      REPLACEMENT_CARD_CONFIRMATION: 'cardsSettingsReplacementCardConfirmation',
      REPLACEMENT_CARD_VerfificationCode:
        'cardsSettingsReplacementCardVerfificationCode',
    },
  },
};
