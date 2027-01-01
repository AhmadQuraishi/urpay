// @flow

import getTestId from 'urpay/utils/getTestId';
import {PrivateRoutes} from '../../../../routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, TouchableOpacity} from 'react-native';
import {ListItemWithDetails} from '../../../../components/listItemWithDetails';
import type {FamilyMemberType} from '../../../../api/family.types';
import {Util} from 'urpay/utils';
import i18next from 'i18next';
import {familyMemberMapping} from '../mapping';
import type {AutoTopupMonthlyDay} from '../../FamilyWalletAutoTopup/types';
import {
  frequencyMapping,
  timeSlotMapping,
} from '../../FamilyWalletAutoTopup/mapping';
import {
  checkDisplayProfilePic,
  getMemberAvatar,
  getScheduleDescription,
} from '../../utils';
import {getKidName} from '../../utils';
import {KYCBanner} from '../../../../features/kyc/components/KYCBanner';
import {IdExpiration} from 'src/features/IdExpiration/components/IDBannarExpiration';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  item: FamilyMemberType,
  autoTopupMonthDays: Array<AutoTopupMonthlyDay>,
};

export const FamilyMemberItem = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const navigation = useNavigation();

  const {item} = props;

  const kidFullName = React.useMemo(
    () => getKidName(item),
    [i18next.language, item]
  );

  const profilePicture = React.useMemo(
    () =>
      item?.profilePicture
        ? Util.Functions.GetProfileImageURI(item?.profilePicture)
        : '',
    [item?.profilePicture]
  );

  const bgColor = React.useMemo(
    () => Util.Functions.GetNameLightBgColor(kidFullName),
    [kidFullName]
  );

  const topupsData = React.useMemo(
    () => item?.wallets?.[0]?.autoTopupDetails,
    [item?.wallets?.[0]?.autoTopupDetails]
  );

  const subTitle = React.useMemo(() => {
    if (!topupsData) {
      return '';
    }
    const {frequency, timeSlot, day} = topupsData;

    const schedule = {
      frequency: frequencyMapping[frequency],
      time: timeSlotMapping[timeSlot],
      recurringDay: frequency === 'WEEKLY' ? day?.toString() || '' : '',
      recurringDate: frequency === 'MONTHLY' ? day?.toString() || '' : '',
    };
    return getScheduleDescription(schedule, props.autoTopupMonthDays, true);
  }, [topupsData, props.autoTopupMonthDays]);

  const mappingKey = item?.freezed ? 'FROZEN' : item?.status;

  return (
    <TouchableOpacity
      {...getTestId(
        'TouchableOpacity.335154d1-f839-4f57-be54-c77e9fe1dcf5.' + props.index
      )}
      style={styles.cContainer}
      onPress={() =>
        navigation.navigate(PrivateRoutes.DASHBOARD.FAMILY_WALLET_DASHBOARD, {
          id: item?.consumerId,
        })
      }>
      <ListItemWithDetails
        index={props.index}
        {...getTestId(
          'ListItemWithDetails.5d89525a-59c1-47e1-9a62-09214a9eca2f.' +
            props.index
        )}
        icon={{
          type: checkDisplayProfilePic(
            item?.profilePicture,
            item?.showProfilePicture
          )
            ? 'img'
            : 'text',
          name: getMemberAvatar(item),
          size: 56,
          bgColor,
          color: AppStylesV2.content_inverted,
        }}
        detailsData={
          !topupsData
            ? undefined
            : [
                {
                  label: t('FWProspect.Profile.Label5'),
                  value: subTitle,
                  valueColor: AppStylesV2.content_paragraph,
                  rowLength: 72,
                },
                {
                  label: t('FWProspect.Profile.Label6'),
                  value: `${Util.Functions.MoneyFormat(
                    topupsData?.amount?.value
                  )}`,
                  currency: t('general.sar'),
                  type: 'amount',
                  amountBold: false,
                  size: '12',
                  valueColor: AppStylesV2.content_paragraph,
                },
              ]
        }
        mainText={kidFullName}
        tag={{
          textColor: familyMemberMapping[mappingKey]?.color?.textColor,
          text: t(familyMemberMapping[mappingKey]?.label),
          bgColor: familyMemberMapping[mappingKey]?.color?.background,
        }}
        bottomSectionAmount={{
          amount: item?.wallets?.[0]?.availableBalance,
          currency: t('general.sar'),
        }}
      />
      <KYCBanner
        isParentKidRelatedBanner={true}
        isPartOfCard={true}
        kidDetails={item}
      />
      <IdExpiration
        kidDetails={item}
        isItDisplayedInMainDashBoard={false}
        isPartOfCard={true}
      />
    </TouchableOpacity>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    listStyle: {backgroundColor: AppStylesV2.background_default},
    circle: {
      borderRadius: 42,
      width: 42,
      height: 42,
      backgroundColor: AppStylesV2.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height,
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    stepperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    cContainer: {
      marginVertical: 10,
      borderRadius: 20,
      backgroundColor: AppStylesV2.background_light,
    },
  });
