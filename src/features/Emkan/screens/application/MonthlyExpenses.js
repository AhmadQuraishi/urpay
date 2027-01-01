//@flow

import type {Node} from 'react';

import {SelectInput} from '../../../../components/InputFieldsV2/SelectInput';
import {Util} from '../../../../util';

import * as React from 'react';
import {Fragment, useCallback, useContext, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {I18nManager, StyleSheet} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {TextInputField} from '../../../../components/InputFieldsV2';
import {MultiStepFlowContextV2} from '../../../../components/MultiStepFlowV2/multiStepFlowV2';
import {PageSpace} from '../../../../components/PageSpace/pageSpace.tsx';
import type {EmkanContext, MonthlyExpensesType} from '../../types';
import {AmountCard} from '../../components/AmountCard';
import {Switcher} from '../../components/EmkanSwitcher';
import Const from '../../constant';
import {getMonthlyExpensesAmount} from '../../utils';
import omit from 'lodash/omit';
import {ScrollViewWrapper} from '../../components/ScrollViewWrapper';
import {useStyle} from 'src/Theme/useStyle';

export const MonthlyExpenses = (): Node => {
  const {t} = useTranslation();

  const {bottom} = useSafeAreaInsets();
  const styles = useStyle(style);

  const {monthlyExpenses, setMonthlyExpenses, monthlyExpensesDataset} =
    useContext<EmkanContext>(MultiStepFlowContextV2);

  const onChangeValue = useCallback(
    (value: string | boolean, type: $Keys<MonthlyExpensesType>) => {
      const key = (type: string);
      setMonthlyExpenses((prevState) => ({...prevState, [key]: value}));
    },
    []
  );

  const totalAmount = useMemo(
    () =>
      getMonthlyExpensesAmount(
        omit(monthlyExpenses, [
          'familyMembersWithEducationalFees',
          'loanWithOtherBank',
        ])
      ),
    [monthlyExpenses]
  );

  const incomeFields = useMemo(
    () =>
      Object.keys(monthlyExpenses)
        .filter((item) => !Const.MONTHLY_EXPENSES_EXCLUDED_KEYS.includes(item))
        .map((type, index) => {
          const label = t(`Emkan.MonExp.Label${index + 1}`);
          const selectedValue = monthlyExpenses[type]?.toString();
          return (
            <Fragment key={type}>
              <TextInputField
                keyboardType="numeric"
                placeholder={`0.00 ${t('general.sar')}`}
                labelAsPlaceHolder={!selectedValue?.length}
                value={selectedValue}
                type="amount"
                label={label}
                maxLength={6}
                onChange={(value) => onChangeValue(value, type)}
                hideCurrency={!selectedValue?.length}
                fieldFormatter={Util.Functions.HandleChangingAmount}
                inputFlex={0}
                inputTextFieldStyle={styles.inputTextFieldStyle}
              />
              <PageSpace size={16} />
            </Fragment>
          );
        }),
    [monthlyExpenses, onChangeValue, t]
  );

  return useMemo(() => {
    return (
      <ScrollViewWrapper stickyHeaderIndices={[1]}>
        <PageSpace size={16} />
        <AmountCard label={t('Emkan.MonExp.Hint')} amount={totalAmount} />
        <PageSpace size={16} />
        {incomeFields}
        <SelectInput
          type="searchable"
          field={{value: monthlyExpenses.familyMembersWithEducationalFees}}
          options={monthlyExpensesDataset.familyMembersWithEducationalFees}
          onValueChange={(value) =>
            onChangeValue(value, 'familyMembersWithEducationalFees')
          }
          header={t(`Emkan.MonExp.Label11`)}
          placeholder={t(`Emkan.MonExp.Label11`)}
          label={t(`Emkan.MonExp.Label11`)}
        />

        <PageSpace size={4} />

        <Switcher
          value={monthlyExpenses.loanWithOtherBank}
          onChange={() => {
            onChangeValue(
              !monthlyExpenses.loanWithOtherBank,
              'loanWithOtherBank'
            );
            onChangeValue('', 'bankLoan');
          }}
          label={t('Emkan.MonExp.Toggle')}
        />

        {monthlyExpenses.loanWithOtherBank ? (
          <Fragment>
            <PageSpace size={16} />
            <TextInputField
              keyboardType="numeric"
              placeholder={`0.00 ${t('general.sar')}`}
              labelAsPlaceHolder={!monthlyExpenses.bankLoan?.length}
              value={monthlyExpenses.bankLoan}
              type="amount"
              label={t('Emkan.MonExp.Label12')}
              hideCurrency={!monthlyExpenses.bankLoan?.length}
              onChange={(value) => onChangeValue(value, 'bankLoan')}
              fieldFormatter={Util.Functions.HandleChangingAmount}
              inputFlex={0}
              inputTextFieldStyle={styles.inputTextFieldStyle}
            />
          </Fragment>
        ) : null}
      </ScrollViewWrapper>
    );
  }, [
    onChangeValue,
    t,
    monthlyExpenses,
    monthlyExpensesDataset,
    bottom,
    totalAmount,
    incomeFields,
  ]);
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    inputTextFieldStyle: {
      marginLeft: I18nManager.isRTL ? 4 : 0,
      marginRight: I18nManager.isRTL ? 0 : 4,
      marginTop: 16,
    },
    container: {
      paddingTop: AppStylesV2.page_padding,
    },
  });
