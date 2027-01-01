//@flow
import {Linking, Platform} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import {parsePhoneNumber, parsePhoneNumberFromString} from 'libphonenumber-js';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {Util} from 'src/util';

import {RootReducer} from '../../../../../App';
import {UNSUPPORTED_ESIM_DEVISES} from './constants';
import type {CountryItem} from 'src/util/types.remote-config';

class Utils {
  #CountriesHash: {[string]: CountryItem};
  GetTransactions = async ({
    limit,
    offset,
    transactionRequestType,
  }: {
    limit: number,
    offset: number,
    transactionRequestType: any,
  }): any => {
    try {
      const response = await API.API_Calls.SawaRechargeV2.getReorderTransactions({
        limit,
        offset,
        transactionRequestType,
      });
      if (response.withError) {
        throw response;
      }
      return response.body;
    } catch (e) {
      console.error({GetTransactionsError: e, message: e?.message});
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(e.errorCode, e), 'danger')
      );
      return e;
    }
  };

  GetTelecomTransactions = async ({
    limit,
    offset,
  }: {
    limit: number,
    offset: number,
  }): any => {
    try {
      const {UserWallets} = RootReducer.getState() || {};
      const response = await API.API_Calls.HoiV2.getTelecomTransactionsList({
        limit: limit,
        offset: offset,
        walletNumber: UserWallets[0]?.id,
      });
      if (response.withError) {
        throw response;
      }
      return response?.body;
    } catch (e) {
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(e.errorCode, e), 'danger')
      );
      return e;
    } finally {
      Util.Functions.LayoutAnimation('easeInEaseOut');
    }
  };

  GetTransactionDetails = async ({
    productCode,
    transactionRequestType,
    value,
  }: any): any => {
    try {
      const response = await API.API_Calls.SawaRechargeV2.getReorderDetails({
        priceWithVat: value,
        productCode,
        transactionRequestType,
      });
      if (response.withError) {
        throw response;
      }
      return response.body;
    } catch (e) {
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(e.errorCode, e), 'danger')
      );
      return e;
    } finally {
      Util.Functions.LayoutAnimation('easeInEaseOut');
    }
  };
  GetOrderStatues = async ({transactionReferenceId}: any): any => {
    try {
      const response = await API.API_Calls.HoiV2.getOrderedeSIMList({
        orderReference: transactionReferenceId,
      });

      if (response.withError) {
        throw response;
      }

      const {countryCode = [], countryName = []} = response?.body?.data || {};
      const countryMapping =
        Array.isArray(countryCode) && Array.isArray(countryName)
          ? countryCode.map((code, index) => ({
              code,
              name: countryName[index] || 'Unknown',
            }))
          : [];

      return {
        ...response.body.data,
        countryMapping,
      };
    } catch (e) {
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(e.errorCode, e), 'danger')
      );
      return e;
    } finally {
      Util.Functions.LayoutAnimation('easeInEaseOut');
    }
  };

  GetHasCountryCode(phoneNumber: string): any {
    const normalizedNumber = phoneNumber.replace(/[\s-]/g, '');
    const parsedNumber = parsePhoneNumberFromString(normalizedNumber);

    return parsedNumber && parsedNumber.countryCallingCode !== undefined;
  }

  GetSplitContactNumber(mobile: string): string {
    const phoneNumber = parsePhoneNumber(mobile);
    return phoneNumber || mobile;
  }

  FindContactByMobile(contacts: any[], fullNumber: string): any {
    const normalize = (mobile: string = '') =>
      mobile.replace(/[\s-]/g, '').replace(/^\+/, '');
    const target = normalize(fullNumber);
    if (!target) return null;
    return contacts?.find((c) => normalize(c.mobile) === target) || null;
  }

  GetSeparatedMobile(verifiedMobile: string): string {
    const hasCode = this.GetHasCountryCode(verifiedMobile);
    if (hasCode) {
      verifiedMobile = this.GetSplitContactNumber(verifiedMobile);
    }
    return verifiedMobile;
  }

  HandleESIMActivation = async ({cardData}: any) => {
    const iosLink = `https://esimsetup.apple.com/esim_qrcode_provisioning?carddata=${cardData}`;
    if (Platform.OS === 'ios') {
      if (await Linking.canOpenURL(iosLink)) {
        console.log(iosLink, 'iosLink');
        await Linking.openURL(iosLink)
          .then(async () => {
            console.log('success');
          })
          .catch(() => {});
      }
    } else if (Platform.OS === 'android') {
      Linking.openURL('android.settings.DATA_ROAMING_SETTINGS');
    }
  };

  CheckEsimSupport = (): boolean => {
    if (Platform.OS === 'ios') {
      return !TelecomUtils.IsIOSEsimSupported();
    }
    return false;
  };

  IsIOSEsimSupported = (): boolean => {
    const model = DeviceInfo.getModel();
    const brand = DeviceInfo.getBrand();
    return UNSUPPORTED_ESIM_DEVISES[brand]?.includes(model) || false;
  };
}

const TelecomUtils: any = new Utils();

export default TelecomUtils;
