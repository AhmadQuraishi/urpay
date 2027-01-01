// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {DeviceEventEmitter, TouchableOpacity, View} from 'react-native';

import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useNavigation} from '@react-navigation/core';
import {ModalRoutes} from 'src/routes/RoutesList';
// import InsufficientBalance from '../cartManagement/components/insufficientBalance';
// import Icon from 'src/components/Icons';
import Text from 'src/components/Text';
// import style from './style';
import {Util} from 'urpay/utils';
import {AppStylesV2} from 'src/AppV2.style';
import {
  getUserAvailableBalance,
  getUserTierDetails,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import InsufficientBalanceModal from 'src/components/InsufficientBalanceModal';

const Payment = (props) => {
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const insufficientBalanceModalRef = React.useRef();
  const [isOrdering, setIsOrdering] = React.useState(false);

  const userWallets = useSelector(getUserWallets);
  const userAvailableBalance = useSelector(getUserAvailableBalance);
  const tierDetails = useSelector(getUserTierDetails);

  const createOrder = async () => {
    setIsOrdering(true);
    if (props.order.totalAmount > userAvailableBalance) {
      insufficientBalanceModalRef.current?.open();
      setIsOrdering(false);

      return;
    }
    try {
      const response = await API.API_Calls.NGO.initiatePaymentNGO({
        sourceWalletNumber: userWallets[0].id,
        orderId: props.orderId,
        orderCurrency: 'SAR',
        merchantBrandNameAr: props.order.merchantNameAr,
        merchantBrandNameEn: props.order.merchantName,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        API.setHeaderData({otpToken: response.body.otpToken});

        navigation.navigate(ModalRoutes.NGO.NGO_OTP, {
          otpReference: response.body.otpReference,
          order: props.order,
          handleNewOrderStatus: props.handleNewOrderStatus,
        });
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsOrdering(false);
    }
  };

  return (
    <>
      <View
        {...getTestId('View.12350583-4373-43f5-8976-647bed1e50fb')}
        style={{}}>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.7adc042d-9526-481f-9890-af12a2b9dae1'
          )}
          onPress={createOrder}
          disabled={props.status !== 'accepted' || isOrdering}
          style={{
            opacity: props.status !== 'accepted' || isOrdering ? 0.5 : 1,
          }}>
          <View
            {...getTestId('View.b29d7da9-2746-4150-a628-9a62add6d26d')}
            style={{
              marginHorizontal: 16,
              height: 50,
              borderRadius: 16,
              backgroundColor: AppStylesV2.primary,
              //flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <View
              {...getTestId('View.79ba96a7-2765-48af-92dd-505e27ec294f')}
              style={{
                flexDirection: 'row',
              }}>
              <Text
                {...getTestId('Text.cb586e3c-895d-42b1-9ee2-7d8d9da84b8d')}
                size={6}
                color={AppStylesV2.content_inverted}>
                {t('foodPickup.cart.pay')}{' '}
              </Text>
              <Text
                {...getTestId('Text.e2760791-479d-4d41-af02-2439ba25ab2f')}
                size={4}
                color={AppStylesV2.content_inverted}>
                {i18n.language === 'en'
                  ? `(${Util.Functions.MoneyFormat(
                      props.order?.totalAmount
                    )} ${t('general.sar')})`
                  : `(${Util.Functions.MoneyFormat(
                      props.order?.totalAmount
                    )} ${t('general.sar')})`}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
      <InsufficientBalanceModal
        {...getTestId(
          'InsufficientBalanceModal.307cbf8a-3ac7-476a-827e-1e221866ee49'
        )}
        modalRef={insufficientBalanceModalRef}
        title={t('general.insufficient')}
        hidePrimaryButton={true}
        onPressAddMoney={() => {
          insufficientBalanceModalRef.current.close();
          setTimeout(() => {
            if (tierDetails.code === 'FAMILY') {
              props?.kidAction();
            } else {
              DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
            }
          }, 500);
        }}
      />
    </>
  );
};

export default Payment;
