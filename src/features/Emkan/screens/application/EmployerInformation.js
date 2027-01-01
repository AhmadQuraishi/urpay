//@flow

import type {EmkanContext, EmployerInformationType} from '../../types';
import type {Node} from 'react';

import {TextInputField} from '../../../../components/InputFieldsV2';
import {SelectInput} from '../../../../components/InputFieldsV2/SelectInput';
import {DatePicker} from '../../../../components/InputFieldsV2/datePicker';
import {MultiStepFlowContextV2} from '../../../../components/MultiStepFlowV2/multiStepFlowV2';
import {PageSpace} from '../../../../components/PageSpace/pageSpace.tsx';
import {Switcher} from '../../components/EmkanSwitcher';
import {ScrollViewWrapper} from '../../components/ScrollViewWrapper';

import moment from 'moment';
import * as React from 'react';
import {Fragment, useCallback, useContext, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const EmployerInformation = (): Node => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const {bottom} = useSafeAreaInsets();

  const {employerInfo, employerInfoDataset, setEmployerInfo} =
    useContext<EmkanContext>(MultiStepFlowContextV2);

  const onChangeValue = useCallback(
    (value: string | boolean, type: $Keys<EmployerInformationType>) => {
      const key = (type: string);
      setEmployerInfo((prevState) => ({...prevState, [key]: value}));
    },
    [setEmployerInfo]
  );

  const handleDepartmentChange = useCallback(
    (value: string) => {
      setEmployerInfo((prevState) => ({...prevState, department: value}));
    },
    [setEmployerInfo]
  );

  return useMemo(() => {
    return (
      <ScrollViewWrapper>
        <PageSpace size={16} />
        <TextInputField
          value={t('general.employmentStatus.governmentSector')}
          label={t('Emkan.EmoInfo.Label1')}
          disabled
        />
        <PageSpace size={16} />
        <SelectInput
          type="searchable"
          field={{value: employerInfo.department}}
          onValueChange={handleDepartmentChange}
          options={employerInfoDataset.department}
          header={t('Emkan.EmoInfo.Label2')}
          placeholder={t('Emkan.EmoInfo.Label2')}
          label={t('Emkan.EmoInfo.Label2')}
        />
        <PageSpace size={16} />
        <DatePicker
          placeholder=""
          label={t('Emkan.EmoInfo.Label3')}
          field={
            employerInfo.dateOfHire
              ? {
                  value: moment(employerInfo.dateOfHire, 'DD.MM.YYYY')
                    .locale('en')
                    .toDate(),
                }
              : undefined
          }
          onChange={(value) =>
            onChangeValue(
              moment(value).locale('en').format('DD.MM.YYYY'),
              'dateOfHire'
            )
          }
          icon="datePicker"
          iconHeight={24}
          iconWidth={24}
          iconFill={AppStylesV2.light}
          maxAllowed={new Date()}
        />

        <PageSpace size={16} />

        <Switcher
          value={employerInfo.isMilitary}
          onChange={() => {
            onChangeValue(!employerInfo.isMilitary, 'isMilitary');
            onChangeValue('', 'militaryDepartment');
          }}
          label={t('Emkan.EmoInfo.Toggle')}
        />

        {employerInfo.isMilitary ? (
          <Fragment>
            <PageSpace size={16} />
            <SelectInput
              type="searchable"
              field={{value: employerInfo.militaryDepartment}}
              onValueChange={(value) =>
                onChangeValue(value, 'militaryDepartment')
              }
              options={employerInfoDataset.militaryDepartment}
              header={t('Emkan.EmoInfo.Label2')}
              placeholder={t('Emkan.EmoInfo.Label2')}
              label={t('Emkan.EmoInfo.Label2')}
            />
          </Fragment>
        ) : null}
      </ScrollViewWrapper>
    );
  }, [bottom, onChangeValue, employerInfo, employerInfoDataset, t]);
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    toggleText: {marginTop: 10},
    container: {paddingTop: AppStylesV2.page_padding},
  });
