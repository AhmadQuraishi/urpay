// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {useContext} from 'react';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {TouchableOpacity, View, StyleSheet} from 'react-native';
import Text from '../../components/TextV2';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import API from '../../api';
import {useDispatch, useSelector} from 'react-redux';

import Icon from '../../components/Icons';

import moment from 'moment';
import {AppHeader} from '../../components/AppHeaderV2';
import {useNavigation} from '@react-navigation/native';
import {SummeryPageWrapper} from '../../components/summaryWrapper';
import {AmountCurrency} from '../../components/AmountCurrency';
import ButtonV2 from '../../components/ButtonV2';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const JoodConfirmation = (props) => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const multiStepContext = useContext(MultiStepFlowContext);
  const dispatch = useDispatch();
  const mobile = useSelector(getUserMobile);
  const [submitting, setSubmitting] = React.useState(false);
  const [otpSubmitting, setOtpSubmitting] = React.useState(false);
  const otpRef = React.useRef<string>();

  const label = [
    {
      label: t('Donation.Confirmation.Label1'),
      value: 'urpay Account',
      bold: false,
    },

    {label: 'line', value: '', bold: false},
    {
      label: t('Donation.Confirmation.Label2'),
      value: parseFloat(multiStepContext.feeData.amount),
      type: 'amount',
      bold: true,
      amountBold: true,
    },
  ];

  const onConfirm = async () => {
    let dateFormat = await moment(new Date())
      .format('YYYY-MM-DD hh:mm:ss')
      .toString();
    multiStepContext.setDateTime(dateFormat);
    setOtpSubmitting(true);
    try {
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: mobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.DONATIONS,
        params: {
          AMOUNT: parseFloat(multiStepContext.feeData.amount).toString(),
          DATE_TIME: dateFormat,
        },
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setOtpSubmitting(false);
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      // otpRef.current = response.body.OTPReference;
      multiStepContext.setOtpRef(response.body.OTPReference);
      multiStepContext.setActiveStep(2);
      //open OTP modal
      // otpModalRef.current.open('top');
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setOtpSubmitting(false);
  };

  const goBack = () => {
    multiStepContext.setActiveStep(0);
  };

  return (
    <View
      {...getTestId('View.9d8a68a0-dafd-4220-b4b4-84113b28b2b8')}
      style={{
        height: Util.Functions.GetDeviceDimensions().height,
        backgroundColor: AppStylesV2.background_default,
      }}>
      <SummeryPageWrapper
        {...getTestId(
          'SummeryPageWrapper.2f844eaf-3b70-48bb-9bba-aa49e9c00aa5'
        )}>
        {/*first section the blue section*/}
        <View
          {...getTestId('View.f7c83002-b6f8-4c8f-b899-4041e27e5bf2')}
          style={{height: Util.Functions.GetDeviceDimensions().height * 0.25}}>
          <AppHeader
            type="ACTION"
            headerText={t('Confirmation.Header')}
            leftIcon={{
              icon: 'ArrowLeft',
              action: () => navigation.goBack(),
              fill: AppStylesV2.content_inverted,
              iconBgColor: AppStylesV2.background_light_10,
            }}
            bgColor={'transparent'}
            rightIcon={[
              {
                icon: 'Cancel',
                action: () => navigation.goBack(),
                fill: AppStylesV2.content_inverted,
                iconBgColor: AppStylesV2.background_light_10,
              },
            ]}
            headerColor={AppStylesV2.background_light}
          />
          <View
            {...getTestId('View.855521d3-2271-4811-952d-17965b845081')}
            style={{
              flex: 1,
              marginTop: 32,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text
              {...getTestId('Text.aa8fa886-318a-46d1-acfe-72f90025e3d9')}
              color={AppStylesV2.background_light_60}
              size="12">
              {t('Donations.Confirmation.Title')}
            </Text>
            <View
              {...getTestId('View.e0e0b30d-fa25-4873-8940-21dec35b8839')}
              style={{
                flex: 1,
                marginTop: 8,
                justifyContent: 'flex-start',
                alignItems: 'center',
                flexDirection: 'row',
              }}>
              {/*<Text color={AppStylesV2.content_inverted} size={'46'}>*/}
              {/*  {`${parseFloat(multiStepContext.feeData.amount)} SAR`}*/}
              {/*</Text>*/}
              <AmountCurrency
                {...getTestId(
                  'AmountCurrency.af659b9b-9965-429d-ae88-51ae2540122a'
                )}
                amount={multiStepContext.feeData.amount}
                amountSize={46}
                currency={t('general.sar')}
                amountColor={AppStylesV2.content_inverted}
                currencyColor={AppStylesV2.content_inverted}
                currencySize={30}
                currencyStyle={{marginBottom: 5}}
              />
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.888eafd4-bfa3-4430-a2ad-445bb21a0c09'
                )}
                onPress={goBack}
                style={styles.iconEdit}>
                <Icon
                  {...getTestId('Icon.2a545ada-24ba-43c5-8d8b-293c36e425b9')}
                  name={'Edit'}
                  width={18}
                  height={18}
                  fill={AppStylesV2.content_inverted}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View
          {...getTestId('View.a335680f-118d-4abc-907f-e121e4b071e8')}
          style={{
            height: Util.Functions.GetDeviceDimensions().height * 0.65,
          }}>
          <View
            {...getTestId('View.47d93f25-dd0e-42ba-a901-0557e2e20196')}
            style={{
              paddingHorizontal: 16,
              paddingTop: 30,
              flex: 1,
            }}>
            <Text
              {...getTestId('Text.023c0a26-98de-45f3-a212-3765d24993a7')}
              color={AppStylesV2.content_heading}
              size={'24'}>
              {t('Donations.Confirmation.Section')}
            </Text>
            <View
              {...getTestId('View.51b9edf5-eb42-4971-9033-611c3076451a')}
              style={{
                marginVertical: 24,
                backgroundColor: AppStylesV2.background_light,
                padding: 16,
                borderRadius: 16,
              }}>
              <View
                {...getTestId('View.ec9fb535-177c-4bbe-bdd1-04ba46393508')}
                style={{
                  // borderBottomWidth: 1,
                  paddingBottom: 12,
                }}>
                <Text
                  {...getTestId('Text.cd269a1e-08a7-4a2f-ae45-3383acd5a466')}
                  size="10"
                  color={AppStylesV2.content_paragraph}>
                  {t('Donations.Confirmation.Label1')}
                </Text>
                <Text
                  {...getTestId('Text.aea77b55-b052-4a6f-b615-68f006e058a1')}
                  size="14"
                  color={AppStylesV2.content_heading}>
                  {t('joodEskan.mywallet')}
                </Text>
              </View>
              <View
                {...getTestId('View.855390e4-1e56-4127-8bcb-bf8456c51c02')}
                style={{
                  height: 1,
                  backgroundColor: AppStylesV2.background_dark,
                  opacity: 0.1,
                }}
              />
              <View
                {...getTestId('View.c4257950-4410-4294-9add-b135a9287238')}
                style={{
                  paddingTop: 12,
                }}>
                <Text
                  {...getTestId('Text.4fe1c32b-b1d6-47b2-aa30-3d7a92079da2')}
                  size="10"
                  color={AppStylesV2.content_paragraph}>
                  {t('Donations.Confirmation.Label2')}
                </Text>
                <Text
                  {...getTestId('Text.c7d1ac40-3c7a-4873-8ebe-7d742bdeb084')}
                  size="14"
                  color={AppStylesV2.content_heading}>
                  {multiStepContext.title}
                </Text>
              </View>
            </View>
          </View>
          <View
            {...getTestId('View.b26471d2-c313-4a55-96ff-3407a1c0d4f2')}
            style={{flex: 0.15, width: '100%'}}>
            <ButtonV2
              {...getTestId('ButtonV2.117e4abf-1152-40c1-93f9-ecc8bf66e2e6')}
              label={t('sawaRecharge.confirm')}
              disabled={submitting}
              action={onConfirm}
              size={'large'}
              type={'primary'}
              style={{width: '90%'}}
            />
          </View>
        </View>
      </SummeryPageWrapper>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    iconEdit: {
      width: 35,
      height: 35,
      backgroundColor: AppStylesV2.background_light_10,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 50,
    },
  });
