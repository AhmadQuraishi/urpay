import getTestId from 'urpay/utils/getTestId';
import {SummeryPageWrapper} from '../../../../components/summaryWrapper';
import {KeyboardAvoidingView, Platform, ScrollView, View} from 'react-native';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {Util} from 'urpay/utils';
import Text from '../../../../components/TextV2';
import LabelValueColumn from '../../../../components/LabelValueV2/LabelValueColumn';
import Button from '../../../../components/ButtonV2';
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type {WalletToWalletMultiStepType} from '../WalletToWallet.types';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import API from '../../../../api';
import {useDispatch, useSelector} from 'react-redux';
import i18n from 'i18next';
import {SetToast} from 'urpay/redux/redux.actions';
import {Avatar} from '../../../../components/Avatar';
import {SquircleView} from 'react-native-figma-squircle';
import Icon from '../../../../components/IconsV2';
import {
  getOptimizedContacts,
  getUserMobile,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {usePreloadAd} from 'src/features/Advertisements/hooks/useAdController';
import { PrivateRoutes } from 'src/routes/RoutesList';
import { useTheme } from 'src/Theme/useTheme';

export const W2WConfirmation = () => {

  const {AppStylesV2} = useTheme()
  const multiStepContext: WalletToWalletMultiStepType =
    useContext(MultiStepFlowContext);
  const userMobile = useSelector(getUserMobile);
  const userWallets = useSelector(getUserWallets);
  const optimizedContacts = useSelector(getOptimizedContacts);
  const {t} = useTranslation();
  const dispatch = useDispatch();
    const [notAllowed,setNotAllowed] = useState(false)
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(undefined);
  const [name, setName] = useState(undefined);
  usePreloadAd(PrivateRoutes.TRANSFERS.SEND_MONEY_URPAY);
  useEffect(() => {
    multiStepContext.mergeState({editPurpose: false, editNotes: false});
    setName(
      multiStepContext.selectedContact.fullName ??
      multiStepContext.selectedContact.mobile.replace(/[^0-9]/g, ''),
    );
    setTimeout(async () => {
      if (multiStepContext.selectedContact.isURPay) {
        // setImage(multiStepContext.selectedContact.img);
        try {
          const response =
            await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
              mobile: multiStepContext.selectedContact.mobile,
            });
          if(response.withError){
            Util.Functions.isRateLimitExceeded(response.errorCode) && setNotAllowed(true)
              dispatch(SetToast(API.getErrorMessage(response.errorCode, response), 'danger'));
          }
          else {
            let nameInternal =
              optimizedContacts !== undefined
                ? optimizedContacts[multiStepContext.selectedContact.mobile]
                : undefined;
            if (nameInternal === undefined) {
              nameInternal =
                i18n.language === 'en'
                  ? response.body.name.en
                  : response.body.name.ar;
            }

            setName(nameInternal);
            if (
              response.body.img &&
              multiStepContext.selectedContact.fullName
            ) {
              setImage(response.body.img);
            }
          }
        } catch (e) {
          Util.Functions.isRateLimitExceeded(e.errorCode) && setNotAllowed(true)
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
      }
    });
  }, []);

  const purpose = useMemo(() => {
    return Util.Constants.PURPOSE_OF_TRANSFER.find(
      (v) => v.value === multiStepContext.state.purpose,
    );
  }, [multiStepContext.state.purpose]);
  const [integerPart, fractionalPart] = useMemo(
    () => Util.Functions.MoneyFormat(multiStepContext.state.amount).split('.'),
    [multiStepContext.state.amount],
  );

  const goStepBack = useCallback(() => {
    multiStepContext.setState((p) => ({
      ...p,
      activeStep: p.activeStep - 1,
      editTransfer: false,
    }));
  }, [multiStepContext]);

  const confirm = async () => {
    setLoading(true);
    try {
      const responseOTP = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose: !multiStepContext.selectedContact.isURPay
          ? Util.Constants.OTP_GENERATION_PURPOSE.MONEY_GIFT
          : Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET,
        params: {
          sourceWalletNumber: userWallets?.[0].id,
          targetMobileNumber: multiStepContext.selectedContact.mobile,
          Amount: multiStepContext.state.amount.toString(), // OR AMOUNT
        },
      });
      if (responseOTP.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(responseOTP.errorCode), 'danger'),
        );
        return;
      }
      API.setHeaderData({otpToken: responseOTP.body.OTPToken});
      multiStepContext.mergeState({
        activeStep: 6,
        otpRef: responseOTP.body.OTPReference,
      });
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      {...getTestId('View.ad244e39-6bcd-4c02-99af-683e2635a5c7')}
      style={{height: '100%'}}>
      <SummeryPageWrapper
        {...getTestId(
          'SummeryPageWrapper.ad7c3ef1-8da7-4fdb-8fbb-67d2fff8f515',
        )}
        isScrollable={false}>
        <View {...getTestId('View.bd250838-270b-49ec-b9a1-0cc388d1b290')}>
          <AppHeader
          type='ACTION'
            bgColor={'transparent'}
            statusBarStyle={'light-content'}
            headerText={t('W2W.Confirmation.Header')}
            headerColor={AppStylesV2.content_inverted}
            leftIcon={{
              icon: 'ArrowLeft',
              iconBgColor: AppStylesV2.background_light_10,
              fill: AppStylesV2.content_inverted,
              action: goStepBack,
            }}
            rightIcon={[
              {
                icon: 'Cancel',
                iconBgColor: AppStylesV2.background_light_10,
                fill: AppStylesV2.content_inverted,
                action: multiStepContext.cross,
              },
            ]}
          />
          <View
            {...getTestId('View.197b079d-4239-456d-b35a-66ebd3b12814')}
            style={{
              marginTop: 24,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              direction: 'ltr',
              marginHorizontal: 20,
            }}>
            <Avatar
              type={
                image
                  ? 'img'
                  : multiStepContext.selectedContact.isURPay ||
                    multiStepContext.selectedContact.fullName
                  ? 'text'
                  : 'icon'
              }
              name={
                image
                  ? Util.Functions.GetProfileImageURI(image)
                  : multiStepContext.selectedContact.isURPay ||
                    multiStepContext.selectedContact.fullName
                  ? name
                  : 'mobile'
              }
              size={56}
              bgColor={
                multiStepContext.selectedContact.isURPay ||
                multiStepContext.selectedContact.fullName
                  ? Util.Functions.GetNameBgColor(name)
                  : AppStylesV2.new_color_43
              }
              color={AppStylesV2.content_inverted}
              secondaryIcon={
                multiStepContext.selectedContact.isURPay &&
                multiStepContext.selectedContact.fullName
                  ? {
                      type: 'icon',
                      name: 'URPayLogoCircle',
                      borderColor: AppStylesV2.background_default,
                      height: 16,
                      width: 16,
                    }
                  : undefined
              }
            />

            <Text
              {...getTestId('Text.27cd0efa-a3c5-4ed2-954c-4a3e5e8f1513')}
              style={{marginHorizontal: 8, flex: 1}}
              align={'center'}
              weight={'bold'}
              size={'24'}
              color={AppStylesV2.content_inverted}>
              {name}
            </Text>
            <Avatar
              color={AppStylesV2.content_inverted}
              type={'icon'}
              onPress={() => {
                multiStepContext.mergeState({
                  activeStep: 0,
                  editTransfer: true,
                });
              }}
              bgColor={AppStylesV2.background_light_10}
              name={'edit'}
            />
          </View>
          <View
            {...getTestId('View.24b80f48-78e2-4814-8074-463507b49cfb')}
            style={{
              marginTop: 16,
              paddingHorizontal: 16,
              width: '100%',
            }}>
            <View
              {...getTestId('View.6d8c1393-8b8b-46a8-a19a-baf690e4c039')}
              style={{
                borderTopWidth: 1,
                borderTopColor: AppStylesV2.background_light_20,
              }}
            />
          </View>
          <Text
            {...getTestId('Text.2f5c277c-643e-464b-a520-57c217bd5a6f')}
            align={'center'}
            weight={'bold'}
            size={'12'}
            color={AppStylesV2.background_light_60}
            style={{
              marginTop: 16,
              alignItems: 'center',
            }}>
            {t('Confirmation.Title')}
          </Text>
          <View
            {...getTestId('View.2dd40397-67b4-4955-a4a2-2d922a18f1f5')}
            style={{
              marginTop: 8,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <View
              {...getTestId('View.5e29458e-97ea-4d36-b2a9-4a8ba65a887d')}
              style={{
                flexDirection: 'row',
                alignItems: 'baseline',
              }}>
              <Text
                {...getTestId('Text.13db0053-afdc-4706-9aa0-745b3fd327c0')}
                align={'left'}
                weight={'bold'}
                size={'46'}
                color={AppStylesV2.content_inverted}
                style={{}}>
                  <Text
                  align={'left'}
                  weight={'bold'}
                  size={'36'}
                  color={AppStylesV2.content_inverted}>
                  {t('general.sar')}
                </Text>
                {integerPart}
                <Text
                  {...getTestId('Text.f8950d50-5455-4501-8cf6-5b91fa7f4290')}
                  align={'left'}
                  weight={'bold'}
                  size={'24'}
                  color={AppStylesV2.content_inverted}>
                  {`.${fractionalPart}`}
                </Text>
              </Text>
              <Avatar
                color={AppStylesV2.content_inverted}
                type={'icon'}
                style={{marginStart: 8, alignSelf: 'center'}}
                onPress={() => {
                  multiStepContext.mergeState({
                    activeStep: 1,
                    editTransfer: true,
                  });
                }}
                bgColor={AppStylesV2.background_light_10}
                name={'edit'}
              />
            </View>
          </View>
        </View>
        <ScrollView
          {...getTestId('ScrollView.a50d68e3-61ea-4432-97d6-2704db23984b')}
          contentContainerStyle={{flex: 1}}>
          <View
            {...getTestId('View.82ea5f93-c4e6-437f-8658-c91f9c7f94f5')}
            style={{
              marginVertical: 24,
              marginHorizontal: 16,
              borderRadius: 16,
              padding: 16,
              backgroundColor: AppStylesV2.background_light,
            }}>
            <LabelValueColumn
              {...getTestId(
                'LabelValueColumn.e5e0ba48-fbe4-4005-aff3-239fd8279a88',
              )}
              data={[
                {
                  label: t('W2W.Confirmation.Label1'),
                  value: purpose?.label,
                  rightBtn: {
                    label: t('Edit.Button'),
                    icon: 'Edit',
                    action: () => {
                      multiStepContext.mergeState({
                        activeStep: 3,
                        editTransfer: true,
                      });
                    },
                  },
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t('W2W.Confirmation.Label2'),
                  value: multiStepContext.state.additionalNotes,
                  rightBtn: {
                    label: t('Edit.Button'),
                    icon: 'Edit',
                    action: () => {
                      multiStepContext.mergeState({
                        activeStep: 5,
                        editTransfer: true,
                      });
                    },
                  },
                },
              ]}
            />
          </View>
          {!multiStepContext.selectedContact.isURPay && (
            <SquircleView
              {...getTestId(
                'SquircleView.38b5bd39-29c1-4042-8d2c-6ae1536439de',
              )}
              squircleParams={{
                ...AppStylesV2.squircleParams,
                fillColor: AppStylesV2.background_light,
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 16,
                marginHorizontal: AppStylesV2.page_padding,
              }}>
              <Icon
                {...getTestId('Icon.9f14bb49-b184-415f-89cd-245d0c18eaa8')}
                name={'CircleInfo'}
                fill={AppStylesV2.primary}
                height={15}
                width={15}
                style={{marginTop: 5}}
              />
              <Text
                {...getTestId('Text.676d4b97-0d3d-4933-b21a-3a6c3f136c67')}
                color={AppStylesV2.primary}
                style={{marginStart: 5}}
                weight={'regular'}>
                {t('W2W.Confirmation,Hint')}
              </Text>
            </SquircleView>
          )}

          <KeyboardAvoidingView
            {...getTestId(
              'KeyboardAvoidingView.ed73e8a1-f4aa-4753-898c-d6082a8b00d7',
            )}
            behavior={'padding'}
            keyboardVerticalOffset={Platform.select({
              ios: 0,
              android: 48,
            })}
            style={{
              width: '100%',
              alignItems: 'center',
              flex: 0,
              backgroundColor: AppStylesV2.background_default,
              position: 'absolute',
              bottom: Platform.select({
                ios: 24,
                android: 0,
              }),
              paddingHorizontal: 16,
            }}>
            <Button
              label={t('Confirmation.Button')}
              containerStyle={{width: '100%', marginVertical: 10}}
              action={confirm}
              loading={loading}
              disabled={loading || notAllowed}
            />
          </KeyboardAvoidingView>
        </ScrollView>
      </SummeryPageWrapper>
    </View>
  );
};
