// @flow

import * as React from 'react';
import {useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {Platform, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useImageFieldList} from 'src/container/transfer/component/shareTranasaction/imageHelper';
import {Util} from 'src/util';
import getTestId from 'src/util/getTestId';
import {AccountViewShot} from '../../../../components/AccountViewShotV2';
import Button from '../../../../components/ButtonV2';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import {SliderModalV2} from '../../../../components/SliderModalV2/sliderModalV2';
import Text from '../../../../components/TextV2';
import {useSharePDFHelper} from 'src/container/transfer/component/shareTranasaction/pdfShareHelper';
import {useShareTextHelper} from 'src/container/transfer/component/shareTranasaction/textShareHelper';
import {useTheme} from 'src/Theme/useTheme';

type TransactionDetailsType = {
  transactionDateAndTime: string,
  consumerName: string,
  transactionRequestType: string,
  referenceNumber: string,
  urpayReference: string,
  message: string,
  MTO: string,
  transactionRequestTypeValue: string,
  referenceNumber: string,
  urpayReference: string,
  message: string,
  transferOption: string,
  deliveryOption: string,
  receivedCurrency: string,
  receivedAmount: string,
  receivedCountryISO: string,
  service: string,
  status?: string,
  sendAmount: string,
  receiver: string,
};
type Props = {
  nextStep: () => {},
  transfastTransaction?: boolean,
  transactionDetails: TransactionDetailsType,
};
export const ShareTransaction: * = React.forwardRef((props: Props, ref): * => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const modalRef = useRef();
  const {bottom} = useSafeAreaInsets();
  const [shareImageFlag, setShareImageFlag] = React.useState(false);

  const open = () => {
    modalRef.current.open('top');
  };

  React.useImperativeHandle(ref, () => ({
    close: close,
    open: open,
  }));

  const close = React.useCallback(() => {
    modalRef.current.close();
  }, []);

  const {topSectionLabel, list, title, logo, topSectionValue} =
    useImageFieldList(
      props.transactionDetails,
      props.transactionDetails?.transactionRequestType ===
        Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER
        ? Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER
        : 'INTERNATIONAL'
    );

  const shareTextValue = useShareTextHelper(props.transactionDetails);
  const pdfClick = useSharePDFHelper(
    props.transactionDetails,
    props.pdfShareData
  );

  const shareTextProp = () => {
    modalRef.current.close();
    props.share();
  };

  const sharePDF = async () => {
    modalRef.current.close();
    await pdfClick();
  };

  const shareText = () => {
    modalRef.current.close();
    Util.Functions.Share(shareTextValue);
  };

  const shareImage = () => {
    modalRef.current.close();
    setShareImageFlag(true);
  };

  const onCaptureImage = React.useCallback((uri: string) => {
    Util.Functions.ShareImage(t('IntTransfer.ShareTrans.Hint'), uri, 'urpay');
    setShareImageFlag(false);
  }, []);

  return (
    <>
      <AccountViewShot
        {...getTestId('AccountViewShot.6d9a3615-13ae-4503-9eae-c7c9c161a52b')}
        onCaptureImage={shareImageFlag ? onCaptureImage : undefined}
        list={list || []}
        withContactNumber={false}
        topSectionSingleValue={true}
        topSectionLabel={topSectionLabel}
        topSectionValue={topSectionValue}
        title={title}
        logo={logo}
      />

      <SliderModalV2
        {...getTestId('SliderModalV2.df7f42cc-2aa3-4e7c-b245-3f003909fb99')}
        ref={modalRef}
        style={{zIndex:1}}
        withPaddingBottom={false}
        bgColor={AppStylesV2.background_light}
        autoCalculateHeight={true}
        panGestureEnabled={false}
        maxHeight={420 + bottom}>
        <View
          {...getTestId('View.60084e7c-c912-401a-9ab5-4a42f9cc2029')}
          style={{
            width: '100%',
            paddingHorizontal: 16,
            paddingTop: 30,
            alignItems: 'center',
            justifyContent: 'space-between',
            flex: 1,
          }}
          >
          <View {...getTestId('View.f89b3993-be29-414d-be60-0d9a6fd37a30')}>
            <Text
              {...getTestId('Text.6f7856b3-5420-4924-ad96-d28f6cc8a0cf')}
              size={24}
              align={'center'}
              weight={500}
              color={AppStylesV2.content_heading}>
              {t('IntTransfer.Share.Title')}
            </Text>
            <PageSpace
              {...getTestId('PageSpace.d9c3cd06-b424-4315-9075-6b40f3b0468e')}
            />
            <Text
              {...getTestId('Text.046fcab9-b090-4792-bca0-7aba1fea5b0f')}
              size={16}
              style={{textAlign: 'center'}}
              weight={400}
              color={AppStylesV2.content_paragraph}>
              {t('IntTransfer.Share.Description')}
            </Text>
          </View>
        </View>
        <View
          {...getTestId('View.943c4c33-51e2-4079-ae9c-f103536476b9')}
          style={{
            width: '100%',
            alignItems: 'center',
            position: 'absolute',
            bottom: Platform.select({
              ios: 32 + bottom,
              android: 70 + bottom,
            }),
            paddingHorizontal: 16,
          }}>
          <Button
            label={t('ShareAsText.Button')}
            action={props.share ? shareTextProp : shareText}
            disabled={false}
            type={'secondary'}
            containerStyle={{width: '100%'}}
          />
          <Button
            style={{marginTop: 16}}
            label={t('ShareAsImage.Button')}
            action={shareImage}
            containerStyle={{width: '100%'}}
            type={'secondary'}
          />
          <Button
            style={{marginTop: 32}}
            label={t('ShareAsPDF.Button')}
            action={sharePDF}
            disabled={false}
            containerStyle={{width: '100%'}}
          />
        </View>
      </SliderModalV2>
    </>
  );
});
