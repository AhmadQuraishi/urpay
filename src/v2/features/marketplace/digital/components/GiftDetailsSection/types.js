// @flow

export type GiftDetailsSectionProps = {
  giftDetails?: {
    receiverPartyId: string,
    receiverPhoneNo: string,
    receiverNameAr: string,
    receiverNameEn: string,
    receiverProfilePicture: string,
    phraseKey: string,
    giftMessage: string,
  },
};

export type KeyValuePair = {
  label?: string,
  value?: string,
  type?: 'text' | 'image',
  amountSize?: number,
};
