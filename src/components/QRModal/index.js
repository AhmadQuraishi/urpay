// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import styles from './style';
import {Util} from 'urpay/utils';
import Text from '../Text';
import Icon from '../IconsV2';

import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import {AppHeader} from '../AppHeader';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import AppContext from 'urpay/utils/AppContext';

type Props = {
  close: () => void,
  qrString: string,
  userName: string,
  message: string,
  base64Image?: string,
};
export const QRModal = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const {t, i18n} = useTranslation();
  const {width, height} = Util.Functions.GetDeviceDimensions();
  const userMobile = useSelector(getUserMobile);
  const insets = useSafeAreaInsets();
  const [qrCode, setQrCode] = React.useState(null);
  const [qrCodeComp, setQRCodeComp] = React.useState<{
    qr: string,
    userName: string,
  }>(null);
  React.useEffect(() => {
    if (props.qrString) {
      setQrCode(props.qrString);
    } else {
      getMyQRCode().then();
    }
  }, []);

  const getMyQRCode = async () => {
    const walletID = AppContext.get(
      Util.Constants.ASYNC_STORAGE_KEYS.WALLET_ID,
      true
    );
    let userName = AppContext.get(Util.Constants.ASYNC_STORAGE_KEYS.NAME, true);
    console.log(userName);
    userName = JSON.parse(userName);
    userName = i18n.language === 'ar' ? userName.ar : userName.en;
    const qr = Util.Functions.GenerateQRCodeDATA({
      to: 'consumer',
      storeLabel: '---------',
      TerminalLabel: '--------',
      tranVATamount: '0.00',
      dynamic: false,
      SAQRid: walletID,
      fixedFee: 0,
      ver: '010000',
      InstanceID: '01',
      dateAndTime: 'B20200122T09000120210122T090001',
      CategoryCode: '----',
      transAmount: 0,
      merchantName: '------',
      merchantCity: '-----',
      crc: 6304,
      mobileNo: userMobile,
    });
    setQRCodeComp({qr: qr, userName: userName});
  };
  return (
    <View
      {...getTestId('View.93de2570-f51f-4822-95b6-43bfbef5a969')}
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        height: height,
        width: width,
        backgroundColor: AppStylesV2.background_action,
      }}>
      <AppHeader
        style={{position: 'absolute', top: 0, left: 0, zIndex: 100}}
        withGradiant={false}>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.1b4ab2a9-aa7a-45d8-bc70-4b42d47f09d9'
          )}
          style={style.sideNavIconContainer}
          onPress={props.close}>
          <Icon
            {...getTestId('Icon.2efcbc3e-2903-46d4-bf57-eedc7f1535e7')}
            name={'Cancel'}
            width={15}
            height={15}
            fill={AppStylesV2.button_primary}
          />
        </TouchableOpacity>
      </AppHeader>
      <View
        {...getTestId('View.e7e34c8f-6359-4156-b690-dbc9f1bd89f1')}
        style={style.bodyContainer}>
        <View
          {...getTestId('View.6376348d-5f90-42cd-8962-59ad14e8aab5')}
          style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Icon
            {...getTestId('Icon.fc23dc4a-df14-4b09-b1fb-eed99bbb8bce')}
            name={'UrPayLogo'}
            width={120}
            height={118}
            fill={AppStylesV2.content_inverted}
            style={{paddingBottom: 250}}
          />
          {qrCodeComp !== null && (
            <QRCode
              {...getTestId('QRCode.a14fe87a-6707-4bb1-9ef8-f86e7b3c915f')}
              style={{
                marginTop: 90,
                borderColor: AppStylesV2.content_inverted,
                borderWidth: 11,
              }}
              value={qrCodeComp.qr}
              size={height * 0.25}
            />
          )}
        </View>
      </View>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.5ac7e60a-b150-4e8e-b953-561a626f0980')}
        style={style.footerContainer}
        onPress={props.close}>
        <View
          {...getTestId('View.101be671-14e8-4b65-8327-6c7f926481ea')}
          style={style.footerBarcodeSection}>
          <View
            {...getTestId('View.cca0bc7d-c965-4427-b1cb-877241648968')}
            style={{alignItems: 'center', marginBottom: insets.bottom || 34}}>
            <Icon
              {...getTestId('Icon.87a80b89-590f-4a06-a755-71bcc27e951e')}
              name={'CardScanner'}
              width={21}
              height={21}
              fill={AppStylesV2.primary}
              style={style.showQRCodeIcon}
            />
            <Text
              {...getTestId('Text.1b8b6dc0-c01f-4f3b-b04f-fb0cb2b24039')}
              size={3}
              weight="light"
              color={AppStylesV2.primary}
              style={style.showQRCodeLabel}>
              {t('general.scanQRCode')}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};
