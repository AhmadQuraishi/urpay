//@flow

import type {Node} from 'react';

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
import type {EmkanContext, IncomeInformationType} from '../../types';
import {ScrollViewWrapper} from '../../components/ScrollViewWrapper';
import {useStyle} from 'src/Theme/useStyle';

export const IncomeInformation = (): Node => {
  const {t} = useTranslation();

  const {bottom} = useSafeAreaInsets();
  const styles = useStyle(style);

  const {incomeInfo, setIncomeInfo} = useContext<EmkanContext>(
    MultiStepFlowContextV2
  );

  const onChangeValue = useCallback(
    (value: string | boolean, type: $Keys<IncomeInformationType>) => {
      const key = (type: string);
      setIncomeInfo((prevState) => ({...prevState, [key]: value}));
    },
    [setIncomeInfo]
  );

  return useMemo(() => {
    return (
      <ScrollViewWrapper>
        <PageSpace size={16} />
        {Object.keys(incomeInfo).map((type, index) => {
          const label = t(`Emkan.IncomeInfo.Label${index + 1}`);
          const selectedValue = incomeInfo[type];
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
                hideCurrency={!selectedValue?.length}
                onChange={(value) => onChangeValue(value, type)}
                fieldFormatter={Util.Functions.HandleChangingAmount}
                inputFlex={0}
                inputTextFieldStyle={styles.inputTextFieldStyle}
              />
              <PageSpace size={16} />
            </Fragment>
          );
        })}
      </ScrollViewWrapper>
    );
  }, [bottom, t, incomeInfo, onChangeValue]);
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
