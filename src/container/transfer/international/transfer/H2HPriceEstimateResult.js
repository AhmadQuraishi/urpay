import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {ScrollView, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {AppHeader} from '../../../../components/AppHeaderV2';
import TextV2 from '../../../../components/TextV2';
import {useNavigation} from '@react-navigation/core';
import LabelValueColumn from '../../../../components/LabelValueV2/LabelValueColumn';
import {Util} from 'urpay/utils';
import {ActivityIndicator} from '../../../../components/ActivityIndicator';
import Card from '../../../../components/CardV2';
import {SummeryPageWrapper} from '../../../../components/summaryWrapper';
import Images from 'src/components/images';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  route: {
    params: {},
  },
};
export const H2HPriceEstimateResult = (props: Props) => {

  const  {AppStylesV2} = useTheme()
  const {t} = useTranslation();
  const navigation = useNavigation();
  const values = props.route.params.values;
  const [estimateData, setEstimateData] = React.useState([]);

  React.useEffect(() => {
    setData();
  }, []);

  const setData = () => {
    setEstimateData([
      {
        label: t('beneficiaries.receiverCountry'),
        value: Util.Functions.getCountryNameFromCode(
          values.beneficiaryDetails.countryCode,
        ),
      },
      {
        label: 'line',
        value: '',
      },
      {
        label: t('IntTransfer.ProviderDet.Label3'),
        value: values.includeFees
          ? values.foreignAmountIncludeFees
          : values.foreignAmount,
        currency: values.beneficiaryDetails.receiverCurrency,
        type: 'amount',
      },
      {
        label: 'line',
        value: '',
      },
      {
        label: t('IntTransfer.ProviderDet.Label2'),
        value: Util.Functions.MoneyFormat(values.includeFees
          ? values.sarAmountIncludeFees
          : values.sarAmount),
        currency: t('general.sar'),
        type: 'amount',
      },
      {
        label: 'line',
        value: '',
      },
      {
        label: t('beneficiaries.internationalCreation.deliveryOption'),
        value: t(
          `beneficiaries.${values.beneficiaryDetails?.hostToHost?.deliveryOption}`,
        ),
      },
      {
        label: 'line',
        value: '',
      },
      {
        label: t('IntTransfer.ProviderDet.Label4'),
        value: '1 ' + t('general.sar') + ' = ' + Util.Functions.MoneyFormat(values.exchangeRate),
        currency: values.beneficiaryDetails.receiverCurrency,
        type: 'amount',
      },
      {
        label: 'line',
        value: '',
      },
      {
        label: t('beneficiaries.vat'),
        value: Util.Functions.MoneyFormat(values.vat),
        currency: t('general.sar'),
        type: 'amount',
      },
      {
        label: 'line',
        value: '',
      },
      {
        label: t('beneficiaries.transferFees'),
        value: Util.Functions.MoneyFormat(values.fees),
        currency: t('general.sar'),
        type: 'amount',
      },
    ]);
  };

  return (
    <View

{...getTestId('View.0974c289-1a3b-48b6-a2cd-828acfb57912')}
      style={{
        backgroundColor: AppStylesV2.background_default,
        height: '100%',
      }}>
      <SummeryPageWrapper
{...getTestId('SummeryPageWrapper.ebf08551-81f9-4ae2-8745-eb7453fecb81')}
 isScrollable={true}>
        <View
{...getTestId('View.5bba58ad-7be1-4fcb-8058-94f0278dd9d7')}
>
          <AppHeader
            bgColor={'transparent'}
            statusBarStyle={'light-content'}
            headerText={t('IntTransfer.ProviderDet.Header')}
            headerColor={AppStylesV2.content_inverted}
            rightIcon={[
              {
                icon: 'Cancel',
                fill: AppStylesV2.content_inverted,
                action: navigation.goBack,
              },
            ]}
          />
          <View

{...getTestId('View.c1d2f60f-e672-4525-b8ce-4f6295c23453')}
            style={{
              marginTop: 24,
              marginBottom: 24,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Images
{...getTestId('Images.0116e518-cd2a-481d-8125-8c89e432c2c7')}
name={'H2H'}
              style={{width: 42, height: 42}}
            />
            <View

{...getTestId('View.0ebf1114-3262-4b52-84e8-3a007fe3b93f')}
              style={{
                marginStart: 8,
              }}>
              <TextV2

{...getTestId('TextV2.2fb74bf0-a002-4924-88c5-651478985ced')}
                align={'left'}
                weight={'bold'}
                size={'24'}
                color={AppStylesV2.content_inverted}>
                {t('beneficiaries.tahweelAlrajhi')}
              </TextV2>
            </View>
          </View>
        </View>
        <ScrollView
{...getTestId('ScrollView.011d2afd-af99-4d6a-b9ba-2686d6853d78')}
 style={{marginTop: 25, marginBottom: 30}}>
          {estimateData === null ? (
            <View
{...getTestId('View.b1422647-28cf-43d1-af6a-02e5b8ab6eae')}
 style={{marginTop: 30}}>
              <ActivityIndicator
{...getTestId('ActivityIndicator.e5f198a5-7733-4dda-9836-2f92321a4554')}
 />
            </View>
          ) : (
            <Card style={{marginHorizontal: 15}}>
              <LabelValueColumn data={estimateData} />
            </Card>
          )}
        </ScrollView>
      </SummeryPageWrapper>
    </View>
  );
};
