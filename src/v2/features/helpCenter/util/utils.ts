import { t } from 'i18next';
import { Util } from 'urpay/utils';
import languageUtil from 'urpay/utils/languageUtil';
import {
  BENEFICIARIES_TYPE,
  CARD_STATUS,
  SERVICE_CATEGORIES,
  SERVICES_IDS,
  TICKET_CLASSIFICATION_CODES,
  TICKET_STATUS,
} from './constants';
import i18n from 'src/i18next/i18n';
import moment from 'moment';
import { Platform, Linking } from 'react-native';

export const getBankImageFromCode = (code) => {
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

export const getContactLabel = ({ item, type }) => {
  switch (type) {
    case BENEFICIARIES_TYPE.INTERNATIONAL:
      return `${t(
        Util.Functions.getDeliveryOptionLabel(item.deliveryOption)
      )} | ${item.receiverCurrency} | ${Util.Functions.getCountryNameFromCode(
        item.countryCode
      )}`;
    case BENEFICIARIES_TYPE.LOCAL:
      return languageUtil.translate({
        en: item?.bank?.bankNameEn,
        ar: item?.bank?.bankNameAr,
      });
    case BENEFICIARIES_TYPE.URPAY:
      return item.mobile;
  }
};

export const getCardStatues = (cardStatus, AppStylesV2) => {
  if (
    cardStatus === CARD_STATUS.PENDING_ACTIVATION ||
    cardStatus === CARD_STATUS.PENDING_ISSUANCE
  ) {
    return {
      label: i18n.t('Cards.MadaDigital.Hint'),
      color: AppStylesV2.content_negative,
    };
  } else if (cardStatus === CARD_STATUS.PREMIUM_DEACTIVATED) {
    return {
      label: i18n.t('Deactivated.Status'),
      color: AppStylesV2.content_inverted,
    };
  } else if (cardStatus === CARD_STATUS.PIN_TRIES_EXCEEDED) {
    return {
      label: i18n.t('Blocked.Status'),
      color: AppStylesV2.content_negative,
    };
  } else {
    return {
      label: i18n.t('cards.activate'),
      color: AppStylesV2.new_color_38,
    };
  }
};

export const timeFormatter = (dateString) => {
  const dateArr = dateString?.split(' ');
  try {
    const date = dateArr[1]?.split(':');
    return date[0] + ':' + date[1];
  } catch (e) {
    return dateArr?.[1] || '';
  }
};

export const displayCategory = (serviceCateogry) => {
  try {
    if (serviceCateogry === SERVICE_CATEGORIES.INTERNATIONAL_TRANSFER) {
      return i18n.t('Help.InternationalTransfer');
    } else if (serviceCateogry === SERVICE_CATEGORIES.LOCAL_TRANSFER) {
      return i18n.t('Help.LocalTransfer');
    } else if (serviceCateogry === SERVICE_CATEGORIES.WALLET_MANAGEMENT) {
      return i18n.t('Help.WalletManagment');
    } else if (serviceCateogry === SERVICE_CATEGORIES.WALLET_MANAGEMENT_2) {
      return i18n.t('Help.WalletManagment');
    } else if (serviceCateogry === SERVICE_CATEGORIES.DATA_MANAGEMENT) {
      return i18n.t('HelpSupport.CategoryS.Option5');
    } else {
      return i18n.t('Help.Cards');
    }
  } catch (e) {
    return serviceCateogry;
  }
};

export const dateFormatter = (dateString) => {
  const dateArr = dateString?.split(' ');
  try {
    return moment(dateArr[0], 'MM/DD/YYYY').locale('en').format('DD.MM.YYYY');
  } catch (e) {
    return dateArr?.[0] || '';
  }
};

export const callPhoneNumber = (number) => {
  const phoneNumber =
    Platform.OS === 'ios' ? `telprompt:${number}` : `tel:${number}`;
  Linking.openURL(phoneNumber);
};

export const mapIconAndColorsToCategory = (categories) => {
  return categories?.map((cat) => {
    switch (cat.id) {
      case SERVICES_IDS.CARDS:
        cat.icon = 'cards';
        cat.color = 'new_color_23';
        break;
      case SERVICES_IDS.WALLET_MANAGEMENT:
        cat.icon = 'wallet';
        cat.color = 'primary';
        break;
      case SERVICES_IDS.INTERNATIONAL_TRANSFER:
        cat.icon = 'international1';
        cat.color = 'secondary_yellow';
        break;
      case SERVICES_IDS.LOCAL_TRANSFER:
        cat.icon = 'localTransfer';
        cat.color = 'neutrals_500';
        break;
      case SERVICES_IDS.URPAYSTORE:
        cat.icon = 'StoreLightActive';
        cat.color = 'secondary_purple';
        break;
      case SERVICES_IDS.DATA_MANAGEMENT:
        cat.icon = 'info';
        cat.color = 'secondary_green';
        break;
    }
    return cat;
  });
};

export const getDataManagementActions = () => {
  return [
    {
      label: i18n.t('Profile&Sett.TellMore.Option1'),
      value: TICKET_CLASSIFICATION_CODES.DATA_MANAGEMENT.DATA_ACCESS_REQUEST,
    },
    {
      label: i18n.t('Profile&Sett.TellMore.Option2'),
      value: TICKET_CLASSIFICATION_CODES.DATA_MANAGEMENT.DATA_UPDATE_REQUEST,
    },
    {
      label: i18n.t('Profile&Sett.TellMore.Option3'),
      value: TICKET_CLASSIFICATION_CODES.DATA_MANAGEMENT.DATA_DELETION_REQUEST,
    },
  ];
};

export const getFAQsFilterTags = (categories) => {
  // tabs used to filter FAQs like the FAQs screen
  const tabs = [
    { id: 'all', text: t('AllFAQa.Tab1') },
    {
      id: '5feaf4f01a99270017921e96',
      text: languageUtil.translate(
        categories?.find(
          (category) => category.id === SERVICES_IDS.WALLET_MANAGEMENT
        )?.title
      ),
    },
    {
      id: '5feb11a11a99270017921eba',
      text: languageUtil.translate(
        categories?.find(
          (category) => category.id === SERVICES_IDS.LOCAL_TRANSFER
        )?.title
      ),
    },
    {
      id: '5fec4af02c806b00175ee0c3',
      text: languageUtil.translate(
        categories?.find((category) => category.id === SERVICES_IDS.CARDS)
          ?.title
      ),
    },
    {
      id: '5feb11a11a99270017921eba',
      text: languageUtil.translate(
        categories?.find(
          (category) => category.id === SERVICES_IDS.INTERNATIONAL_TRANSFER
        )?.title
      ),
    },
  ];

  return tabs;
};

export const getTicketStatusLabelKey = (status: string) => {
  switch (status) {
    case TICKET_STATUS.Created:
      return 'Created.Status';
    case TICKET_STATUS.Processing:
      return 'Processing.Status';
    case TICKET_STATUS.Cancelled:
      return 'Canceled.Status';
    case TICKET_STATUS.Resolved:
      return 'Resolved.Status';
    default:
      return status;
  }
};
