// @flow

import getTestId from 'urpay/utils/getTestId';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import * as React from 'react';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../../../routes/RoutesList';
import type {DependentProspectType} from '../../../../api/family.types';
import {Util} from 'urpay/utils';
import moment from 'moment';
import {dependentProspectMapping} from '../mapping';
import {ListItemWithDetails} from '../../../../components/listItemWithDetails';
import {getKidName} from '../../utils';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const DependentProspectItem = ({
  item,
}: {
  item: DependentProspectType,
}): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();

  const kidFullName = getKidName(item?.verificationDetails, {
    ar: 'consumerNameAr',
    en: 'consumerNameEn',
  });

  const fullName = {
    ar: item.verificationDetails.consumerNameAr.fullName,
    en: item.verificationDetails.consumerNameEn.fullName,
  };

  const onPress = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.FAMILY_WALLET_DETAILS, {
      prospectId: item.prospectId,
    });
  };

  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.9b93a1a0-e53c-4041-bff4-ba343eaff9c2')}
      style={styles.container}
      onPress={onPress}>
      <ListItemWithDetails
        {...getTestId(
          'ListItemWithDetails.566271bc-8e83-4872-a8fc-f976dbc1c028'
        )}
        icon={{
          type: 'text',
          name: languageUtil.translate(fullName),
          size: 56,
          bgColor: Util.Functions.GetNameLightBgColor(kidFullName),
          color: AppStylesV2.content_inverted,
        }}
        mainText={languageUtil.translate(fullName)}
        detailsData={[
          {
            label: t('FamilyWallets.Members.Label1'),
            value: moment(item.creationDateAndTime, 'YYYY-MM-DD HH:mm:ss')
              .locale('en')
              .format('DD.MM.YYYY hh:mmA'),
          },
          {label: t('FamilyWallets.Members.Label'), value: item.mobileNumber},
        ]}
        tag={{
          textColor: dependentProspectMapping[item.status].color.textColor,
          text: t(dependentProspectMapping[item.status].label),
          bgColor: dependentProspectMapping[item.status].color.background,
        }}
      />
    </TouchableOpacity>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      marginVertical: 10,
      borderRadius: 20,
      backgroundColor: AppStylesV2.background_light,
    },
  });
