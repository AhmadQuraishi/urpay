//@flow

import type {EmkanContext, PersonalInformationType} from '../../types';
import type {Node} from 'react';

import {SelectInput} from '../../../../components/InputFieldsV2/SelectInput';
import {MultiStepFlowContextV2} from '../../../../components/MultiStepFlowV2/multiStepFlowV2';
import {PageSpace} from '../../../../components/PageSpace/pageSpace.tsx';
import {Switcher} from '../../components/EmkanSwitcher';

import * as React from 'react';
import {Fragment, useCallback, useContext, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {ScrollViewWrapper} from '../../components/ScrollViewWrapper';
import {useStyle} from 'src/Theme/useStyle';

export const PersonalInformation = (): Node => {
  const {t} = useTranslation();

  const {bottom} = useSafeAreaInsets();
  const styles = useStyle(style);

  const {personalInfo, personalInfoDataset, setPersonalInfo} =
    useContext<EmkanContext>(MultiStepFlowContextV2);

  const onChangeValue = useCallback(
    (value: string | boolean, type: $Keys<PersonalInformationType>) => {
      const key = (type: string);
      setPersonalInfo((prevState) => ({...prevState, [key]: value}));
    },
    [setPersonalInfo]
  );

  return useMemo(() => {
    return (
      <ScrollViewWrapper>
        {Object.keys(personalInfoDataset).map((type, index) => {
          const text = t(`Emkan.PersInfo.Label${index + 1}`);
          const selectedValue = personalInfo[type];
          return (
            <Fragment key={type}>
              <PageSpace size={16} />
              <SelectInput
                type="searchable"
                field={{value: selectedValue}}
                options={personalInfoDataset[type]}
                onValueChange={(value) => onChangeValue(value, type)}
                header={text}
                placeholder={text}
                label={text}
              />
            </Fragment>
          );
        })}
        <PageSpace size={4} />
        <Switcher
          value={personalInfo.isPolitician}
          onChange={() =>
            onChangeValue(!personalInfo.isPolitician, 'isPolitician')
          }
          label={t('Emkan.PersInfo.Toggle1')}
        />

        <PageSpace size={16} />

        <Switcher
          value={personalInfo.isTrueBeneficiary}
          onChange={() =>
            onChangeValue(!personalInfo.isTrueBeneficiary, 'isTrueBeneficiary')
          }
          label={t('Emkan.PersInfo.Toggle2')}
        />
      </ScrollViewWrapper>
    );
  }, [personalInfo, personalInfoDataset, t, onChangeValue, bottom]);
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    toggleText: {marginTop: 10},
    container: {
      paddingTop: AppStylesV2.page_padding,
    },
    row: {alignItems: 'center', gap: 10, flexDirection: 'row'},
  });
