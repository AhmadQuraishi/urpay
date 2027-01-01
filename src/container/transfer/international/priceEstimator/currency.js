import getTestId from 'urpay/utils/getTestId';
import React, { useContext } from 'react';
import { Platform, View } from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { MultiStepFlowContext } from '../../../../components/MultiStepFlow/multiStepFlow';
import { AppHeader } from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import Button from '../../../../components/ButtonV2';
import TextV2 from '../../../../components/TextV2';
import { ActivityIndicator } from '../../../../components/ActivityIndicator';
import RadioButton from '../../../../components/InputFieldsV2/RadioButton';
import { useTheme } from 'src/Theme/useTheme';
import {
  INTERNATIONAL_CURRENCY_FLOW,
  useInternationalCurrencyStep,
} from '../hooks/useInternationalCurrencyFlow';

const Currency = () => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const multiStepContext = useContext(MultiStepFlowContext);
  const { loading, countryCurrencies, selectedItem, setSelectedItem, submit } =
    useInternationalCurrencyStep(
      INTERNATIONAL_CURRENCY_FLOW.PRICE_ESTIMATOR,
      multiStepContext
    );

  const prevStep = () => {
    multiStepContext.setValues({
      activeStep: 1,
    });
  };

  return (
    <>
      <SafeAreaView
        {...getTestId('SafeAreaView.32c1cebd-89bd-47b8-bb7c-7e987816a6f0')}
        style={{
          height: '100%',
          backgroundColor: AppStylesV2.background_default,
        }}
      >
        <AppHeader disableSafeArea 
          bgColor={AppStylesV2.background_default}
          statusBarStyle={'dark-content'}
          headerText={t('IntTransfer.Estimator.Header')}
          leftIcon={{
            icon: 'ArrowLeft',
            action: prevStep,
          }}
          rightIcon={[
            {
              icon: 'Cancel',
              fill: AppStylesV2.primary,
              action: navigation.goBack,
            },
          ]}
        />
        <PageContainer
          {...getTestId('PageContainer.dc1bbe4d-bdc5-46e7-a0ef-55dda8872090')}
          style={{
            paddingBottom: Platform.select({
              ios: 48,
              android: 60,
            }),
          }}
          withScroll={true}
          bgColor={AppStylesV2.background_default}
          withBottomPadding={false}
        >
          <TextV2
            {...getTestId('TextV2.68685823-b956-470b-a9ef-488c0b922d86')}
            size={24}
            weight={500}
            align={'left'}
            style={{
              marginTop: 32,
            }}
          >
            {t('IntTransfer.Currency.Section')}
          </TextV2>
          <View
            {...getTestId('View.8bfbccf8-5109-43b7-8f48-476f47611937')}
            style={{ marginTop: 24, flex: 1 }}
          >
            {loading ? (
              <View
                {...getTestId('View.0cd83cd8-21eb-4852-abef-95a0658833d9')}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.06020083-7ce8-4b17-bd6e-767a1365a4bf'
                  )}
                  size={'small'}
                />
              </View>
            ) : (
              <RadioButton
                {...getTestId(
                  'RadioButton.058fdd69-d052-45d1-b342-6f075da95cec'
                )}
                type={'filled'}
                value={selectedItem}
                onChange={(value) => {
                  setSelectedItem(value);
                }}
                options={countryCurrencies}
                disabled={loading}
              />
            )}
          </View>
        </PageContainer>
        <View
          {...getTestId('View.875afb60-1a04-4ef0-ac04-01f821aec692')}
          style={{
            width: '100%',
            alignItems: 'center',
            flex: 0,
            backgroundColor: 'transparent',
            position: 'absolute',
            bottom: Platform.select({
              ios: 24,
              android: 0,
            }),
            paddingHorizontal: 16,
            paddingVertical: 10,
          }}
        >
          <Button
            label={t('General.Next')}
            action={submit}
            disabled={!selectedItem}
            containerStyle={{ width: '100%' }}
          />
        </View>
      </SafeAreaView>
    </>
  );
};

export default Currency;
