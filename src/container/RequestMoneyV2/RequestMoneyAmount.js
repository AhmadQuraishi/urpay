import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import Text from 'src/components/TextV2/TextV2';
import { useTranslation } from 'react-i18next';
import { View, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MultiStepFlowContext } from '../../components/MultiStepFlow/multiStepFlow';
import Button from 'src/components/ButtonV2';
import { AppHeader } from 'src/components/AppHeaderV2';
import PageContainer from 'src/components/PageContainer';
import EnterAmountComponent from '../transfer/component/EnterAmountComponent';
import { SuggestedAmounts } from 'src/components/suggestedAmounts';
import { useTheme } from 'src/Theme/useTheme';

export const RequestMoneyEnterAmount = () => {
  const { AppStylesV2 } = useTheme();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const { t } = useTranslation();
  const [amount, setAmount] = React.useState(
    multiStepContext?.totalAmount || 0
  );
  const amountRef = React.useRef();

  const validateAmount = () => {
    if (
      Number(amount) <= 0 ||
      amount === undefined ||
      amount === '' ||
      Object.values(multiStepContext.selectedContacts).length > 1
    ) {
      return;
    } else {
      Object.values(multiStepContext.selectedContacts)[0].amount = amount;
      multiStepContext.setTotalAmount(amount);
      multiStepContext.next();
    }
  };
  const addSuggestedAmount = (value) => {
    amountRef.current?.setAmount(value);
  };
  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.639a11e5-116d-4eb8-a11f-6be56cd3fd57')}
      style={{
        flex: 0,
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}
    >
      <AppHeader disableSafeArea 
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('MoneyReq.RequestAmount.Title')}
        headercolor={AppStylesV2.content_heading}
        leftIcon={{
          icon: 'ArrowLeft',
          fill: AppStylesV2.primary,
          action: () => multiStepContext.prevStep(),
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: () => multiStepContext.closeModel(),
          },
        ]}
      />
      <PageContainer
        {...getTestId('PageContainer.f561078f-c251-426f-bf23-d776d5fea600')}
        bgColor={AppStylesV2.background_default}
        withBottomPadding={false}
      >
        <View
          {...getTestId('View.70754a9b-0262-4afb-81b3-b27661013fa3')}
          style={{ alignItems: 'center', flex: 1 }}
        >
          <Text
            {...getTestId('Text.5c9a4d55-b807-471a-81fb-82c91a086199')}
            color={AppStylesV2.content_paragraph}
            size={'12'}
            weight={'light'}
            style={{ marginBottom: 8, marginTop: 32 }}
          >
            {t('MoneyReq.RequestAmount.Header')}
          </Text>
          <EnterAmountComponent
            ref={amountRef}
            value={amount}
            style={{ marginBottom: 15 }}
            currency={t('general.sar')}
            isSar={true}
            setAmount={setAmount}
            fontSize={42}
          />
        </View>
      </PageContainer>
      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.0739fd4b-6f40-4bd8-b536-77e3f01383e2'
        )}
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
          paddingHorizontal: 16,
        }}
      >
        <Button
          label={t('General.Next')}
          action={validateAmount}
          disabled={!amount}
          containerStyle={{ width: '100%', marginHorizontal: 16 }}
        />
        <View
          {...getTestId('View.52b49129-2e75-4c98-9c2b-3df95639478c')}
          style={{ marginVertical: 20, alignSelf: 'stretch' }}
        >
          <SuggestedAmounts
            {...getTestId(
              'SuggestedAmounts.583dc37c-701e-40c3-bed9-8a576de4b06f'
            )}
            containerStyle={{ justifyContent: 'space-between' }}
            amount={['50', '100', '200', '300']}
            setAmount={addSuggestedAmount}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
