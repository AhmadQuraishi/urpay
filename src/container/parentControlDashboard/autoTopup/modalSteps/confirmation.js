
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
import { useTheme } from 'src/Theme/useTheme';

export const Confirmation = (props) => {

  const {AppStylesV2} = useTheme()
  const multiStepContext: AutoTopupModalContext =
    React.useContext(MultiStepFlowContext);
  const {t, i18n} = useTranslation();

  moment.locale("en");

  const data = [
    {
      label: t('family.autoTopup.amount'),
      value: Util.Functions.MoneyFormat(multiStepContext.topupData.amount),
      currency: 'SAR',
      type: 'amount',
      bold: true,
    },
    {label: 'line', value: '', bold: false},
    {
      label: t('family.autoTopup.duration'),
      value: t('family.autoTopup.' + multiStepContext.topupData.durationType),
      bold: true,
    },
    {label: 'line', value: '', bold: false},
    multiStepContext.topupData.durationType !== 'DAILY'
      ? {
          label: t('family.autoTopup.selectedTime'),
          value:
            multiStepContext.topupData.durationType === 'WEEKLY'
              ? moment.weekdays()[multiStepContext.topupData.durationValue - 1]
              : multiStepContext.topupData.durationValue,
          bold: true,
        }
      : null,
    multiStepContext.topupData.durationType !== 'DAILY'
      ? {label: 'line', value: '', bold: false}
      : null,
    multiStepContext.topupData.otherMembers.length + 1 > 1
      ? {
          label: t('family.autoTopup.members'),
          value: multiStepContext.topupData.otherMembers.length + 1,
          bold: true,
        }
      : null,
  ];

  return (
    <PageContainer

{...getTestId('PageContainer.2070c43e-8943-4017-a453-cf6b35e4e318')}
      withScroll={false}
      withPadding={false}
      bgColor={AppStylesV2.background_light}
      style={confirmationStyle.pageContainer}>
      <View
{...getTestId('View.d75f8d23-278f-48ff-8249-461b038336ec')}
 style={confirmationStyle.detailsContainer}>
        <LabelValue data={data.filter((d) => !!d)} />
      </View>
    </PageContainer>
  );
};
