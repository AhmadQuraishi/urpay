// @flow

import type {
  CreateAutoTopupResType,
  FamilyMemberType,
} from 'src/api/family.types';

import {MultiStepFlowContext, PageSpace} from '../../../../components';
import {Avatar} from '../../../../components/Avatar';
import {SuccessScreenV2} from '../../../../components/SuccessScreen';
import Text from '../../../../components/TextV2';
import {StackActions, useNavigation} from '@react-navigation/core';

import i18n from 'i18next';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, View} from 'react-native';
import {useSelector} from 'react-redux';
import {getFamilyDetails} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import {getKidName} from '../../utils';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {useCheckFamily} from 'src/hooks/useCheckFamily';

const {height} = Dimensions.get('window');

export const AutoTopupSuccess = (): React.Node => {
  const styles = useStyle(style);
  const [loading, setLoading] = React.useState(false);

  const familyDetails = useSelector(getFamilyDetails);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {checkFamily} = useCheckFamily();

  const onSubmit = async () => {
    setLoading(true);
    await checkFamily();
    navigation.dispatch(StackActions.pop(3));
    setLoading(false);
  };

  const state =
    React.useContext<FamilyWalletAutoTopupContext>(MultiStepFlowContext);

  const {
    amount,
    submitting,
    setSubmitting,
    forceResend,
    setForceResend,
    selectedKids,
    schedule,
    autoTopupResult,
    doesAutoTopupExist,
  } = state;

  const selectedFamilyMembers = React.useMemo(
    () =>
      familyDetails.familyMembers
        ? familyDetails.familyMembers.filter((item) =>
            selectedKids.includes(item.consumerId)
          )
        : [],
    [familyDetails.familyMembers, selectedKids]
  );

  return (
    <View style={{height: '100%'}}>
      <SuccessScreenV2
        {...getTestId('SuccessScreen.becbd177-2ad0-4b37-9e9f-5f4901b59c75')}
        title={t('FamilyWSuccessMsg.Title')}
        subTitle={t('FamilyWSuccessMsg.des', {
          Value: Util.Constants.AUTO_TOPUP_FREQUENCY.find(
            (item) => item.value === schedule.frequency
          )?.label,
        })}
        description={t('FamilyWSuccessMsg.Label')}
        amount={Number(amount)}
        btn={{label: t('General.Done'), action: onSubmit, loading: loading}}
        style={{
          minHeight: Util.Functions.GetDeviceDimensions().height - 10,
          height: 'auto',
        }}>
        <View
          style={styles.rowContainer}
          {...getTestId('View.fdd10e6d-bd99-4456-bd1b-0a0f2471658d')}>
          {[...selectedFamilyMembers].map((item, index) => (
            <FamilyMemberItem
              index={index}
              {...getTestId(
                'FamilyMemberItem.31af17f6-f8a1-43c4-9beb-82f9a7e54e05'
              )}
              key={item.consumerId}
              item={item}
              autoTopupResult={autoTopupResult}
              doesAutoTopupExist={doesAutoTopupExist}
            />
          ))}
        </View>
      </SuccessScreenV2>
    </View>
  );
};

type FamilyMemberProps = {
  item: FamilyMemberType,
  autoTopupResult: CreateAutoTopupResType['body']?.['familyAutoTopupConfigCreateResponses'],
  doesAutoTopupExist: boolean,
  index?: number,
};

const FamilyMemberItem = (props: FamilyMemberProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const {item, autoTopupResult} = props;
  const fullName = getKidName(item);
  const {statusCode} =
    autoTopupResult?.find(
      (value) => value.familyMemberWalletNumber === item.wallets[0].walletNumber
    ) || {};
  const profilePicture = item.profilePicture
    ? Util.Functions.GetProfileImageURI(item.profilePicture)
    : '';
  return (
    <View
      {...getTestId(
        'View.26eb94a6-6346-45d7-bc47-2af326f4925d.' +
          (props.index?.toString() || 0)
      )}
      key={item.consumerId}
      style={styles.itemContainer}>
      <Avatar
        type={item.profilePicture ? 'img' : 'text'}
        name={
          profilePicture
            ? profilePicture
            : i18n.language === 'ar'
              ? item?.nameAr?.fullName
              : item?.nameEn?.fullName
        }
        size={56}
        bgColor={Util.Functions.GetNameLightBgColor(fullName)}
        color={AppStylesV2.content_inverted}
        disabled
      />
      <PageSpace
        {...getTestId(
          'PageSpace.7d4449ae-74a9-4ea1-bb1e-39a99517590a.' +
            (props.index?.toString() || 0)
        )}
        size={10}
      />
      <Text
        {...getTestId(
          'Text.09ca18e3-2091-4042-9bc9-b15a85afee5d.' +
            (props.index?.toString() || 0)
        )}
        weight="light"
        size="12"
        align="center"
        numberOfLines={1}
        color={AppStylesV2.content_inverted}>
        {fullName}
      </Text>
      {props.doesAutoTopupExist ? null : statusCode !== 'I000000' ? (
        <Text
          {...getTestId(
            'Text.12a6fa95-4975-44d6-b47d-2e236ddc0088.' +
              (props.index?.toString() || 0)
          )}
          weight="light"
          size="12"
          color={AppStylesV2.content_negative}>
          {t('FamilyWUpdaTop.ErrorMsg2')}
        </Text>
      ) : null}
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    lottieStyle: {alignSelf: 'center', width: 200, height: 200},
    itemContainer: {alignItems: 'center'},
    rowContainer: {
      flexWrap: 'wrap',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
    },
    buttonView: {marginVertical: 6},
    container: {
      height,
      paddingTop: AppStylesV2.tabs_height * 1.5,
    },
    mainContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    icon: {
      alignSelf: 'center',
      width: 180,
      height: 180,
    },
    currency: {
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
