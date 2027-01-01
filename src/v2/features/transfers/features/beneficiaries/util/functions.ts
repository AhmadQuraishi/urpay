import i18n from 'i18next';
import moment from 'moment';
import {AppStylesV2} from 'src/AppV2.style';
import {getAppStyle} from 'src/Theme/util';
import {Util} from 'urpay/utils';
import {isDateField, getDateFormatFromField} from 'src/v2/features/transfers/components/beneficiaryFormFields/utils';
import type {BeneficiaryField} from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';

export class BeneficiaryFunctions {
  
  FormatDateFieldValue(field: BeneficiaryField, rawValue: unknown): unknown {
    if (!isDateField(field.dataType) || rawValue === undefined || rawValue === null) {
      return rawValue;
    }
    const parsed = moment.parseZone(rawValue as any);
    return parsed.isValid() ? parsed.format(getDateFormatFromField(field)) : rawValue;
  }

  GetPrefixCode(
    firstName?: string,
    lastName?: string,
    fullName?: string
  ): string {
    if (firstName || lastName) {
      const firstInitial = firstName?.trim()?.charAt(0)?.toUpperCase() || '';
      const lastInitial = lastName?.trim()?.charAt(0)?.toUpperCase() || '';
      const result = (firstInitial + lastInitial).trim();
      return result.length > 0 ? result : '?';
    }

    if (fullName) {
      const parts = fullName.trim().split(' ');
      const initials = parts
        .slice(0, 2)
        .map((p) => p.charAt(0).toUpperCase())
        .join('');
      return initials || '?';
    }

    return '?';
  }

  GetFullName(firstName?: string, lastName?: string): string {
    if (!firstName && !lastName) {
      return i18n.t('Common.Unknown');
    }
    return [firstName, lastName].filter(Boolean).join(' ');
  }

  badgeIconName(
    item: any,
    getBankImageFromCode: (code: string) => string | undefined
  ) {
    if (!item) {
      return undefined;
    }

    if (item.isURPay) {
      return 'UrpayBadge';
    }

    if (item.bank?.bankCode) {
      const bankImage = getBankImageFromCode(item.bank.bankCode);
      if (bankImage && typeof bankImage === 'string') {
        return bankImage;
      }
      return 'GenericBankIcon';
    }

    return undefined;
  }

  groupByLetter = (list: any[]) => {
    if (!Array.isArray(list)) {
      return [];
    }

    const letterGroups: Record<string, any[]> = {};
    const nonURPay: any[] = [];

    list.forEach((item) => {
      if (item?.isURPay === false) {
        nonURPay.push(item);
      } else {
        const letter = item?.firstName?.charAt(0)?.toUpperCase() || '#';
        if (!letterGroups[letter]) {
          letterGroups[letter] = [];
        }
        letterGroups[letter].push(item);
      }
    });

    const groupedSections = Object.keys(letterGroups)
      .sort()
      .map((letter) => ({
        title: letter,
        data: letterGroups[letter],
      }));

    if (nonURPay.length > 0) {
      groupedSections.push({
        title: i18n.t('neopRemitt.Beneficiaries.NonUrpay'),
        data: nonURPay,
      });
    }

    return groupedSections;
  };

  getStatusColor = (status: string): string => {
    const AppStyles = getAppStyle() ?? AppStylesV2;
    switch (status) {
      case 'PENDING':
      case 'UNDERREVIEW':
        return AppStyles.content_negative;
      case 'ACTIVE':
        return AppStyles.content_positive;
      case 'INACTIVE':
      case 'BLOCKED':
        return AppStyles.content_negative;
      default:
        return AppStyles.content_accent;
    }
  };

  getMtoIconName = (mto: string): string => {
    if (!mto) {
      return '';
    }

    const {TRANSFER_OPTIONS} = Util.Constants;
    const normalized = mto.toLowerCase();
    switch (normalized) {
      case TRANSFER_OPTIONS.MONEYGRAM.toLowerCase():
        return TRANSFER_OPTIONS.MONEYGRAM;
      case TRANSFER_OPTIONS.H2H.toLowerCase():
        return TRANSFER_OPTIONS.H2H;
      case TRANSFER_OPTIONS.TRANSFAST.toLowerCase():
        return TRANSFER_OPTIONS.TRANSFAST.toLowerCase();
      case TRANSFER_OPTIONS.WU.toLowerCase():
      case 'WU':
      case 'wu':
        return 'WU';
      default:
        return mto;
    }
  };

  getBankImageFromCode = (code) => {
  switch (code) {
    case 'NCBKSAJE':
      return 'banksAlahli';
    case 'ALBISARI':
      return 'banksAlbilad';
    case 'BSFRSARI':
      return 'banksAlfaranci';
    case 'INMASARI':
      return 'banksAlinma';
    case 'BJAZSAJE':
      return 'banksAljazirah';
    case 'RJHISARI':
      return 'banksAlrajhi';
    case 'ARNBSARI':
      return 'banksANB';
    case 'RIBLSARI':
      return 'banksRiyadBank';
    case 'SABBSARI':
      return 'banksSAB';
    case 'SIBCSARI':
      return 'banksSaib';
    default:
      return 'cross';
  }
};

}



export const BeneficiaryUtils = new BeneficiaryFunctions();
