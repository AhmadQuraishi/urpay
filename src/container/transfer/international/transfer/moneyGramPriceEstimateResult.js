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
export const MoneyGramPriceEstimateResult = (props: Props) => {

  const  {AppStylesV2} = useTheme()
  const {t} = useTranslation();
  const navigation = useNavigation();
  const values = props.route.params.values;
  const [estimateData, setEstimateData] = React.useState(null);

  React.useEffect(() => {
    setData().then();
  }, []);

  const setData = async () => {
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
        value: Util.Functions.GetDeliveryOptionLabelValue(
          values.beneficiaryDetails?.countryCode,
          values.beneficiaryDetails?.deliveryOption,
          'MoneyGram',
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

{...getTestId('View.45575ef5-a91d-4474-b660-c468b47d611e')}
      style={{
        backgroundColor: AppStylesV2.background_default,
        height: '100%',
      }}>
      <SummeryPageWrapper
{...getTestId('SummeryPageWrapper.7072b5a3-f415-4ebf-aa35-b4f9cbbb26bb')}
 isScrollable={true}>
        <View
{...getTestId('View.f4bea603-ad6e-4600-896b-6d41658db13a')}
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

{...getTestId('View.8b1116af-83a9-47b9-9394-e85bbe9bde23')}
            style={{
              marginTop: 24,
              marginBottom: 24,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Images

{...getTestId('Images.579dbe65-7806-4ef7-8a8e-b49d385f48e2')}
              name={'MoneyGram'}
              style={{width: 42, height: 42}}
            />
            <View

{...getTestId('View.59755c4b-763d-4eac-b822-ad0269eafc31')}
              style={{
                marginStart: 8,
              }}>
              <TextV2

{...getTestId('TextV2.7347237a-1d9f-4594-9bc9-fda9af27d068')}
                align={'left'}
                weight={'bold'}
                size={'24'}
                color={AppStylesV2.content_inverted}>
                {t('beneficiaries.MoneyGram')}
              </TextV2>
            </View>
          </View>
        </View>
        <ScrollView
{...getTestId('ScrollView.06f0b5cb-2e1f-42ff-bcd4-838e4ac96ed2')}
 style={{marginTop: 25, marginBottom: 30}}>
          {estimateData === null ? (
            <View
{...getTestId('View.f72cbc01-b28c-4dad-afbc-bc999615a730')}
 style={{marginTop: 30}}>
              <ActivityIndicator
{...getTestId('ActivityIndicator.1de85b63-5a62-4819-8acf-721e0257515b')}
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
