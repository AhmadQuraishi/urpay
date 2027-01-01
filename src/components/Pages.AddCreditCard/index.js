// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import type {CreditCardDetailsType} from '../../util/types';
import {AppHeader} from '../AppHeaderV2';
import PageContainer from '../PageContainer';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import AddCardScan from 'urpay/container/addMoney/components/AddCardScan';
import {getFirebaseToken} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from 'urpay/routes/RoutesList';
import Env from 'urpay/env';
import axios from 'axios';
import {Vibration} from 'react-native';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
type Props = {
  close: () => void,
  isFirst: boolean,
  onSubmit: (values: CreditCardDetailsType) => void,
};

export const Pages_AddCreditCard = ({isFirst = false, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const firebaseToken = useSelector(getFirebaseToken);
  const cameraRef = React.useRef();
  const [processing, setProcessing] = React.useState(false);
  const detectNumber = React.useRef(0);
  const scannedAlready = React.useRef(false);

  const handleCardScanned = (event) => {
    const nativeData = event.nativeEvent;

    // Extract card details from the native event
    const finalCardNumber = nativeData.cardNumber || '';
    const finalCardHolderName = nativeData.cardholderName || '';
    const expireDate = nativeData.expiryDate || '';

    // Transform into the required format
    const formattedDetails = {
      cardNumber: finalCardNumber,
      cardHolderName: finalCardHolderName,
      expireDate: expireDate,
    };

    console.log('Formatted Card Details:', formattedDetails);

    // Call the onSubmitScanned with formatted details
    onSubmitScanned(formattedDetails);
  };

  const onTextRead = async (d) => {
    if (scannedAlready.current === true) {
      return;
    }
    const regex = /^[0-9\s]*$/;
    const nameRegex = /^[A-Z ]*$/;
    let cardNumber;
    if (d.textBlocks.length > 0) {
      if (detectNumber.current !== d.textBlocks.length) {
        detectNumber.current = d.textBlocks.length;
      } else {
        for (let i = 0; i < d.textBlocks.length; i++) {
          if (
            d.textBlocks[i].value.length > 16 &&
            regex.test(d.textBlocks[i].value)
          ) {
            const element = d.textBlocks[i].value;

            cardNumber = element.replace(/\s+/g, '').trim();
            break;
          }
        }

        if (cardNumber !== undefined) {
          try {
            Util.Functions.LayoutAnimation('easeInEaseOut');
            setProcessing(true);
            scannedAlready.current = true;
            const picture = await cameraRef?.current?.takePictureAsync({
              base64: true,
              quality: 0.5,
            });
            Vibration.vibrate([400]);
            const header = {
              Authorization: 'Bearer ' + firebaseToken,
            };
            const body = {
              requests: [
                {
                  image: {
                    content: picture.base64,
                  },
                  features: [
                    {
                      type: 'TEXT_DETECTION',
                    },
                  ],
                },
              ],
            };

            const results = await axios.post(
              `https://vision.googleapis.com/v1/images:annotate?key=${Env.SCANCARD}`,
              body
            );
            const data =
              results?.data?.responses?.[0]?.textAnnotations?.[0]?.description?.split?.(
                '\n'
              );
            let finalCardNumber, finalCardHolderName, expireDate;
            data?.forEach?.((element) => {
              if (element.length >= 16 && regex.test(element)) {
                finalCardNumber = element.replace(/\s+/g, '').trim();
              } else if (
                nameRegex.test(element) &&
                element.split(' ').length >= 2
              ) {
                finalCardHolderName = element;
              } else if (
                element.split('/').length === 2 &&
                regex.test(element.split('/')[0]) &&
                regex.test(element.split('/')[1])
              ) {
                expireDate = element;
              }
            });
            setProcessing(false);

            onSubmitScanned({
              cardNumber:
                finalCardNumber === undefined ? cardNumber : finalCardNumber,
              cardHolderName:
                finalCardHolderName === undefined ? '' : finalCardHolderName,
              expireDate: expireDate === undefined ? '' : expireDate,
            });
          } catch (e) {
            setProcessing(false);
            console.error('googleapis', e);
          }
        }
      }
    }
  };
  const navigationAction = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.ProfileManageCardsScanned, {
      saveCard: true,
    });
    return;
  };
  const onSubmitScanned = (values) => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    const cardType = Util.Functions.GetCreditCardType(values?.cardNumber);

    if (cardType === false) {
      dispatch(SetToast(t('topUp.messages.5'), 'warning'));
      return Promise.resolve();
    } else {
      navigation.navigate(PrivateRoutes.DASHBOARD.ProfileManageCardsScanned, {
        cardInfo: {
          ...values,
          cardNumber: values?.cardNumber?.match(/.{1,4}/g)?.join(' ') || '',
        },
      });
      scannedAlready.current = false;
      return Promise.resolve();
    }
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.ddb0d69c-3d22-400f-b13e-fbce4cf13857')}
      withPadding={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}>
      <AppHeader
        headerText={t('AddMoney.NewCard.Header')}
        icon={'Card'}
        leftIcon={{icon: 'Back', action: props.close}}
      />
      <AddCardScan
        {...getTestId('AddCardScan.d9022602-244e-4f7d-a55b-c65c002debcd')}
        cameraRef={cameraRef}
        onTextRead={onTextRead} // For Android
        onCardScanned={handleCardScanned} // For iOS
        processing={processing}
        action={navigationAction}
      />
    </PageContainer>
  );
};