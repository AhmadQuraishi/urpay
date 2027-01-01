import {useCallback, useMemo, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import type {LabelTranslationType} from 'src/v2/components/atoms/text';
import type {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import SadadUtils from 'src/v2/features/sadad/util';
import {Util} from 'urpay/utils';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export const useController = () => {
  const navigation = useNavigation<any>();
  const [selectedPurposes, setSelectedPurposes] = useState<string[]>([]);
  const [salary, setSalary] = useState<string | undefined>(undefined);

  const togglePurpose = useCallback((key: string) => {
    setSelectedPurposes((prev) => {
      if (prev.includes(key)) {
        return prev.filter((k) => k !== key);
      }
      return [...prev, key];
    });
  }, []);

  const purposeOptions: {key: string}[] = useMemo(() => {
    return [
      {key: 'Emkan.AdvInfo.Option1'},
      {key: 'Emkan.AdvInfo.Option2'},
      {key: 'Emkan.AdvInfo.Option3'},
      {key: 'Emkan.AdvInfo.Option4'},
    ];
  }, []);

  const onEnterAmount = useCallback((val?: string) => {
    if (typeof val === 'undefined') {
      setSalary(undefined);
      return;
    }
    const english = Util.Functions.ConvertArabicNumberToEnglish(val);
    if (
      !isNaN(Number(english)) &&
      Util.Functions.ValidateAmount(english, 10, 2)
    ) {
      setSalary(english);
    }
  }, []);

  const onApply = useCallback(() => {
    navigation.navigate(PrivateRoutes.ADVANCE_SALARY.WAITING);
  }, [navigation]);

  const footerProps: IScreenFooterProps = useMemo(() => {
    return {
      primaryButton: {
        label: {key: 'Apply.Button'},
        onPress: onApply,
        disabled:
          selectedPurposes.length === 0 ||
          !SadadUtils.IsAmountValid(salary ?? ''),
      },
    };
  }, [selectedPurposes, salary, onApply]);

  return {
    selectedPurposes,
    togglePurpose,
    salary,
    setSalary,
    purposeOptions,
    onEnterAmount,
    footerProps,
  };
};

export default useController;
