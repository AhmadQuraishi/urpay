// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Modal, View} from 'react-native';
import {Util} from 'urpay/utils';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {Pages_ScanQR} from '../../components/Pages.scanQR';
import {QRModal} from '../../components/QRModal';
import {TransferProcess} from '../../components/TransferProcess';
import {AppHeader} from '../../components/AppHeader';
import {useNavigation, useRoute} from '@react-navigation/core';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import {PrivateRoutes} from '../../routes/RoutesList';
import API from '../../api';

import {useFocusEffect} from '@react-navigation/native';

type Props = {};
export const Dashboard_Camera = (props: Props): * => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const [showQR, setShowQR] = React.useState(false);
  const [enableQRScanning, setEnableQRScanning] = React.useState(true);
  const [txnDetails, setTxnDetails] = React.useState<null | QRType>(null);
  const isLinkedActivity = useRoute()?.params?.isLinkedActivity;
  React.useEffect(() => {
    // dispatch(SetIsTabsShowing(false));
    // return(()=>{
    //     dispatch(SetIsTabsShowing(true));
    // })
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      setEnableQRScanning(true);
    }, [])
  );

  const showQRToggle = React.useCallback(() => {
    setShowQR(!showQR);
  }, [showQR]);

  /**
   * QR code scanned and we get the code. we are going to stop scanning until we validate the code
   * @type {function(*=): void}
   */
  const QRCodeScanned = async (code) => {
    //read QR DATA
    //close my qr code in case its open
    setShowQR(false);
    setEnableQRScanning(false);
    /// this is for merchant Menu
    const regExpress = /merchant_([0-9]+)/;
    const isMerchant = regExpress.exec(code);
    if (isMerchant?.length > 1) {
      const merchantID = isMerchant[1];
      navigation.navigate('MarketPlaceContainer', {
        screen: PrivateRoutes.FOOD_PICKUP.FOODPICKUPMENULIST,
        params: {branchId: merchantID},
      });
      return;
    }
    const result = Util.Functions.GetDataFromQR(code);
    if (result) {
      setTxnDetails(result);
    } else if (code?.length >= 10) {
      if (isLinkedActivity) {
        try {
          const getSelaQRListResponse = await API.API_Calls.Sela.getSelaQRList({
            limit: 1,
            offset: 0,
            selaQRGuid: code.replace(/\s/g, ''),
          });
          if (getSelaQRListResponse.withError === true) {
            dispatch(
              SetToast(
                API.getErrorMessage(getSelaQRListResponse.errorCode),
                'danger'
              )
            );
            setEnableQRScanning(true);
            return;
          }
          if (getSelaQRListResponse?.count === 0) {
            navigation.navigate(PrivateRoutes.DASHBOARD.ADD_SELA_CARD, {
              item: {selaQRGuid: code.replace(/\s/g, '')},
            });
            return;
          }
          Util.Functions.Alert(
            'added card',
            'this card have been added before do you want to do top up on it ',
            'addedCard',
            'yes',
            'no',
            (id, isSuccess) => {
              if (isSuccess) {
                navigation.navigate(PrivateRoutes.DASHBOARD.TOPUP_SELA_CARD, {
                  item: {selaQRGuid: code.replace(/\s/g, '')},
                });
              }
            }
          );
        } catch (e) {
          console.error(e);
          setEnableQRScanning(true);
        }
      } else if (!isLinkedActivity) {
        navigation.navigate(PrivateRoutes.DASHBOARD.TOPUP_SELA_CARD, {
          item: {selaQRGuid: code.replace(/\s/g, '')},
        });
      }
    } else {
      dispatch(SetToast(t('general.messages.6'), 'warning'));
      setEnableQRScanning(true);
    }
  };

  /**
   * Close transfer pop-up that appear when we scan the QR code
   * @type {function(): void}
   */
  const closeTransferModal = React.useCallback((isSuccess) => {
    setEnableQRScanning(true);
    if (isSuccess === true) {
      setTxnDetails(null);
      navigation.goBack(PrivateRoutes.DASHBOARD.DASHBOARD);
    } else {
      setTxnDetails(null);
    }
  }, []);

  const getQRType = () => {
    if (txnDetails.PointofInitiationMethod === '12') {
      return 'dynamic';
    } else {
      return 'static';
    }
  };

  const goBack = () => {
    setEnableQRScanning(true);
    navigation.goBack();
  };

  return (
    <Pages_ScanQR
      {...getTestId('Pages_ScanQR.7ff173ba-417f-4d1c-820f-fa6d7ab3ba50')}
      style={{flex: 1}}
      showQRCode={showQRToggle}
      scannedQRCode={QRCodeScanned}
      enableQRScanning={enableQRScanning}>
      <AppHeader
        leftIcon={{icon: 'Back', action: goBack}}
        withCurve={false}
        withHeaderIcon={false}
        style={{
          position: 'absolute',
          top: 0,
          backgroundColor: 'transparent',
        }}
        isTransparent={true}
      />
      {showQR && (
        <Modal
          {...getTestId('Modal.59caf5c9-eb9c-4d42-b98f-65b02e1dde99')}
          visible={true}
          transparent={true}>
          <QRModal
            {...getTestId('QRModal.c2bf1c51-4b3e-4362-b0e3-131013e64a91')}
            close={showQRToggle}
          />
        </Modal>
      )}
      {txnDetails !== null && (
        <TransferProcess
          {...getTestId('TransferProcess.fc592739-56df-4ca1-a954-4197af563bd1')}
          transferType={
            txnDetails.to === 'merchant' ? 'toMerchant' : 'toWallet'
          }
          amount={
            txnDetails.PointofInitiationMethod === '12'
              ? parseFloat(txnDetails.transAmount)
              : null
          }
          sendTo={
            txnDetails.to === 'merchant'
              ? txnDetails.additionalData.TerminalLabel
              : txnDetails?.templateContent?.SAQRid
          }
          close={closeTransferModal}
          qrType={txnDetails.to === 'merchant' ? getQRType() : null}
        />
      )}
    </Pages_ScanQR>
  );
};
