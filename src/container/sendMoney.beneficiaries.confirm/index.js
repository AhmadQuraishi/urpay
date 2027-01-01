
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {ScrollView, View} from 'react-native';
import styles from './style';
import {useDispatch, useSelector} from 'react-redux';
import {DetailsScreen_Item} from './item';
import {useTranslation} from 'react-i18next';
import PageContainer from '../../components/PageContainer';
import {CircleIconView} from '../../components/CircleIconView';
import {AppHeader} from '../../components/AppHeader';
import {GradientContainer} from '../../components/GradientContainer';
import Button from '../../components/ButtonV2';
import Text from '../../components/Text';
import {PrivateRoutes} from '../../routes/RoutesList';
import type {BeneficiaryDataTobeSharedType} from '../sendMoney.beneficiaries.create/local.otherBanks';
import {Loader} from '../../components/Loader';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  route: {
    params: {
      type: 'local' | 'moneygram',
      pageTitle: string,
      profileShowingName: string,
      profileShowingLetters: string,
      details: {label: string, value: string}[],
      dataToSend: BeneficiaryDataTobeSharedType,
    },
  },
};
export const Beneficiaries_SendMoney_Confirm = (props: Props): * => {

  const { AppStylesV2 } = useTheme()
  const style = useStyle(styles)
  const {t} = useTranslation();

  const userMobile = useSelector(getUserMobile);

  const dispatch = useDispatch();
  const params = props.route.params;
  const [loading, setLoader] = React.useState(false);

  React.useEffect(() => {}, []);

  const goBack = () => {
    props.navigation.goBack();
  };

  const onConfirm = async () => {
    //navigate to otp
    try {
      setLoader(true);
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
      });
      setLoader(false);
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      props.navigation.push(
        PrivateRoutes.DASHBOARD.SEND_MONEY_ADD_BENEFICIARY_CONFIRM_OTP,
        {
          type: props.route.params.type,
          otpRef: response.body.OTPReference,
          data: props.route.params.dataToSend,
        },
      );
    } catch (e) {
      setLoader(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  return (
    <>
      <PageContainer
{...getTestId('PageContainer.14035f21-9bb2-40c3-a351-d148105158fb')}
 withPadding={false}>
        <GradientContainer

{...getTestId('GradientContainer.c6c371aa-fda5-49d7-89a9-0781a45991c4')}
          colors={AppStylesV2.gradiant_color_1}
          style={{paddingBottom: 40}}>
          <AppHeader
            leftIcon={{icon: 'Back', action: goBack}}
            headerText={params.pageTitle}
            style={{backgroundColor: 'transparent'}}
          />
          <View
{...getTestId('View.017311a2-f80b-4088-923c-7efcc7126ef9')}
 style={style.profileHeaderContainer}>
            <CircleIconView

{...getTestId('CircleIconView.56261b02-d609-40f2-bec0-900dc25cfda9')}
              style={{marginBottom: 10}}
              icon={{color: AppStylesV2.content_inverted}}
              bg={Util.Functions.GetNameBgColor(params.profileShowingLetters)}
              type={'text'}
              label={params.profileShowingLetters}
              size={70}
            />
            <Text
{...getTestId('Text.146e3ee2-df6f-49cf-94b9-01d9321b3ae3')}
 size={8} style={style.profileHeaderLabel}>
              {params.profileShowingName}
            </Text>
          </View>
        </GradientContainer>
        <ScrollView

{...getTestId('ScrollView.9d5c0684-93f0-463e-88d0-bee29425dca4')}
          showsVerticalScrollIndicator={false}
          style={[style.main]}
          contentContainerStyle={{paddingBottom: 80}}>
          <View
{...getTestId('View.d42ff012-c57f-4ba9-8c8e-36b62cb6be78')}
 style={{flex: 1}}>
            {params.details.map((item, index) => {
              return (
                <DetailsScreen_Item

{...getTestId('DetailsScreen_Item.9b35d0f8-9dc4-4fd3-824d-81285bd8b451')}
                  key={index}
                  title={item.label}
                  subTitle={item.value}
                />
              );
            })}
          </View>

          <View
{...getTestId('View.37287805-1e39-4c78-b225-727662a1dc84')}
>
            <Button
              label={t('moneyGram.confirm')}
              action={onConfirm}
              type={'primary'}
              style={{marginTop: 50, alignSelf: 'center'}}
            />
          </View>
        </ScrollView>
      </PageContainer>
      <Loader
{...getTestId('Loader.144a2384-5d0e-40b1-834d-0b05acc08151')}
 visible={loading} />
    </>
  );
};
