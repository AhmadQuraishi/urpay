// @flow
import * as React from 'react';
import { useContext, useRef } from 'react';
import EnterAmountComponent from '../../component/EnterAmountComponent';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Text from '../../../../components/TextV2';
import { useTranslation } from 'react-i18next';
import Button from '../../../../components/ButtonV2';
import { AppHeader } from '../../../../components/AppHeaderV2';
import { useNavigation } from '@react-navigation/core';
import { SuggestedAmounts } from '../../../../components/suggestedAmounts';
import PageContainer from '../../../../components/PageContainer';
import { MultiStepFlowContext } from '../../../../components/MultiStepFlow/multiStepFlow';
import { TouchableOpacity } from 'react-native-gesture-handler';
import DropShadow from 'react-native-drop-shadow';
import getTestId from 'urpay/utils/getTestId';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  onPress(): void,
  headerText: string,
  suggestedAmounts: [],
};
export const EnterAmount = (props: Props) => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const [amount, setAmount] = React.useState('');
  const navigation = useNavigation();
  const amountRef = useRef();

  const multiStepContext = useContext(MultiStepFlowContext);
  const [fromCurrency, setFromCurrency] = React.useState('SAR');

  const selectCurrency = (currency) => {
    setFromCurrency(currency);
  };

  const addSuggestedAmount = (value) => {
    amountRef.current?.setAmount(value);
  };

  const onConfirm = async () => {
    multiStepContext.setValues({
      amount: amount,
      fromSAR: fromCurrency === 'SAR',
      activeStep: 4,
    });
  };

  const prevStep = () => {
    const skipped = multiStepContext.state.skippedCurrencyStep;
    multiStepContext.setValues({
      activeStep: skipped === true ? 1 : 2,
    });
  };

  return (
    <SafeAreaView
      style={{
        flex: 0,
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}
    >
      <AppHeader disableSafeArea 
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('IntTransfer.Estimator.Header')}
        headercolor={AppStylesV2.content_heading}
        leftIcon={{
          icon: 'ArrowLeft',
          fill: AppStylesV2.primary,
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
        bgColor={AppStylesV2.background_default}
        withBottomPadding={false}
      >
        <View style={{ alignItems: 'center', flex: 1 }}>
          <Text
            color={AppStylesV2.content_paragraph}
            size={'12'}
            weight={'light'}
            style={{ marginBottom: 8, marginTop: 24 }}
          >
            {t('IntTransfer.EnterTotalAmount')}
          </Text>
          {multiStepContext.state.activeStep === 3 && (
            <EnterAmountComponent
              ref={amountRef}
              style={{ marginBottom: 24 }}
              setAmount={setAmount}
              isSar={fromCurrency === 'SAR'}
              currency={
                fromCurrency === 'SAR'
                  ? t('general.sar')
                  : multiStepContext.state.currency.currencyIso3Code
              }
            />
          )}
          <View style={{ flexDirection: 'row' }}>
            <Tabs
              selectedCurrency={fromCurrency}
              selectCurrency={selectCurrency}
              currencies={[
                'SAR',
                multiStepContext.state.currency.currencyIso3Code,
              ]}
            />
          </View>
        </View>
      </PageContainer>
      <KeyboardAvoidingView
        behavior={'padding'}
        keyboardVerticalOffset={Platform.select({
          ios: 0,
          android: 36,
        })}
        style={{
          width: '100%',
          alignItems: 'center',
          flex: 0,
          backgroundColor: AppStylesV2.background_default,
        }}
      >
        <Button
          label={t('General.Next')}
          action={onConfirm}
          disabled={!amount}
          containerStyle={{ width: '90%' }}
        />
        <View style={{ marginVertical: 20 }}>
          <SuggestedAmounts
            amount={['50', '100', '200', '300']}
            setAmount={addSuggestedAmount}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const Tabs = (props: {
  selectCurrency: () => {},
  selectedCurrency: string,
  currencies: [],
}) => {
  const { AppStylesV2 } = useTheme();

  return props.currencies.map((x, index) => {
    return (
      <TouchableOpacity
        {...getTestId('Text.e0b68105-b4a3-4e01-a936-9959551871f9' + index)}
        onPress={() => props.selectCurrency(x)}
      >
        <DropShadow
          style={{
            marginEnd: 10,
            shadowcolor: AppStylesV2.content_heading,
            shadowOffset: {
              width: 0,
              height: 1,
            },
            shadowOpacity: 0.05,
            shadowRadius: 5,
          }}
        >
          <View
            style={{
              paddingHorizontal: 16,
              paddingVertical: 12,
              backgroundColor:
                props.selectedCurrency === x
                  ? AppStylesV2.chips_active_background
                  : AppStylesV2.chips_inactive_background,
              borderRadius: 100,
            }}
          >
            <Text
              weight={'bold'}
              size={'12'}
              color={
                props.selectedCurrency === x
                  ? AppStylesV2.chips_active_content
                  : AppStylesV2.chips_inactive_content
              }
            >
              {x}
            </Text>
          </View>
        </DropShadow>
      </TouchableOpacity>
    );
  });
};
