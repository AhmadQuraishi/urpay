// flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {default as Button, default as ButtonV2} from 'src/components/ButtonV2';
import IconsV2 from 'src/components/IconsV2';
// import InputField from 'src/components/InputFieldsV2/textInput';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import PromoCoupons from 'src/v2/features/marketplace/digital/components/PromoCoupons';
import {SetToast} from 'src/redux/redux.actions';
import API from 'urpay/api';
import PageSpace from 'src/v2/components/molecules/pageSpace';
import Text from 'src/v2/components/atoms/text';

import {RootReducer} from 'src/../App';
import style from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {getScreenHight} from 'urpay/utils/dimensionsUtil';
import {CartType} from 'src/v2/features/marketplace/util/types';

const SLIDER_HEIGHT = getScreenHight() * 0.8;
import {useFocusEffect} from '@react-navigation/core';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import InputField from 'src/v2/components/atoms/inputField';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import {GetDMPInquiryResItemType} from 'src/v2/features/marketplace/api/marketplace.types';

const PromoSection = ({
  onPromoCodeStatusUpdate,
  cartType = CartType.Normal,
  removePromoCodeReq,
}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const promosRef = React.useRef<BottomSheetRef>(null);
  const [promoCodeValue, setPromoCodeValue] = React.useState('');
  const [promoSubmitted, setPromoSubmitted] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState('');
  const [warningMessage, setWarningMessage] = React.useState('');
  const [buttonLoader, setButtonLoader] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState('');
  const [couponsData, setCouponsData] = React.useState([]);
  const [promoRemoved, setPromoRemoved] = React.useState(false);
  const [lastPromoApplied, setLastPromoApplied] = React.useState('');
  React.useEffect(() => {
    if (
      (successMessage || warningMessage || promoRemoved || errorMessage) &&
      onPromoCodeStatusUpdate
    ) {
      onPromoCodeStatusUpdate({
        promoApplied: successMessage && successMessage.length > 0,
        warningMessage,
        promoCodeValue: promoCodeValue,
      });
    }
  }, [
    successMessage,
    warningMessage,
    promoRemoved,
    errorMessage,
    onPromoCodeStatusUpdate,
    promoCodeValue,
  ]);

  useFocusEffect(
    React.useCallback(() => {
      resetPromoCodeStatuses();
      setLastPromoApplied('');
    }, [resetPromoCodeStatuses])
  );

  React.useEffect(() => {
    // fetchCouponsData();
    getCouponsData({cartType: CartType.BuyNow});
  }, []);

  const getCouponsData = async () => {
    try {
      const response = await API.API_Calls.Store.getDMPInquiry({
        status: 'applicable',
        pageSize: 50,
        currentPage: 1,
        buy_now: cartType,
      });
      if (response.withError === true) {
        RootReducer.dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      } else {
        setCouponsData(response?.body?.records);
      }
    } catch (error) {
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(error.errorCode), 'danger')
      );
    }
  };

  const applyPromoCode = (promocode) => {
    if (!promocode || promocode === lastPromoApplied) {
      promosRef.current?.close();
      return;
    }
    setLastPromoApplied(promocode);
    setPromoSubmitted(false);
    resetPromoCodeStatuses();
    setPromoRemoved(false);
    setPromoCodeValue(promocode);
    promosRef.current.close();
    applyPromoCodeApi(promocode).then();
  };
  const applyPromoCodeApi = async (promocode) => {
    try {
      setButtonLoader(true);
      const response = await API.API_Calls.Store.applyPromoCode(
        {
          couponCode: promocode,
        },
        {buy_now: cartType}
      );
      if (response.withError === true) {
        setButtonLoader(false);
        setErrorMessage(API.getErrorMessage(response.errorCode)?.message);
      } else {
        setPromoSubmitted(true);
        setErrorMessage('');
        setSuccessMessage(t('Digitals.Promo.Hint1'));
        setWarningMessage(response?.body?.warning_message);
      }
    } catch (error) {
      // E230923 - 0 value after discount, E230914 - conditional error message e.g. Min 200SAR etc.
      if (error?.errorCode === 'E230923' || error?.errorCode === 'E230914') {
        setErrorMessage(error?.description); // Promo code cannot be applied
      } else {
        setErrorMessage(API.getErrorMessage(error.errorCode)?.message);
      }
    } finally {
      setButtonLoader(false);
    }
  };

  const resetPromoCodeStatuses = React.useCallback(() => {
    setPromoCodeValue('');
    setErrorMessage('');
    setSuccessMessage('');
    setWarningMessage('');
  }, []);

  const removePromoCode = React.useCallback(
    async (isOnPageLoad = false) => {
      resetPromoCodeStatuses();
      try {
        setButtonLoader(true);
        const response = await removePromoCodeReq();
        if (response?.withError === true) {
          setButtonLoader(false);
          RootReducer.dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger')
          );
        } else {
          setPromoSubmitted(false);
          setLastPromoApplied('');
          setPromoRemoved(true);
          resetPromoCodeStatuses();
        }
      } catch (error) {
      } finally {
        setButtonLoader(false);
      }
    },
    [removePromoCodeReq, resetPromoCodeStatuses]
  );

  return (
    <Card onPress={() => promosRef.current.open()}>
      <View
        
        style={styles.sectionLabelContainer}>
        <Text
          
          label={{key: 'neopStore.Checkout.Section2'}}
          textSize={'M'}
          weight={'regular'}
          color={AppStylesV2.content_heading}
        />
        <Icon
          name={'ArrowRight2'}
          width={10}
          height={10}
          fill={AppStylesV2.content_heading}
        />
      </View>
      <InputField
        containerStyle={{
          borderWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
          shadowRadius: 0,
          shadowOffset: {width: 0, height: 0},
        }}
        placeholder={t('TODO:', 'Add Code here')}
        value={promoCodeValue}
        onChange={(value) => setPromoCodeValue(value)}
        endIconName={!promoSubmitted || !promoCodeValue ? 'Edit' : 'cancel'}
      />
      {/* <InputField
        
        // containerStyle={styles.promoField}
        // button={
        //   !promoSubmitted || !promoCodeValue
        //     ? {
        //         label: t('Apply.Button'),
        //         action: () => applyPromoCode(promoCodeValue),
        //         type: 'secondary',
        //         size: 'small',
        //         disabled: promoCodeValue === '',
        //         style: { backgroundColor: AppStylesV2.button_secondary },
        //         fontStyle: { color: AppStylesV2.content_action },
        //       }
        //     : {
        //         label: t('Remove.Button'),
        //         action: () => removePromoCode(),
        //         type: 'cancel',
        //         style: styles.removeButton,
        //       }
        // }
        // loading={buttonLoader}
        // maxLength={255}
        // label={t('FoodPickup.PromoCode.Label')}
        // labelViewStyle={styles.maxWidth}
        // labelAsPlaceHolder={false}
        // name={'PromoCode'}
        value={promoCodeValue}
        // style={styles.promoField}
        onChange={(value) => setPromoCodeValue(value)}
      // type={'text'}
      // removeLabel={true}
      /> */}
      {errorMessage !== '' ? (
        <View
          
          style={styles.messageContainer}>
          <IconsV2
            
            name={'dmpSplit-info-red'}
            width={14}
            height={14}
            fill={AppStylesV2.content_negative}
          />
          <PageSpace
            
            isHorizontal
            size={4}
          />
          <Text
            
            label={t(errorMessage)}
            textSize="XS"
            weight="regular"
            color={AppStylesV2.content_negative}
          />
        </View>
      ) : successMessage !== '' ? (
        <View
          
          style={styles.messageContainer}>
          <IconsV2
            
            name={'dmpSplit-check-green'}
            width={14}
            height={14}
            fill={AppStylesV2.content_positive}
          />
          <PageSpace
            
            isHorizontal
            size={4}
          />
          <Text
            
            label={t('Digitals.Promo.Hint1')}
            textSize="XS"
            weight="regular"
            color={AppStylesV2.content_positive}
          />
        </View>
      ) : null}
      {/* <SliderModalV2
        
        ref={promosRef}
        maxHeight={couponsData.length > 0 ? SLIDER_HEIGHT : 300}
        snapPoint={couponsData.length > 0 ? SLIDER_HEIGHT : 300}
        overlayStyle={styles.overlayStyle}
        headerLineColor={AppStylesV2.border_dark + '4D'}
        headerLineWidth={80}
        headerLineHeight={4}
        style={styles.sliderContent}
        bounces={false}
        withPaddingBottom={false}>
        <View
          
          style={styles.popupContainer}>
          <View >
            <Text
              
              label={t('Digitals.Promos.Title', 'Promo Codes')}
              textSize="XXL"
              weight="medium"
              align="center"
              color={AppStylesV2.content_heading}
              style={styles.popupTitle}
            />
            <Text
              
              label={t(
                'DigitalPro.Codes.Description',
                'Explore our latest active promo codes',
              )}
              textSize="M"
              weight="regular"
              align="center"
              color={AppStylesV2.content_paragraph}
              style={styles.popupSubTitle}
            />
            {couponsData?.length > 0 ? (
              <PromoCoupons
                
                couponsData={couponsData}
                onApplyPromo={(promocode) => applyPromoCode(promocode)}
                onClosePromoPopup={() => promosRef.current.close()}
              />
            ) : (
              <View >
                <Text
                  
                  label={t(
                    'Digitals.NoPromos.Description',
                    'No available promo codes. Stay tuned for the new batch soon.',
                  )}
                  textSize="M"
                  weight="regular"
                  align="center"
                  style={styles.emptyPromosText}
                />
                <ButtonV2
                  
                  size={'large'}
                  type={'primary'}
                  label={t('Close.Button')}
                  action={() => {
                    promosRef.current.close();
                  }}
                />
              </View>
            )}
          </View>
        </View>
      </SliderModalV2> */}
      {/* <BottomSheet
        ref={promosRef}
        maxHeight={SLIDER_HEIGHT}
        snapPoint={SLIDER_HEIGHT}
        overlayStyle={styles.overlayStyle}
        style={styles.sliderContent}> */}
        <PromoCoupons
        ref={promosRef}
          onPromoSelection={(promo: GetDMPInquiryResItemType) => {
            applyPromoCode(promo);
            promosRef.current?.close();
          }}
        />
      {/* </BottomSheet> */}
    </Card>
  );
};

export default PromoSection;
