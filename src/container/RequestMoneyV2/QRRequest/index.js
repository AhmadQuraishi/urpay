import getTestId from 'urpay/utils/getTestId';
import React, { useRef } from 'react';
import { View, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppStylesV2 } from 'src/AppV2.style';
import Text from 'src/components/TextV2/TextV2';
import { AppHeader } from 'src/components/AppHeaderV2';
// import {useDispatch} from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import PageContainer from 'src/components/PageContainer';
import EnterAmountComponent from 'src/container/transfer/component/EnterAmountComponent';
import { useTranslation } from 'react-i18next';
import Button from 'src/components/ButtonV2';
import { SuggestedAmounts } from 'src/components/suggestedAmounts';
import { PrivateRoutes } from 'src/routes/RoutesList';
import style from './style';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

const EnterAmountRequest = (props) => {
  // const dispatch = useDispatch();
  const { AppStylesV2 } = useTheme(style);
  const styles = useStyle(style);
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [amount, setAmount] = React.useState(0);
  const amountRef = useRef();
  const goBack = React.useCallback(() => {
    navigation.goBack();
  }, []);

  const validateAmount = () => {
    if (amount > 0) {
      navigation.navigate(PrivateRoutes.REQUEST_MONEY_QR.QR_REQUEST, {
        amount,
      });
    }
  };

  const addSuggestedAmount = (value) => {
    amountRef.current?.setAmount(value);
  };

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.639a11e5-116d-4eb8-a11f-6be56cd3fd57')}
      style={styles.container}
    >
      <PageContainer
        {...getTestId('PageContainer.f561078f-c251-426f-bf23-d776d5fea600')}
        bgColor={AppStylesV2.background_default}
        withBottomPadding={false}
      >
        <AppHeader disableSafeArea 
          headerText={t('MoneyReq.RequestAmount.Title')}
          leftIcon={{
            icon: 'ArrowLeft',
            fill: AppStylesV2.content_action,
            action: goBack,
          }}
          rightIcon={[
            {
              icon: 'Cancel',
              fill: AppStylesV2.content_action,
              action: navigation.goBack,
            },
          ]}
        />
        <View
          {...getTestId('View.70754a9b-0262-4afb-81b3-b27661013fa3')}
          style={styles.contentContainer}
        >
          <Text
            {...getTestId('Text.5c9a4d55-b807-471a-81fb-82c91a086199')}
            color={AppStylesV2.content_paragraph}
            size={'12'}
            weight={'light'}
            style={styles.headerText}
          >
            {t('MoneyReq.RequestAmount.Header')}
          </Text>
          <EnterAmountComponent
            ref={amountRef}
            style={styles.amountContainer}
            currency={t('general.sar')}
            isSar={true}
            setAmount={setAmount}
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
        style={styles.keyboardContainer}
      >
        <Button
          label={t('General.Next')}
          action={validateAmount}
          disabled={!amount}
          containerStyle={styles.button}
        />
        <View
          {...getTestId('View.52b49129-2e75-4c98-9c2b-3df95639478c')}
          style={styles.suggestionContainer}
        >
          <SuggestedAmounts
            {...getTestId(
              'SuggestedAmounts.583dc37c-701e-40c3-bed9-8a576de4b06f'
            )}
            amount={['50', '100', '200', '300']}
            setAmount={addSuggestedAmount}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EnterAmountRequest;
