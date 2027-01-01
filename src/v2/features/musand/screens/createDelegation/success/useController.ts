import {useCallback, useContext} from 'react';
import {useNavigation} from '@react-navigation/core';
import {StackActions} from '@react-navigation/native';
import {useTheme} from 'src/Theme/useTheme';
import {formatDelegationMonthYear} from '../utils';
import {CreateDelegationFlowContext} from '../index';

const useController = () => {
  const navigation = useNavigation();
  const {AppStylesV2} = useTheme();
  const ctx = useContext(CreateDelegationFlowContext);

  const selectedContact = ctx?.states?.selectedContact ?? null;
  const selectedEmployees = ctx?.states?.selectedEmployees ?? [];
  const duration = ctx?.states?.duration ?? null;

  const startLabel = formatDelegationMonthYear(duration?.startMonthIso);
  const endLabel = formatDelegationMonthYear(duration?.endMonthIso);

  const onDone = useCallback(() => {
    const parent = navigation.getParent();
    if (parent) {
      parent.goBack();
    } else {
      navigation.dispatch(StackActions.popToTop());
    }
  }, [navigation]);

  return {
    AppStylesV2,
    selectedContact,
    selectedEmployees,
    startLabel,
    endLabel,
    onDone,
  };
};

export default useController;
