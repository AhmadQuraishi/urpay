// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import PageContainer from '../../../../components/PageContainer';
import {confirmationStyle} from '../../autoTopup/style';
import {View} from 'react-native';
import LabelValue from '../../../../components/LabelValue/labelValue';
import moment from 'moment';
import i18n from 'i18next';
import _ from 'lodash';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const ConfirmaMission = (props) => {
  const {AppStylesV2} = useTheme();
  const confirmationStyles = useStyle(confirmationStyle);
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const nameAr = _.values(
    _.mapValues(multiStepContext?.contextData?.familyMembers, 'nameAr.fullName')
  ).toString();
  const nameEn = _.values(
    _.mapValues(multiStepContext?.contextData?.familyMembers, 'nameEn.fullName')
  ).toString();
  const name = i18n.language === 'ar' ? nameAr : nameEn;
  const data = [
    {
      label: t('FamilyWallets.ConfirmaMission.Label1'),
      value: _.find(Util?.Constants?.MISSION_TYPE, {
        value: multiStepContext?.contextData?.missionType,
      })?.label,
      bold: true,
    },
    {
      label: 'line',
    },
    {
      label: t('FamilyWallets.ConfirmaMission.Label2'),
      value: multiStepContext?.contextData?.missionName,
      bold: true,
    },
    {
      label: 'line',
    },
    multiStepContext?.contextData?.missionType === 'Saving'
      ? {
          label: t('FamilyWallets.ConfirmaMission.Label8'),

          value: Util.Functions.MoneyFormat(
            multiStepContext?.contextData?.savingAmount
          ),
          currency: 'SAR',
          type: 'amount',
          bold: true,
        }
      : {
          label: t('FamilyWallets.ConfirmaMission.Label3'),
          value: multiStepContext?.contextData?.missionRule,
          bold: true,
        },
    {
      label: 'line',
    },
    {
      label: t('FamilyWallets.ConfirmaMission.Label4'),
      value: Util.Functions.MoneyFormat(
        multiStepContext?.contextData?.rewardAmount
      ),
      currency: 'SAR',
      type: 'amount',
      bold: true,
    },
    {
      label: 'line',
    },
    {
      label: t('FamilyWallets.ConfirmaMission.Label5'),
      value: moment(multiStepContext?.contextData?.startDate).format('ll'),
      bold: true,
    },
    {
      label: 'line',
    },
    {
      label: t('FamilyWallets.ConfirmaMission.Label6'),
      value: moment(multiStepContext?.contextData?.endDate).format('ll'),
      bold: true,
    },
    {
      label: 'line',
    },
    multiStepContext?.contextData?.familyMembers?.length > 1 && {
      label: t('FamilyWallets.ConfirmaMission.Label7'),
      value: name,
      bold: true,
    },
  ];

  return (
    <PageContainer
      {...getTestId('PageContainer.f65beafe-adfa-43c0-a35e-7987de6e827d')}
      withScroll={true}
      withPadding={false}
      bgColor={AppStylesV2.background_light}>
      <View
        {...getTestId('View.a34533a0-3729-464f-b4cd-11e53b8ebd4b')}
        style={confirmationStyles.detailsContainer}>
        <LabelValue data={data} />
      </View>
    </PageContainer>
  );
};
