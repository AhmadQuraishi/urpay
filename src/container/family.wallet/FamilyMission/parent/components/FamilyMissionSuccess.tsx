import getTestId from 'urpay/utils/getTestId';
import {FC, useContext, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, View} from 'react-native';
import {useSelector} from 'react-redux';
import type {
  CreateFamilyMissionResType,
  FamilyMemberType,
} from '../../../../../api/family.types';
import {Avatar} from '../../../../../components/Avatar';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import {PageSpace} from '../../../../../components/PageSpace/pageSpace';
import Text from '../../../../../components/TextV2';
import i18n from '../../../../../i18next/i18n';
import type {ReducerTypes} from 'urpay/redux/types';
import {Util} from '../../../../../util';
import type {FamilyMissionContext} from '../types';
import {SuccessScreenV2} from 'src/components/SuccessScreen';
import {getKidName} from 'src/container/family.wallet/utils';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  data: CreateFamilyMissionResType;
  isEdit?: boolean;
};

const {height} = Dimensions.get('window');

export const FamilyMissionSuccess: FC<Props> = ({data, isEdit}) => {
  const styles = useStyle(style);
  const familyDetails = useSelector((data: ReducerTypes) => data.FamilyDetails);
  const {t} = useTranslation();

  const state = useContext<FamilyMissionContext>(MultiStepFlowContext as any);

  const {familyMembers, clearState} = state;

  const selectedFamilyMembers = useMemo(
    () =>
      familyDetails?.familyMembers
        ? familyDetails.familyMembers.filter((item) =>
            familyMembers.includes(item.consumerId)
          )
        : [],
    [familyDetails?.familyMembers, familyMembers]
  );

  return (
    <View style={{height: '100%'}}>
      <SuccessScreenV2
        {...getTestId('SuccessScreen.0906aa08-50bc-4dd3-9fb6-5ce21d22a192')}
        title={t('SuccessMsg.Title')}
        description={t(
          isEdit ? 'SubscriptionSuccEdi.SuccessMsg' : 'FMission.SuccessMsg'
        )}
        btn={{label: t('General.Done'), action: () => clearState(true, true)}}
        style={{
          minHeight: Util.Functions.GetDeviceDimensions().height,
          height: 'auto',
        }}>
        <View
          style={styles.rowContainer}
          {...getTestId('View.faee0f98-138d-4151-8d96-b7fbcf923995')}>
          {selectedFamilyMembers.map((item, index) => {
            const showError = data.familyMissions.some(
              (v) =>
                v.familyMemberConsumerId === item.consumerId &&
                v.responseStatusCode !== 'SUCCESS'
            );
            return (
              <FamilyMemberItem
                index={index}
                {...getTestId(
                  'FamilyMemberItem.903fcca8-021b-49cd-bb7c-f5a6c199252e'
                )}
                key={item.consumerId}
                item={item}
                showError={showError}
              />
            );
          })}
        </View>
      </SuccessScreenV2>
    </View>
  );
};

type FamilyMemberProps = {
  item: FamilyMemberType;
  showError: boolean;
};

const FamilyMemberItem = (props: FamilyMemberProps) => {
  const {t} = useTranslation();
  const {item, showError} = props;
  const fullName = getKidName(item);
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const profilePicture = item.profilePicture
    ? Util.Functions.GetProfileImageURI(item.profilePicture, 'small', false)
    : '';
  return (
    <View
      {...getTestId('View.de50b999-cbe1-49d6-9262-2804acecd6c8')}
      key={item.consumerId}
      style={styles.itemContainer}>
      <Avatar
        type={item.profilePicture ? 'img' : 'text'}
        name={profilePicture ? profilePicture : fullName}
        size={56}
        bgColor={Util.Functions.GetNameLightBgColor(fullName)}
        color={AppStylesV2.content_inverted}
        disabled
      />
      <PageSpace
        {...getTestId('PageSpace.f63b32b0-1d31-4398-b232-467ed233a31d')}
        size={10}
      />
      <Text
        {...getTestId('Text.cb739f13-6f8e-4450-9033-b2d7e60dcf8a')}
        weight="light"
        size="12"
        align="center"
        numberOfLines={1}
        color={AppStylesV2.content_inverted}>
        {fullName}
      </Text>
      {showError ? (
        <Text
          {...getTestId('Text.5e399310-3d3e-4583-bd03-feb546aabbf1')}
          size="12"
          align="center"
          color={AppStylesV2.content_negative}
          style={styles.errorText}>
          {t('FW.FMissionMem.ErrorMsg')}
        </Text>
      ) : null}
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    errorText: {position: 'absolute', bottom: -50},
    lottieStyle: {alignSelf: 'center', width: 200, height: 200},
    itemContainer: {alignItems: 'center', marginTop: 50},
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
