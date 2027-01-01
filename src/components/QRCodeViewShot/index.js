import getTestId from 'urpay/utils/getTestId';
import { Image, View } from 'react-native';
import React from 'react';
import ViewShot from 'react-native-view-shot';
import Text from '../../components/TextV2';
import { style } from './style';
import { PageSpace } from '../PageSpace/pageSpace';
import QRCode from '../QRCodeV2';
import IconsV2 from '../IconsV2';
import { useTranslation } from 'react-i18next';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import type { ViewStyle } from 'react-native/Libraries/StyleSheet/StyleSheet';
import { Util } from 'urpay/utils/index';
import Images from '../images';
import { AmountCurrency } from '../AmountCurrency';

type Props = {
  userName: string,
  qrData: any,
  onCaptureImage?: (uri: string) => void,
  urpayIconContainerStyle?: ViewStyle,
  pieceSize?: number,
  containerStyle?: ViewStyle,
  delay?: number,
  pageTitle?: string,
  containerStyle?: any,
  qrContainerStyle?: ViewStyle,
  headerLogoStyle?: any,
  urpayLogoTextStyle?: any,
  titleStyle?: any,
  nameStyle?: any,
  pieceSize?: number,
  type: string,
  iban?: string,
  bankName?: string,
  additionFields?: () => void,
  bottomHint?: string,
  logoPositionX: number,
  logoPositionY: number,
  amount: string,
  expDate: string,
  cornerRadius?: number,
  innerCornerRadius?: number,
  pieceBorderRadius?: number,
  topSpace?: number,
};
const QRCodeViewShot = ({
  delay = 500,
  isBEImage = false,
  ...props
}: Props) => {
  const styles = useStyle(style);
  const { AppStylesV2 } = useTheme();
  const viewRef = React.useRef(null);
  const { t } = useTranslation();

  React.useEffect(() => {
    setTimeout(async () => {
      if (viewRef.current && props?.onCaptureImage) {
        try {
          const uri = await viewRef.current.capture();
          props.onCaptureImage?.(uri);
        } catch (err) {
          console.error('onCaptureImage', err);
        }
      }
    }, delay);
  }, [props?.onCaptureImage, delay]);

  function generateRandomInteger() {
    const lowCeil = Math.ceil(10000);
    const highFloor = Math.floor(100000000);
    const randomFloat = lowCeil + Math.random() * (highFloor - lowCeil);
    return Math.floor(randomFloat);
  }
  const captureOptions = {
    fileName: `urpay-${generateRandomInteger()}-qrcode`,
    format: 'jpg',
    quality: 0.9,
  };

  return (
    <ViewShot
      {...getTestId('ViewShot.2506f613-02b0-4888-9ddb-a522cafc0767')}
      ref={viewRef}
      style={[styles.container, props?.containerStyle]}
      options={captureOptions}
    >
      <View
        {...getTestId('View.e49d6acd-9e8e-46g7-8b49-4c1376a2afde')}
        style={{ paddingHorizontal: 32 }}
      >
        {props?.pageTitle && (
          <Text
            size={24}
            weight={'bold'}
            align={'center'}
            color={AppStylesV2.content_inverted}
            style={[{ marginBottom: 60 }, props?.titleStyle]}
          >
            {props?.pageTitle}
          </Text>
        )}
        <View
          {...getTestId('View.debcff072-4a96-432c-ccgb-f0d0374b52e4')}
          style={[styles.ticketTopContainer, props?.qrContainerStyle]}
        >
          <Images
            {...getTestId('Image.d8811cbd-cc1f-4740-be46-7479f811bc78')}
            name={'urpay'}
            style={[styles.imgStyle, props?.headerLogoStyle]}
          />
          {!props?.additionFields && (
            <PageSpace
              {...getTestId('PageSpace.937700c5-fd18-498f-bae2-38c0402658ff')}
              size={props?.topSpace || 45}
              isHorizontal={false}
            />
          )}

          <Text
            size={18}
            align={'center'}
            weight={'bold'}
            numberOfLines={2}
            style={[styles.userName, props?.nameStyle]}
          >
            {props?.userName}
          </Text>
          {props?.type === Util.Constants.QR_CODE_TYPES.ACCOUNT_DETAILS && (
            <View style={styles.accountDetailsContainer}>
              <DataBox
                label={t('MoneyRE.AccountDetails.Label1')}
                value={props?.bankName || '--'}
                styles={styles}
                AppStylesV2={AppStylesV2}
              />
              <LineSeparator styles={styles} />
              <DataBox
                label={t('MoneyRE.AccountDetails.Label2')}
                value={props?.iban || '--'}
                styles={styles}
                AppStylesV2={AppStylesV2}
              />
              <LineSeparator styles={styles} />
            </View>
          )}
          {props?.additionFields && (
            <View style={styles.screenPadding}>
              {props.additionFields()}
              <PageSpace size={32} />
            </View>
          )}
          {props?.type === Util.Constants.QR_CODE_TYPES.REQUEST_MONEY && (
            <View style={styles.moneyAmountBox}>
              <AmountCurrency
                amount={props?.amount}
                amountSize={22}
                currency={t('general.sar')}
                currencySize={11}
                amountColor={AppStylesV2.solid_color_23}
                currencyColor={AppStylesV2.solid_color_23}
              />
            </View>
          )}
          {isBEImage ? (
            <Image
              source={{ uri: `data:image/png;base64,${props?.qrData}` }}
              style={styles.qrImageContainer}
              // resizeMode="contain"
            />
          ) : (
            <QRCode
              {...getTestId('QRCode.a78d4d4b-1c13-45dd-bb4f-ca69565827fe')}
              containerStyle={styles.qrContainer}
              data={props?.qrData}
              pieceSize={props?.pieceSize || 6.5}
              logoPositionX={props?.logoPositionX}
              logoPositionY={props?.logoPositionY}
              cornerRadius={props?.cornerRadius}
              innerCornerRadius={props?.innerCornerRadius}
              pieceBorderRadius={props?.pieceBorderRadius}
            />
          )}
          {props?.type === 'RequestMoney' && (
            <Text
              size={10}
              align={'center'}
              color={AppStylesV2.content_paragraph}
              style={styles.reqDescription}
            >
              {t('MoneyReq.TheCode.Hint')} {props?.expDate}
            </Text>
          )}
        </View>
        {props?.bottomHint && (
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <PageSpace size={45} />
            <Text
              size={11}
              color={AppStylesV2.content_inverted}
              align={'center'}
            >
              {props?.bottomHint}
            </Text>
          </View>
        )}
        <View style={props.urpayIconContainerStyle}>
          <IconsV2
            {...getTestId('IconsV2.a78d4d4b-1c13-45dd-bb4f-ca69565827fe')}
            name={'UrpayLogo'}
            width={120}
            height={88}
            fill={AppStylesV2.background_light}
            style={[styles.urPaLogo, props?.urpayLogoTextStyle]}
          />
        </View>
      </View>
    </ViewShot>
  );
};

export default QRCodeViewShot;
const LineSeparator = ({ styles }) => {
  return (
    <View
      {...getTestId('View.a7552xdd-e408-4862-b6b2-725c3258c752')}
      style={styles.separator}
    />
  );
};

const DataBox = ({ isBEImage = false, ...props }) => {
  const { label, value, styles, AppStylesV2 } = props;
  return (
    <View
      style={styles.databox}
      {...getTestId('View.a7552xdd-e408-48982-b6b2-725c3258c752')}
    >
      <View
        style={styles.databoxInner}
        {...getTestId('View.a7552xdd-e408-4800-b6b2-725c3258c752')}
      >
        {label && (
          <Text
            {...getTestId('Text.a7552xdd-e408-4862-b6b2-725c3258c752')}
            color={AppStylesV2.content_paragraph}
            size={10}
            style={styles.dataKey}
          >
            {label}
          </Text>
        )}
        <Text
          {...getTestId('Text.a7552xdd-e498-4862-b6b2-725xf3258c72')}
          size={14}
          color={AppStylesV2.content_heading}
          style={[styles.dataVal, props?.labelStyle]}
        >
          {value || '---'}
        </Text>
      </View>
    </View>
  );
};
