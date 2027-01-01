//@flow

import { useFocusEffect, useNavigation } from '@react-navigation/core';
import _ from 'lodash';
import type { Node } from 'react';
import React, { useCallback, useContext, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import getTestId from 'urpay/utils/getTestId';
import { ActivityIndicator } from '../../../components/ActivityIndicator';
import { AppHeader } from '../../../components/AppHeaderV2';
import Button from '../../../components/ButtonV2';
import { MultiStepFlowContext } from '../../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../../components/PageContainer';
import { ProgressBar } from '../../../components/ProgressBar';
import { SuggestedAmounts } from '../../../components/suggestedAmounts';
import Text from '../../../components/TextV2';
import EnterAmountComponent from '../component/EnterAmountComponent';
import {
  getUserAllowedTransactionGroups,
  getUserAllowedTransactionRequestTypes,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils';
import { useLimitConsumption } from '../../../hooks/useLimitConsumption';
import { Loader } from '../../../components/Loader/Loader.tsx';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  onPress: (amount: number, multiStepContext: any) => void,
  headerText: string,
  suggestedAmounts: [],
  showLimit?: boolean,
};

export const EnterAmount = (props: Props): Node => {
  const { AppStylesV2 } = useTheme();
  const userWallets = useSelector(getUserWallets);
  const allowedTransactionRequestTypes = useSelector(
    getUserAllowedTransactionRequestTypes
  );
  const allowedTransactionGroups = useSelector(getUserAllowedTransactionGroups);

  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [amount, setAmount] = React.useState(0);
  const navigation = useNavigation();
  const amountRef = useRef<null>(null);
  const { limit, getConsumption, consumptionLoading } = useLimitConsumption();
  const multiStepContext = useContext(MultiStepFlowContext);

  React.useEffect(() => {
    if (multiStepContext.state.amount > 0) {
      setAmount(multiStepContext.state.amount);
    }
  }, [multiStepContext.state.amount]);

  useFocusEffect(
    useCallback(() => {
      const tierLimits = allowedTransactionRequestTypes;
      const txnLimitDetails = _.find(tierLimits, {
        transactionRequestTypeCode: 'COUT_BANK',
      });

      if (props.showLimit && txnLimitDetails) {
        getConsumption(
          userWallets[0].id,
          'OUTGOING',
          txnLimitDetails.transactionRequestTypeId
        ).then();
      }
    }, [allowedTransactionRequestTypes, props.showLimit])
  );

  const addSuggestedAmount = (value: number) => {
    amountRef.current?.setAmount(value);
  };

  const validateAmount = () => {
    props.onPress(amount, multiStepContext);
  };

  const goBack = React.useCallback(() => {
    navigation.goBack();
  }, []);

  if (consumptionLoading) {
    return <Loader visible />;
  }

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
        headerText={props.headerText}
        headercolor={AppStylesV2.content_heading}
        leftIcon={
          multiStepContext?.state?.newBeneficiaryCreated
            ? undefined
            : {
                icon: 'ArrowLeft',
                fill: AppStylesV2.primary,
                action: props.onBack ?? goBack,
              }
        }
        rightIcon={
          multiStepContext?.state?.newBeneficiaryCreated
            ? [{icon: 'Cancel', fill: AppStylesV2.primary, action: () => multiStepContext?.close?.()}]
            : undefined
        }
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
            style={{ marginBottom: 8, marginTop: 24 }}
          >
            {t('AddMoney.TopUp1.Title')}
          </Text>
          <EnterAmountComponent
            ref={amountRef}
            style={{ marginVertical: 15 }}
            currency={t('general.sar')}
            isSar={true}
            setAmount={setAmount}
          />
          {props.showLimit ? (
            <View
              {...getTestId('View.f53f1609-268d-4edd-a5f3-3b8bbf268c53')}
              style={{
                width: '100%',
                alignItems: 'center',
              }}
            >
              <View
                {...getTestId('View.674a4869-6325-42b0-b312-09aa53161cad')}
                style={{
                  marginHorizontal: 10,
                  width: '90%',
                  marginVertical: 20,
                }}
              >
                {limit.percent !== null ? (
                  <>
                    <View
                      {...getTestId(
                        'View.d96c44fb-c7b9-490b-a0fe-769279dda719'
                      )}
                      style={{
                        alignItems: 'center',
                        marginBottom: 8,
                        justifyContent: 'center',
                      }}
                    >
                      <Text
                        {...getTestId(
                          'Text.21b17792-c081-4227-900a-a0d01099576b'
                        )}
                        weight={'light'}
                        size={'14'}
                        color={AppStylesV2.content_heading}
                        align={'left'}
                      >
                        {t('Home.TopUp.Hint1')}{' '}
                        {`${Util.Functions.MoneyFormat(
                          limit.remainingLimit
                        )} ${t('general.sar')} `}
                      </Text>
                    </View>
                    <View
                      {...getTestId(
                        'View.8bfc0d61-e9d7-4f4d-ae45-fca8708c2247'
                      )}
                      style={{ paddingHorizontal: 40 }}
                    >
                      <ProgressBar
                        startColor={AppStylesV2.content_action}
                        endColor={AppStylesV2.content_action}
                        percentage={limit.percent}
                        unfilledColor={AppStylesV2.background_light}
                        style={{
                          borderRadius: 5,
                        }}
                      />
                    </View>
                    <View
                      {...getTestId(
                        'View.f1e94e9f-9020-46f9-b392-358c118f0e17'
                      )}
                      style={{
                        alignItems: 'center',
                        marginTop: 8,
                      }}
                    >
                      <Text
                        {...getTestId(
                          'Text.925e7e09-9965-49f7-bd59-c2ccfd8c6f54'
                        )}
                        weight={'regular'}
                        color={AppStylesV2.content_paragraph}
                        size={'12'}
                        align={'right'}
                      >
                        {t('Home.TopUp.Hint2')}{' '}
                        {`${Util.Functions.MoneyFormat(limit.total)} ${t(
                          'general.sar'
                        )} `}
                      </Text>
                    </View>
                  </>
                ) : (
                  <ActivityIndicator
                    {...getTestId(
                      'ActivityIndicator.06b56cbd-b4b8-4caf-b0ae-34c81ec351b3'
                    )}
                    size={'small'}
                  />
                )}
              </View>
            </View>
          ) : null}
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
        }}
      >
        <Button
          label={t('General.Next')}
          action={validateAmount}
          disabled={!amount}
          containerStyle={{ width: '90%' }}
        />
        <View
          {...getTestId('View.52b49129-2e75-4c98-9c2b-3df95639478c')}
          style={{ marginVertical: 20 }}
        >
          <SuggestedAmounts
            {...getTestId(
              'SuggestedAmounts.583dc37c-701e-40c3-bed9-8a576de4b06f'
            )}
            amount={props?.suggestedAmounts}
            setAmount={addSuggestedAmount}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
