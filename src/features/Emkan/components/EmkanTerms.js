//@flow

import type {Node} from 'react';

import {useNavigation} from '@react-navigation/core';
import React, {Fragment, memo, useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import TermsAndConditions from 'src/features/authentication/registration/components/termsAndConditions';
import {CheckboxText} from './CheckboxText';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  checked: boolean,
  onCheck: (value: boolean) => void,
  isClickable?: boolean,
  label?: string,
};

export const EmkanTerms: React$AbstractComponent<Props, void> = memo(
  ({checked, onCheck, isClickable, label}): Node => {
    const {t} = useTranslation();
    const navigation = useNavigation();
    const styles = useStyle(style);

    const [isTermAndConditionOpen, setIsTermAndConditionOpen] =
      React.useState(false);

    const toggleTermsAndConditions = useCallback(
      () => setIsTermAndConditionOpen((prevValue) => !prevValue),
      []
    );

    const handleCheck = useCallback(() => {
      onCheck(!checked);
    }, [onCheck]);

    return (
      <Fragment>
        <View style={styles.checkbox}>
          <CheckboxText
            checked={checked}
            onCheck={handleCheck}
            onPressText={toggleTermsAndConditions}
            isClickable={isClickable}
            label={label}
          />
        </View>
        {isClickable ? (
          <TermsAndConditions
            toggle={toggleTermsAndConditions}
            isTermAndConditionOpen={isTermAndConditionOpen}
            setHasConsented={onCheck}
            source="terms"
          />
        ) : null}
      </Fragment>
    );
  }
);

const style = (AppStylesV2) =>
  StyleSheet.create({
    checkbox: {
      justifyContent: 'flex-end',
    },
  });
