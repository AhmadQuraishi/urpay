import {ModalRoutes, PrivateRoutes as PRV_Routes} from 'src/routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import useAvailableTags from 'src/container/beneficiaryManagement/hooks/useAvailableTags';
import {useCallback, useMemo} from 'react';
import languageUtil from 'src/util/languageUtil';
import {Util} from 'src/util';
import {useTranslation} from 'react-i18next';
import {AppStylesV2} from 'src/AppV2.style';
import useBankImageFromCode from 'src/container/beneficiaryManagement/hooks/useBankImageFromCode';
import {useDispatch, useSelector} from 'react-redux';
import {
  getContactsList,
  getUserIsAddressFilled,
} from 'src/redux/redux.selectors';
import {SetIsTabsShowing} from 'src/redux/redux.actions';
import _ from 'lodash';

export const useFrequentBeneficiaryData = (
  contact,
  nationalAddressAlertModalRef,
) => {
  const navigation = useNavigation<any>();
  const AvailableTags = useAvailableTags();
  const {t} = useTranslation();
  const isAddressFilled = useSelector(getUserIsAddressFilled);
  const dispatch = useDispatch();
  const reduxContactList = useSelector(getContactsList);

  const contactType = useMemo(() => {
    if (contact?.isLocal) {
      return AvailableTags.LOCAL;
    } else if (contact?.isUrpay) {
      return AvailableTags.URPAY;
    } else {
      return AvailableTags.INTERNATIONAL;
    }
  }, [
    AvailableTags.INTERNATIONAL,
    AvailableTags.LOCAL,
    AvailableTags.URPAY,
    contact?.isLocal,
    contact?.isUrpay,
  ]);

  const name = useMemo(() => {
    switch (contactType) {
      case AvailableTags.INTERNATIONAL:
      case AvailableTags.LOCAL:
        return contact?.accountHolderName;
      case AvailableTags.URPAY:
        const found = reduxContactList?.find((reduxContact) => {
          return (
            _.takeRight(reduxContact.mobile, 9).join('') ===
            _.takeRight(contact.mobile, 9).join('')
          );
        });
        return (
          found?.fullName ??
          languageUtil.translate({
            en: contact?.fullNameEn,
            ar: contact?.fullNameAr,
          })
        );
    }
  }, [
    AvailableTags.INTERNATIONAL,
    AvailableTags.LOCAL,
    AvailableTags.URPAY,
    contact?.accountHolderName,
    contact?.fullNameAr,
    contact?.fullNameEn,
    contact.mobile,
    contactType,
    reduxContactList,
  ]);

  const label = useMemo(() => {
    switch (contactType) {
      case AvailableTags.INTERNATIONAL:
        // @ts-ignore
        return `${t(Util.Functions.getDeliveryOptionLabel(contact.deliveryOption))} | ${contact.receiverCurrency} |  ${Util.Functions.getCountryNameFromCode(contact.countryCode)}`;
      case AvailableTags.LOCAL:
        return languageUtil.translate({
          en: contact?.bank?.bankNameEn,
          ar: contact?.bank?.bankNameAr,
        });
      case AvailableTags.URPAY:
        return contact?.mobile;
    }
  }, [
    AvailableTags.INTERNATIONAL,
    AvailableTags.LOCAL,
    AvailableTags.URPAY,
    contact?.bank?.bankNameAr,
    contact?.bank?.bankNameEn,
    contact.countryCode,
    contact.deliveryOption,
    contact?.mobile,
    contact.receiverCurrency,
    contactType,
    t,
  ]);

  const contactSelectionHandler = useCallback(() => {
    switch (contactType) {
      case AvailableTags.INTERNATIONAL:
        if (isAddressFilled === false) {
          nationalAddressAlertModalRef.current.open();
        } else {
          dispatch(SetIsTabsShowing(false));
          navigation.navigate(ModalRoutes.REMITTANCE.INTERNATIONAL_TRANSFER, {
            beneficiaryId: contact.beneficiaryId,
          });
        }
        break;
      case AvailableTags.LOCAL:
        Util.Functions.navigation.navigate(
          ModalRoutes.TRANSFERS.SEND_MONEY_LOCAL_PROCESS,
          {
            beneficiaryId: contact.beneficiaryId,
            contact: {
              ...contact,
              bankName: languageUtil.translate({
                en: contact?.bank?.bankNameEn,
                ar: contact?.bank?.bankNameAr,
              }),
            },
          },
        );
        break;
      case AvailableTags.URPAY:
        const formattedContact = {
          isURPay: true,
          fullName: name,
          mobile: contact.mobile,
          formattedMobile: '0' + contact.mobile?.substring(4),
          userImg: contact.userImg,
        };
        navigation.navigate(PRV_Routes.TRANSFERS.SEND_MONEY_URPAY_PROCESS, {
          contact: {...contact, ...formattedContact},
          initialStep: 1,
        });
        break;
    }
  }, [
    AvailableTags.INTERNATIONAL,
    AvailableTags.LOCAL,
    AvailableTags.URPAY,
    contact,
    contactType,
    dispatch,
    isAddressFilled,
    name,
    nationalAddressAlertModalRef,
    navigation,
  ]);

  const bankImageFromCode = useBankImageFromCode();

  const icon = useMemo(() => {
    switch (contactType) {
      case AvailableTags.INTERNATIONAL:
        return {
          type: 'flag',
          name: contact?.countryCode,
          borderColor: AppStylesV2.solid_color_6,
        };
      case AvailableTags.LOCAL:
        return {
          type: 'icon',
          name: bankImageFromCode(contact?.bank?.bankCode),
          borderColor: AppStylesV2.solid_color_6,
        };
      case AvailableTags.URPAY:
        return {
          type: 'icon',
          name: 'URPayLogoCircle',
          borderColor: AppStylesV2.solid_color_6,
        };
    }
  }, [
    AvailableTags.INTERNATIONAL,
    AvailableTags.LOCAL,
    AvailableTags.URPAY,
    bankImageFromCode,
    contact?.bank?.bankCode,
    contact?.countryCode,
    contactType,
  ]);

  return {contactSelectionHandler, label, icon, name};
};
