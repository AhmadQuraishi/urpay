import getTestId from 'urpay/utils/getTestId';
import React, { useContext, useState } from 'react';
import { Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { MultiStepFlowContext } from '../../../../components/MultiStepFlow/multiStepFlow';
import { AppHeader } from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import Button from '../../../../components/ButtonV2';
import TextV2 from '../../../../components/TextV2';
import API from '../../../../api';
import { RadioButton } from '../../../../components/InputFieldsV2';
import { SetToast } from 'urpay/redux/redux.actions';
import { useDispatch } from 'react-redux';
import { ActivityIndicator } from '../../../../components/ActivityIndicator';
import { useTheme } from 'src/Theme/useTheme';
import {
  INTERNATIONAL_CURRENCY_FLOW,
  useResolveCurrencyAfterDelivery,
} from '../hooks/useInternationalCurrencyFlow';

const DeliveryOption = () => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const multiStepContext = useContext(MultiStepFlowContext);
  const [loading, setLoading] = useState(true);
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [selectedItem, setSelectedItem] = React.useState(
    multiStepContext.state.deliveryOption
  );
  const { proceedAfterDeliverySelection, loading: currencyResolveLoading } =
    useResolveCurrencyAfterDelivery();

  const getDeliveryOptions = async (countryCode?: string) => {
    try {
      setLoading(true);

      const deliveryOptionsResponse =
        await API.API_Calls.ManageMTO.getDeliveryOptions({
          countryCode: multiStepContext.state.country.countryCode,
        });
      if (deliveryOptionsResponse.withError) {
        dispatch(
          SetToast(
            API.getErrorMessage(deliveryOptionsResponse.errorCode),
            'danger'
          )
        );
        setLoading(false);
        return;
      }

      if (multiStepContext.state.country.countryCode === 'PHL') {
        setDeliveryOptions(
          deliveryOptionsResponse.body.map((v) =>
            v.value === 'WILL_CALL'
              ? {
                  ...v,
                  label: t('beneficiaries.PHL_Label_DeliveryOption'),
                }
              : v
          )
        );
      } else {
        setDeliveryOptions(deliveryOptionsResponse.body);
      }
      /*if (deliveryOptionsResponse.body.length === 1) {
        multiStepContext.setValues({
          deliveryOption: deliveryOptionsResponse.body[0].value,
          deliveryOptionsCount: deliveryOptionsResponse.body.length,
          activeStep: 2,
        });
      }*/
      setLoading(false);
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const prevStep = () => {
    multiStepContext.setValues({
      activeStep: 0,
    });
  };

  const nextStep = () =>
    proceedAfterDeliverySelection({
      flow: INTERNATIONAL_CURRENCY_FLOW.PRICE_ESTIMATOR,
      countryCode: multiStepContext.state.country.countryCode,
      deliveryOption: selectedItem,
      deliveryOptionsCount: deliveryOptions.length,
      setValues: multiStepContext.setValues,
      currentActiveStep: multiStepContext.state.activeStep,
    });

  React.useEffect(() => {
    getDeliveryOptions(multiStepContext.state.country?.countryCode).then();
  }, [multiStepContext.state.country?.countryCode]);

  return (
    <>
      <SafeAreaView
        {...getTestId('SafeAreaView.0f732f91-d54f-4cc6-a9ee-e129817ea16c')}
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
          {...getTestId('PageContainer.eec110c4-1b56-43f5-abdf-d7eb74f0f983')}
          style={{
            paddingBottom: Platform.select({
              ios: 48,
              android: 60,
            }),
          }}
          bgColor={AppStylesV2.background_default}
          withBottomPadding={false}
        >
          <TextV2
            {...getTestId('TextV2.9fc7e138-30cd-4a9d-8922-8eded37683ee')}
            size={24}
            weight={500}
            align={'left'}
            style={{
              marginTop: 32,
            }}
          >
            {t('IntTransfer.DelivOption.Secton')}
          </TextV2>
          <View
            {...getTestId('View.f9054c46-a7fe-45e5-9a32-4f2b534121c2')}
            style={{ marginTop: 24, flex: 1 }}
          >
            {loading ? (
              <View
                {...getTestId('View.b4f77545-4dc0-44cb-a9c2-b1c56e4c4900')}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.19f0db6f-9396-41e3-bc9a-f227b82b6460'
                  )}
                  size={'small'}
                />
              </View>
            ) : (
              <RadioButton
                {...getTestId(
                  'RadioButton.cad49b29-8c07-4faf-840e-a449ac0f4676'
                )}
                type={'filled'}
                value={selectedItem}
                onChange={(value) => {
                  setSelectedItem(value);
                }}
                options={deliveryOptions}
                disabled={loading}
              />
            )}
          </View>
        </PageContainer>
        <View
          {...getTestId('View.680d41b5-7b96-460f-b93b-39b0f9998744')}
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
            action={nextStep}
            disabled={!selectedItem || currencyResolveLoading}
            loading={currencyResolveLoading}
            containerStyle={{ width: '100%' }}
          />
        </View>
      </SafeAreaView>
    </>
  );
};

export default DeliveryOption;
