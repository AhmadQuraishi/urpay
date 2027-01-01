//@flow
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {DeviceEventEmitter, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';

import {Util} from 'urpay/utils';
import {
  getUserAvailableBalance,
  getUserTierDetails,
} from 'urpay/redux/redux.selectors';

import PageContainer from '../PageContainer';
import Icon from '../IconsV2';
import Text from '../TextV2';
import Button from '../ButtonV2';
import {SliderModalV2} from '../SliderModalV2/sliderModalV2';
import styles from './style';
import {useTheme} from 'src/Theme/useTheme';
import {RequestMoney} from 'src/components/kidRequestMoney/requestMoney';
import {useRef} from 'react';
import {AmountCurrency} from '../AmountCurrency';

type Props = {
  onPressAddMoney?: () => any,
  onPressEditAmount?: () => any,
  maxHeight?: number,
  title?: string,
  description?: string,
  iconName?: string,
  iconFill?: string,
  modalRef: any,
  primartButtonTitle?: string,
  secondaryButtonTitle?: string,
  hidePrimaryButton?: boolean,
  hideSecondaryButton?: boolean,
  isKid?: boolean,
  kidAction?: () => any,
  onOverlayPress?: () => any,
};

const InsufficientBalanceModal = (props: Props): React.Node => {
  const {
    title,
    description,
    iconName,
    iconFill,
    modalRef,
    maxHeight,
    primartButtonTitle,
    secondaryButtonTitle,
    hidePrimaryButton = false,
    hideSecondaryButton = false,
    isKid,
  } = props || {};

  const requestMoneyRef = useRef<any>();

  const {AppStylesV2} = useTheme();
  const availableBalance = useSelector(getUserAvailableBalance) ?? 0;
  const tierDetails = useSelector(getUserTierDetails);

  const isUserKid = tierDetails?.code === 'FAMILY' || isKid;

  const {t} = useTranslation();

  const onPressEdit = () => {
    if (typeof props.onPressEditAmount === 'function') {
      props.onPressEditAmount();
    } else {
      modalRef.current.close();
    }
  };

  const onPressAddMoney = () => {
    if (isUserKid && props.kidAction) {
      modalRef.current?.close();
      props.kidAction();
    } else if (typeof props.onPressAddMoney === 'function') {
      props.onPressAddMoney();
    } else {
      modalRef.current?.close();
      if (isUserKid) {
        requestMoneyRef.current?.open('top');
      } else {
        DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
      }
    }
  };

  return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.ffeaabb9-aefb-4a01-87a7-c09881cf8cc1')}
        scrollEnabled={false}
        maxHeight={maxHeight || 460}
        ref={modalRef}
        headerLineWidth={80}
        onOverlayPress={props?.onOverlayPress}
        headerLineStyle={{height: 4, borderRadius: 100}}>
        <PageContainer
          {...getTestId('PageContainer.3e1ae39b-bd3c-439c-ae02-9fde937a64cf')}
          withBottomPadding={false}
          withScroll={false}
          style={{backgroundColor: AppStylesV2.background_default}}>
          <Icon
            {...getTestId('Icon.a3eeadac-35d1-41a9-9eb0-8f79e091a551')}
            name={iconName || 'InsufficientBalanceV2'}
            width={80}
            height={80}
            style={styles.icon}
            fill={iconFill ?? AppStylesV2.content_action}
          />
          <View
            {...getTestId('View.ade4d522-294b-4ec1-878f-98223df5a61f')}
            style={styles.textContainer}>
            <Text
              {...getTestId('Text.7c4ebcab-b533-4904-8dcf-5b3faf6204f0')}
              size={24}
              weight={'regular'}
              align={'center'}
              color={AppStylesV2.content_heading}
              style={styles.title}>
              {title || t('Telecom.NoBalance.Title')}
            </Text>
            {description ? (
              <Text
                {...getTestId('Text.622e593d-a821-4c74-ae98-c6d52cc8a29c')}
                size={16}
                align={'center'}
                color={AppStylesV2.content_paragraph}>
                {description}
              </Text>
            ) : (
              <View>
                <View style={styles.description}>
                  <View style={{flexDirection: 'row'}}>
                    <Text
                      {...getTestId(
                        'Text.622e593d-a821-4c74-ae98-c6d52cc8a29c'
                      )}
                      size={16}
                      weight={'light'}
                      align={'center'}
                      color={AppStylesV2.content_paragraph}>
                      {t('Telecom.NoBalance.Description1')}
                    </Text>
                    <AmountCurrency
                      currencyColor={AppStylesV2.content_paragraph}
                      amountColor={AppStylesV2.content_paragraph}
                      key={`AmountCurrency.1`}
                      index={`index_1`}
                      currency={t('general.sar')}
                      amount={availableBalance}
                      currencyStyle={{marginBottom: 2}}
                      amountSize={'16'}
                      currencySize={'12'}
                    />
                  </View>
                </View>
                <Text
                  {...getTestId('Text.622e593d-a821-4c74-ae98-c6d52cc8a29c')}
                  size={16}
                  weight={'light'}
                  align={'center'}
                  color={AppStylesV2.content_paragraph}>
                  {`${isUserKid ? t('Kid.NoBalance.Description3') : t('Telecom.NoBalance.Description3')}`}
                </Text>
              </View>
            )}
          </View>
          {!hidePrimaryButton && (
            <Button
              label={primartButtonTitle || t('No.SecondaryButton')}
              action={onPressEdit}
              type={'secondary'}
            />
          )}
          {!hideSecondaryButton && (
            <Button
              label={
                secondaryButtonTitle || isUserKid
                  ? t('RequestMoneyFromParent.Button')
                  : t('AddMoneyNow.Button')
              }
              action={onPressAddMoney}
              containerStyle={styles.button}
            />
          )}
        </PageContainer>
      </SliderModalV2>
      {isUserKid && (
        <RequestMoney
          {...getTestId('RequestMoney.2c614ff7-e6fc-45e7-8bfb-c2a1336f03ed')}
          ref={requestMoneyRef}
        />
      )}
    </>
  );
};

export default InsufficientBalanceModal;
