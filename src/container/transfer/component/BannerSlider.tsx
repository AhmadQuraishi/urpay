import getTestId from 'urpay/utils/getTestId';
import {StyleSheet, View} from 'react-native';
import React, {useCallback, useContext, useEffect} from 'react';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {useTranslation} from 'react-i18next';
import Button from 'src/components/ButtonV2';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {getScaleSize} from 'src/util/dimensionsUtil';
import IconsV2 from 'src/components/IconsV2';
import languageUtil from 'src/util/languageUtil';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {MultiStepFlowContext} from '../../../components/MultiStepFlow/multiStepFlow';

const BannerSlider = (props) => {
  const {t} = useTranslation();
  const modalRef = props?.modalRef;
  const {AppStylesV2} = useTheme();
  const [cashBackResponse, setCashBackResponse] = React.useState();
  const multiStepContext = useContext(MultiStepFlowContext);

  useEffect(() => {
    (async function () {
      const response = await API.API_Calls.Transfers.getCashbackListInquiry(
        props?.mto
          ? [props?.mto]
          : [
              Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
              Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER,
              Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_CASH,
              Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_ACCOUNT_DEPOSIT,
              Util.Constants.TRANSACTION_REQUEST_TYPES.H2H_WALLET_TRANSFER,
              Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER,
              Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT,
              Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER,
            ].join('|')
      );
      if (!response.withError) {
        setCashBackResponse(response.body);
      }
    })();
  }, [multiStepContext?.values?.beneficiaryDetails]);

  const mtoTransformed = useCallback(
    (v) =>
      v
        ?.map((tr) =>
          t('general.transactionRequestType.' + tr.transactionRequestType)
        )
        .join(languageUtil.isRTL() ? '، ' : ', '),
    [t]
  );

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.80aaa242-85fa-4d73-ac16-3e51459e138d')}
      scrollEnabled={false}
      ref={modalRef}
      headerLineWidth={80}
      headerLineColor={AppStylesV2.modal_knob_color}
      bgColor={AppStylesV2?.background_default}
      headerLineStyle={{height: 4, borderRadius: 100}}
      maxHeight={getScaleSize(375)}
      snapPoint={getScaleSize(375)}
      onClose={modalRef?.current?.close()}>
      <View
        {...getTestId('View.9e8b4465-117d-48b9-bc07-1d9e136bea77')}
        style={styles.container}>
        <View
          {...getTestId('View.f1f38481-9fec-48e7-8868-8e9f153a3920')}
          style={styles.textContainer}>
          <Text
            {...getTestId('Text.5d8a991c-dbf1-4209-9ce9-94f71b9f322e')}
            size={'24'}
            weight={'regular'}
            color={AppStylesV2.content_heading}
            style={{}}
            align={'center'}>
            {t(`${props?.data?.custom_click?.title_key}`)}
          </Text>
          <View style={styles.textIconContainer}>
            <IconsV2
              name={'Gift-Orange'}
              width={20}
              height={20}
              fill={AppStylesV2.content_warning}
            />
            <Text
              {...getTestId('Text.6a101862-a3da-4c35-a4f0-f7c28d21099c')}
              size={'16'}
              weight={'light'}
              color={AppStylesV2.content_paragraph}>
              {t(`${props?.data?.custom_click?.description_key}`)}
            </Text>
          </View>

          <Text
            {...getTestId('Text.6a101862-a3da-4c35-a4f0-f7c28d21099c')}
            size={'16'}
            weight={'light'}
            color={AppStylesV2.content_paragraph}
            style={{marginTop: 16}}
            align={'left'}>
            <Text
              weight={'bold'}
              size={'16'}
              color={AppStylesV2.content_warning}>
              •
            </Text>
            {t(`${mtoTransformed(cashBackResponse?.cashbacks)}`)}
          </Text>
        </View>
        <View
          {...getTestId('View.00e4130b-67ff-45de-9f8f-248d4202f232')}
          style={styles.bottomButton}>
          <Button
            style={{marginVertical: 12}}
            label={'Done'}
            action={modalRef?.current?.close}
          />
        </View>
      </View>
    </SliderModalV2>
  );
};

export default BannerSlider;

const styles = StyleSheet.create({
  container: {
    height: 375 - 16,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    marginBottom: 16,
    alignSelf: 'center',
  },
  bottomButton: {
    position: 'absolute',
    width: '100%',
    bottom: 0,
  },
  textContainer: {width: '100%', marginBottom: 96},
  textIconContainer: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 8,
  },
});
