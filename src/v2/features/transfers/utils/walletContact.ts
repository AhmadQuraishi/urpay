import {BeneficiaryUtils} from '../features/beneficiaries/util/functions';

const sanitizeMobile = (mobile?: string) => {
  if (!mobile) {
    return undefined;
  }

  let digits = mobile.replace(/\D/g, '');

  if (digits.startsWith('966')) {
    digits = digits.slice(3);
  }

  if (digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  if (digits.length > 9) {
    digits = digits.slice(-9);
  }

  return digits.length > 0 ? digits : undefined;
};

export const isWalletContact = (contact: any) =>
  Boolean(contact?.isURPay || contact?.isUrpay);

export const getWalletContactName = (contact: any) => {
  return (
    contact?.fullName ||
    contact?.accountHolderName ||
    contact?.nickName ||
    BeneficiaryUtils.GetFullName(contact?.firstName, contact?.lastName) ||
    contact?.otherWalletNameEn ||
    contact?.otherWalletNameAr ||
    contact?.contactName ||
    contact?.mobile ||
    'URPay contact'
  );
};

export const buildWalletTransferPayload = (contact: any) => {
  const sanitized = sanitizeMobile(contact?.mobile);
  const formattedMobile = sanitized ? `0${sanitized}` : contact?.mobile;

  return {
    contact: {
      ...contact,

      fullName: getWalletContactName(contact),
      formattedMobile,
    },
    initialStep: 1,
  };
};

