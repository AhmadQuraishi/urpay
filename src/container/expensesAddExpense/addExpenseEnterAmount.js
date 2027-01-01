// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Util} from 'urpay/utils';
import Text from '../../components/Text';
import {useTranslation} from 'react-i18next';
import style from './style';
import {View} from 'react-native';
import {useCallback} from 'react';
import Button from '../../components/ButtonV2';
import {useDispatch, useSelector} from 'react-redux';
import {CostumeKeyboard} from '../../components/CostumKeyboard';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {ProgressBar} from '../../components/ProgressBar';
import type {AddExpenseContextType2} from './newAddExpense';
import {getUserTierDetails, getUserWallets} from 'urpay/redux/redux.selectors';
import {useLimitConsumption} from '../../hooks/useLimitConsumption';
import {useFocusEffect} from '@react-navigation/core';
import {Loader} from '../../components/Loader/Loader.tsx';
import {useTheme} from 'src/Theme/useTheme';
type Props = {
  addContact: () => void,
  values: Object,
};
export const AddExpenseEnterAmount = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const wallets = useSelector(getUserWallets);
  const tierDetails = useSelector(getUserTierDetails);
  const multiStepContext: AddExpenseContextType2 =
    React.useContext(MultiStepFlowContext);
  const {t, i18n} = useTranslation();
  const [amount, setAmount] = React.useState(
    Number(multiStepContext.config.totalAmount)
  );

  const [submitting, setSubmitting] = React.useState(false);
  const costumeKeyboardRef = React.useRef();
  const dispatch = useDispatch();
  const {limit, getConsumption, consumptionLoading} = useLimitConsumption();

  useFocusEffect(
    useCallback(() => {
      getConsumption(wallets[0].id, 'INCOMING').then();
    }, [wallets[0].id])
  );

  const onConfirm = async () => {
    setSubmitting(true);
    multiStepContext.setConfig({
      expenseAmount: Number(amount),
      totalAmount: Number(amount),
      activeStep: 2,
    });

    setSubmitting(false);
  };

  const onInputChange = (value) => {
    setAmount(value);
  };

  const validateAmount = () => {
    if (Number(amount) <= 0 || amount === undefined || amount === '') {
      return;
    } else {
      onConfirm();
    }
  };

  if (consumptionLoading) {
    return <Loader visible />;
  }

  return (
    <View
      {...getTestId('View.74f10989-5605-4c82-ad5c-9645eee5fad5')}
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
      <View
        {...getTestId('View.d18ea8f5-2fdc-41fc-acd0-ed68ff10540e')}
        style={{
          flex: 1,
          alignItems: 'flex-start',
          flexDirection: 'row',
          marginBottom: 25,
        }}>
        <Text
          {...getTestId('Text.2ab9dc8d-66fc-46af-ad25-e4416449e958')}
          weight={'bold'}
          size={40}
          style={{marginRight: 3}}
          color={
            Number.isNaN(Number(amount)) || Number(amount) === 0
              ? AppStylesV2.border_default
              : AppStylesV2.content_heading
          }>
          {Number.isNaN(Number(amount)) || Number(amount) === 0
            ? Util.Functions.MoneyFormat(amount)
            : amount}
        </Text>
        <Text
          {...getTestId('Text.4f11ea89-7230-4f84-ae8d-7b2363aafb32')}
          size={7}
          weight={'bold'}
          color={AppStylesV2.content_paragraph}
          style={style.currencyLabel2}>
          {t('general.sar')}
        </Text>
      </View>
      <View
        {...getTestId('View.76576abc-89e1-492b-9bf6-2409d6b73575')}
        style={{
          width: '100%',
          alignItems: 'center',
        }}>
        <View
          {...getTestId('View.f040c546-1acd-4db2-b944-ec1ce77e66a9')}
          style={{
            marginHorizontal: 10,
            width: '90%',
            marginBottom: 20,
          }}>
          {limit.percent !== null ? (
            <>
              <View
                {...getTestId('View.8ffc8efc-1c94-45ef-bdbf-c004950dd29e')}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: 5,
                }}>
                <View
                  {...getTestId('View.706b1d1a-9e53-4f14-b34c-f7579a9aa6bc')}>
                  <Text
                    {...getTestId('Text.b24a28cc-47d3-4c93-b00f-021ec4c7d5e4')}
                    weight={'regular'}
                    color={AppStylesV2.content_paragraph}
                    align={'left'}>
                    {t('topUp.remainingLimit')}
                  </Text>
                  <Text
                    {...getTestId('Text.ac279f29-2116-4ab8-8bc3-ffe479422031')}
                    size={2}
                    weight={'bold'}
                    align={'left'}
                    color={AppStylesV2.content_paragraph}>
                    {`${t('general.sar')} ${Util.Functions.MoneyFormat(
                      limit.remainingLimit
                    )}`}
                  </Text>
                </View>
                <View
                  {...getTestId('View.aedb1961-2324-4530-bd90-2bad6368a811')}>
                  <Text
                    {...getTestId('Text.766ecd53-652e-4a80-b0fa-33e859ea3759')}
                    weight={'regular'}
                    color={AppStylesV2.content_paragraph}
                    align={'right'}>
                    {t('topUp.monthlyTopUpLimit')}
                  </Text>
                  <Text
                    {...getTestId('Text.c492201b-639d-4377-88d9-28a989242c16')}
                    size={2}
                    weight={'bold'}
                    color={AppStylesV2.content_paragraph}
                    align={'right'}>
                    {`${t('general.sar')} ${Util.Functions.MoneyFormat(
                      limit.total
                    )}`}
                  </Text>
                </View>
              </View>
              <ProgressBar
                startColor={AppStylesV2.primary}
                endColor={AppStylesV2.primary}
                percentage={limit.percent}
                style={{borderRadius: 5}}
              />
            </>
          ) : (
            <ActivityIndicator
              {...getTestId(
                'ActivityIndicator.71df720b-34d4-4d1c-be15-ce01a86bb181'
              )}
              size={'small'}
            />
          )}
        </View>
        <View
          {...getTestId('View.a0bdbcd1-e506-4356-82c2-21893cf7403f')}
          style={{
            width: '100%',
            alignItems: 'center',
          }}>
          <CostumeKeyboard
            {...getTestId(
              'CostumeKeyboard.0dde6c93-1ebb-4726-8503-1b1c27584993'
            )}
            ref={costumeKeyboardRef}
            onTextChange={onInputChange}
            withDot={true}
            maxLength={6}
            initialValue={
              Number.isNaN(Number(amount)) || Number(amount) === 0
                ? ''
                : `${Number(multiStepContext.config.expenseAmount)}`
            }
          />
          <Button
            label={t('splitBill.next')}
            action={validateAmount}
            style={{width: '90%', marginTop: 20}}
            disabled={submitting}
            loading={submitting}
          />
        </View>
      </View>
    </View>
  );
};
