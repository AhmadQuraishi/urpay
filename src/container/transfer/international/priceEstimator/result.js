import getTestId from 'urpay/utils/getTestId';
import React, {useCallback} from 'react';
import {ScrollView, View} from 'react-native';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import Button from '../../../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {useNavigation} from '@react-navigation/core';
import {SummeryPageWrapper} from '../../../../components/summaryWrapper';
import Card from 'src/components/CardV2';
import LabelValueColumn from 'src/components/LabelValueV2/LabelValueColumn';
import {useRoute} from '@react-navigation/native';
import {Util} from 'src/util';
import { useTheme } from 'src/Theme/useTheme';
import MtoHeaderLogo from '../../component/MtoHeaderLogo';

export const Result = (props: Props) => {

  const {AppStylesV2} = useTheme()
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const route = useRoute();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const prevStep = () => {
    multiStepContext.setValues({
      activeStep: 4,
    });
  };

  const transferNow = useCallback(() => {
    if (route.params?.onTransferNow) {
      route.params.onTransferNow({
        country: multiStepContext.state.country.countryCode,
        currency: multiStepContext.state.currency.currencyIso3Code,
        includeFees: multiStepContext.state.includeFees,
        selectedMTO: multiStepContext.state.selectedMTO,
        amount: multiStepContext.state.amount,
        fromSAR: multiStepContext.state.fromSAR,
        deliveryOption: multiStepContext.state.deliveryOption,
      });
    }
    navigation.goBack();
  }, []);

  return (
    <View

      {...getTestId('View.1720bb72-737e-4821-941f-230aedf580c2')}
      style={{
        backgroundColor: AppStylesV2.background_default,
        height: '100%',
      }}>
      <SummeryPageWrapper
        curvedContainerStyle={{paddingVertical: 0}}
        {...getTestId('SummeryPageWrapper.54d14745-dd41-4af8-8ba8-e9c425adcbf5')}
        isScrollable={true}>
        <View
          {...getTestId('View.da72de9d-20b9-428b-ac37-2bac35e33c74')}
        >
          <AppHeader
            type='ACTION'
            headerText={t('IntTransfer.ProviderDet.Header')}
            leftIcon={{
              icon: 'ArrowLeft',
              iconBgColor: AppStylesV2.background_light_10,
              fill: AppStylesV2.content_inverted,
              action: prevStep,
            }}
            rightIcon={[
              {
                icon: 'Cancel',
                fill: AppStylesV2.content_inverted,
                action: navigation.goBack,
              },
            ]}
          />
          <View
            {...getTestId('View.e3d4ba2d-8deb-4d64-a1c3-2732a4791a13')}
            style={{
              paddingVertical: 19,
            }}>
            <MtoHeaderLogo mtoName={multiStepContext.state.selectedMTO.MTOName}/>
          </View>
        </View>
        <ScrollView
          {...getTestId('ScrollView.3fe903ca-36ee-4f84-9a7d-9baf55d3154e')}
          style={{marginTop: 25, marginBottom: 30}}>
          <Card style={{marginHorizontal: 15, marginBottom: 20}}>
            <LabelValueColumn data={multiStepContext.state.estimateData} />
          </Card>
          <Button
            {...getTestId('Button.5d067117-2a5a-4f4d-ace5-32d845a1afbb')}
            label={t('TransferNow.Button')}
            containerStyle={{marginHorizontal: 15}}
            action={transferNow}
            type={'secondary'}
          />
          <Button
            {...getTestId('Button.5d067117-2a5a-4f4d-ace5-32d845a1afbc')}
            label={t('transfer.done')}
            containerStyle={{marginHorizontal: 15, marginVertical: 20}}
            action={navigation.goBack}
          />
        </ScrollView>
      </SummeryPageWrapper>
    </View>
  );
};
