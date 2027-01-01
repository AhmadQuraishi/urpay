
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import PageContainer from '../../../../components/PageContainer';
import LabelValue from '../../../../components/LabelValue/labelValue';
import {Util} from 'urpay/utils';
import type {AutoTopupModalContext} from '../autoTopupModal';
import {confirmationStyle} from '../style';
import moment from 'moment/moment';
import Text from '../../../../components/Text';
import Switcher from '../../../../components/inputFields/Switcher';
import {useTopupUpdate} from '../hooks/useTopupUpdate';
import {Loader} from '../../../../components/Loader';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

export const EditPreview = (props) => {

  const {AppStylesV2} = useTheme()
  const confirmationStyles = useStyle(confirmationStyle)
  const multiStepContext: AutoTopupModalContext =
    React.useContext(MultiStepFlowContext);
  const {updateAutoTopupLoading, updateAutoTopup} = useTopupUpdate();

  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();

  moment.locale(i18n.language);

  const data = [
    {
      label: t('family.autoTopup.amount'),
      value: Util.Functions.MoneyFormat(multiStepContext.defaultData.amount),
      currency: 'SAR',
      type: 'amount',
      bold: true,
    },
    {label: 'line', value: '', bold: false},
    {
      label: t('family.autoTopup.duration'),
      value: t('family.autoTopup.' + multiStepContext.defaultData.durationType),
      bold: true,
    },
    multiStepContext.defaultData?.durationType !== 'DAILY'
      ? {label: 'line', value: '', bold: false}
      : null,
    multiStepContext.defaultData?.durationType !== 'DAILY'
      ? {
          label: t('family.autoTopup.selectedTime'),
          value:
            multiStepContext.defaultData.durationType === 'WEEKLY'
              ? moment.weekdays()[
                  multiStepContext.defaultData.durationValue - 1
                ]
              : multiStepContext.defaultData.durationValue,
          bold: true,
        }
      : null,
    {label: 'line', value: '', bold: false},
    {
      label: t('family.autoTopup.lastRunDateAndTime'),
      value: multiStepContext.defaultData.lastRunDateAndTime
        ? moment(multiStepContext.defaultData.lastRunDateAndTime).format(
            'D/M/YY hh:mm A',
          )
        : '-',
      bold: true,
    },
    {label: 'line', value: '', bold: false},
    {
      label: t('family.autoTopup.status'),
      value: (
        <Text

{...getTestId('Text.1877d2c7-ccb0-4e70-94a8-c90e33255e42')}
          size={6}
          color={
            multiStepContext.topupData.status == 'ACTIVE' ? AppStylesV2.content_positive : AppStylesV2.content_negative
          }>
          {t('family.autoTopup.' + multiStepContext.topupData.status)}
        </Text>
      ),
      bold: true,
    },
    {label: 'line', value: '', bold: false},
  ];

  return (
    <PageContainer

{...getTestId('PageContainer.afd33d1f-68ca-4fdb-bb45-ee03412c4872')}
      withScroll={false}
      withPadding={false}
      bgColor={AppStylesV2.background_light}
      style={confirmationStyles.pageContainer}>
      <View
{...getTestId('View.2e23cd59-3a36-474d-9167-e3528a2c52c4')}
 style={confirmationStyles.detailsContainer}>
        <LabelValue data={data.filter((d) => !!d)} />
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Switcher

{...getTestId('Switcher.d0aa50ae-2bef-4359-ba08-a091e477059f')}
            value={multiStepContext.topupData.status == 'ACTIVE'}
            upperFunction={async (checked) => {
              let reqData = {
                id: multiStepContext.defaultData.id,
                status: checked ? 'ACTIVE' : 'DISABLED',
              };
              if (checked) {
                reqData = {
                  ...multiStepContext.defaultData,
                  ...reqData,
                };
              }
              const isSuccess = await updateAutoTopup(reqData);

              if (isSuccess) {
                multiStepContext.updateContextData({
                  status: checked ? 'ACTIVE' : 'INACTIVE',
                });
                props.onAutoTopupUpdated();
                const msgKey = checked ? 'enabledMsg' : 'disabledMsg';
                dispatch(SetToast(t('family.autoTopup.' + msgKey), 'success'));
              }
            }}
          />
          <Text
{...getTestId('Text.fafe20f8-e36c-428e-ae03-5aa769b999b8')}
 size={6}> {t('family.autoTopup.statusSwitch')} </Text>
        </View>
      </View>
      <Loader
{...getTestId('Loader.cb4e45f2-bcd0-4780-b066-f70c9b43556f')}
 visible={updateAutoTopupLoading} />
    </PageContainer>
  );
};
