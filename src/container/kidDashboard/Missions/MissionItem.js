import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useState} from 'react';
import missionStyles from './style';
import Card from '../../../components/Card';
import {View} from 'react-native';
import Icon from '../../../components/Icons';
import Text from '../../../components/Text';
import {PageSpace} from '../../../components/PageSpace/pageSpace';
import {ProgressBar} from '../../../components/ProgressBar';
import moment from 'moment';
import {useTranslation} from 'react-i18next';
import Images from 'src/components/images';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

export const statusHandler = (status, missionType) => {
  const {AppStylesV2} = useTheme();

  if (missionType === 'SAVING' && status === 'STARTED') {
    let tab = status === 'STARTED' ? 'Tab2' : 'Tab3';
    return {
      status: `FamilyWallets.Missions.${tab}`,
      color: AppStylesV2.new_color_64,
      ButtonText: 'FamilyWallets.MissionDet.ActionButton2',
      buttonIcon: 'MissionGiftButton',
      canComment: true,
      haveButton: false,
      isSaving: false,
    };
  } else {
    switch (status) {
      case 'NOT_STARTED':
        return {
          status: 'FamilyWallets.Missions.Tab5',
          color: AppStylesV2.content_paragraph,
          icon: 'MissionNotStarted',
          Title: 'FamilyWallets.NotStaetedMission.Title',
          Description: 'FamilyWallets.NotStaetedMission.Description',
          canComment: false,
          isSaving: false,
        };
      case 'STARTED':
        return {
          status: 'FamilyWallets.Missions.Tab3',
          color: AppStylesV2.new_color_64,
          icon: 'MissionMark',
          isSaving: false,
          haveButton: true,
          Description: 'FamilyWallets.MissionDet.Description',
          ButtonText: 'FamilyWallets.MissionDet.ActionButton',
          buttonIcon: 'MissionMarkButton',
          canComment: true,
        };
      case 'REWARD_INITIATED':
        return {
          status: 'FamilyWallets.Missions.Tab11',
          color: AppStylesV2.new_color_57,
          //icon: 'MissionGift',
          //Description: 'FamilyWallets.MissionDet.Description2',
          ButtonText: 'FamilyWallets.MissionDet.ActionButton2',
          buttonIcon: 'MissionGiftButton',
          canComment: true,
          haveButton: false,
          isSaving: missionType === 'SAVING',
        };
      case 'ACHIEVED':
        return {
          status:
            missionType === 'SAVING'
              ? 'FamilyWallets.Missions.Tab13'
              : 'FamilyWallets.Missions.Tab11',
          color: AppStylesV2.new_color_57,
          icon: 'MissionGift',
          Description: 'FamilyWallets.MissionDet.Description2',
          ButtonText: 'FamilyWallets.MissionDet.ActionButton2',
          buttonIcon: 'MissionGiftButton',
          canComment: true,
          haveButton: true,
          isSaving: missionType === 'SAVING',
        };
      case 'NOT_ACHIEVED':
        return {
          status: 'FamilyWallets.Missions.Tab9',
          color: AppStylesV2.new_color_65,
          icon: 'MissionFailed',
          Title: 'FamilyWallets.KidStatus1.Title',
          Description: 'FamilyWallets.KidStatus1.Description',
          canComment: false,
          isSaving: missionType === 'SAVING',
        };
      case 'REJECTED':
        return {
          status: 'FamilyWallets.Missions.Tab7',
          color: AppStylesV2.new_color_65,
          icon: 'MissionFailed',
          Title: 'FamilyWallets.KidStatus1.Title',
          Description: 'FamilyWallets.KidStatus1.Description',
          canComment: false,
          isSaving: missionType === 'SAVING',
        };
      case 'REWARDED':
        return {
          status: 'FamilyWallets.Missions.Tab4',
          color: AppStylesV2.new_color_66,
          icon: 'MissionDone',
          Title: 'FamilyWallets.KidStatus2.Title',
          Description: 'FamilyWallets.KidStatus2.Description',
          canComment: false,
          isSaving: missionType === 'SAVING',
        };
      default:
        return {
          status: status,
          color: AppStylesV2.new_color_64,
          icon: 'MissionMark',
          canComment: false,
          isSaving: missionType === 'SAVING',
        };
    }
  }
};

function MissionItem(props) {
  const {AppStylesV2} = useTheme();
  const missionStyle = useStyle(missionStyles);
  const [mission] = useState(props.mission);
  const [updateState, setUpdate] = useState(0);
  const {t} = useTranslation();
  const progressBarHandle = (start, end) => {
    const startDate = moment(start);
    const endDate = moment(end);
    endDate.diff(moment(), 'days');
    endDate.diff(startDate, 'days');
    return (
      Math.round(((moment() - startDate) / (endDate - startDate)) * 100) + '%'
    );
  };
  useEffect(() => {
    setUpdate(updateState + 1);
  }, [mission]);

  const getIconName = (iconName) => `Missions#${iconName}Circle`;

  return (
    <View
      {...getTestId('View.849297c0-464c-43e9-a106-41c8672c31ee')}
      style={[
        missionStyle.mainContainer,
        props.isOpen ? {marginBottom: '-1%'} : null,
      ]}>
      <Card
        style={[
          missionStyle.cardContainer,
          props.isOpen
            ? {
                marginBottom: '-1%',
                borderBottomEndRadius: 0,
                borderBottomStartRadius: 0,
              }
            : null,
        ]}
        isDisabled={false}>
        <View
          {...getTestId('View.7f91dff6-3d01-4222-ab48-4435e200f928')}
          style={missionStyle.cadHed}>
          <View
            {...getTestId('View.dc887cc4-6cda-45e4-bc61-2e5d0befbfb9')}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <View {...getTestId('View.d83e6bc6-3a9f-456e-830b-60c867b85645')}>
              <Icon
                {...getTestId('Icon.65ae95bf-28e6-462a-ac50-4fb0596e6c6e')}
                name={getIconName(mission?.missionType.toLowerCase())}
                width={40}
                height={40}
              />
              {mission?.missionStatus === 'ACHIEVED' ? (
                <View
                  {...getTestId('View.8dc6e171-f5e5-47cb-bdd5-20ff598cf2b8')}
                  style={[
                    missionStyle.iconStatus,
                    {backgroundColor: AppStylesV2.new_color_57},
                  ]}
                />
              ) : mission?.missionStatus === 'REWARDED' ? (
                <Images
                  {...getTestId('Images.231df3d2-8837-4ef8-9df0-1f504cf7dc2c')}
                  name={'FullStar'}
                  width={1}
                  height={1}
                  style={missionStyle.imageContainer}
                />
              ) : null}
            </View>
            <Text
              {...getTestId('Text.d01a049e-1f4b-47f3-86d0-17297394b39b')}
              color={AppStylesV2.content_heading}
              weight={'bold'}
              align={'center'}
              size={6.5}
              style={{marginLeft: 5}}>
              {mission?.missionName}
            </Text>
          </View>
          <Text
            {...getTestId('Text.bcb9ca86-b3a3-4b24-a038-ee7ece767335')}
            color={AppStylesV2.content_heading}
            weight={'bold'}
            align={'center'}
            size={6.5}>
            {'SAR  ' + mission?.rewardAmount}
          </Text>
        </View>
        <PageSpace
          {...getTestId('PageSpace.11c77dca-d5b4-4553-a682-b63c9bb7398b')}
        />
        <View
          {...getTestId('View.268bdd08-ba72-4717-911b-91419db21dff')}
          style={{
            width: '100%',
            alignItems: 'flex-start',
          }}>
          <Text
            {...getTestId('Text.c3d9ea60-3ffc-4c7d-a632-2c98d37e32ee')}
            color={AppStylesV2.content_heading}
            weight={'light'}
            align={'center'}
            size={3}>
            {mission?.missionType === 'SAVING'
              ? 'SAR  ' + mission?.savingAmount
              : mission?.missionRule}
          </Text>
        </View>
        <PageSpace
          {...getTestId('PageSpace.f446529b-b915-4672-9bd5-aa060bc7eefd')}
        />
        <View
          {...getTestId('View.2d50b763-5e1b-4b27-9ce4-963c0c2fb6c5')}
          style={{
            width: '100%',
            alignItems: 'flex-end',
          }}>
          <Text
            {...getTestId('Text.074568cd-dcfd-46c7-ac95-903b7584db42')}
            color={statusHandler(mission?.missionStatus)?.color}
            weight={'regular'}
            align={'center'}
            size={4}>
            {t(statusHandler(mission?.missionStatus)?.status)}
          </Text>
        </View>
        <PageSpace
          {...getTestId('PageSpace.811efa8c-df62-4921-85fd-d441a3da1bfc')}
        />
        <ProgressBar
          startColor={statusHandler(mission?.missionStatus)?.color}
          endColor={statusHandler(mission?.missionStatus)?.color}
          percentage={
            mission?.missionStatus !== 'STARTED'
              ? '100%'
              : progressBarHandle(mission?.startDate, mission?.endDate)
          }
          style={{height: 15, borderRadius: 15}}
        />
        <PageSpace
          {...getTestId('PageSpace.b0526308-2d41-4bb3-802f-73529e83cfd5')}
        />

        <View
          {...getTestId('View.7595ad0c-c502-4c17-9067-d36e3900dc14')}
          style={missionStyle.cadHed}>
          <Text
            {...getTestId('Text.fe28be8d-7e3f-4988-8d1c-6ef07a0a9582')}
            color={AppStylesV2.content_paragraph}
            weight={'regular'}
            align={'center'}
            size={3}>
            {`${t('FamilyWallets.Missions.Label1')}: ${moment(
              mission?.startDate
            ).format('MMM DD')}`}
          </Text>
          <Text
            {...getTestId('Text.881cb1bc-4d72-41b6-9170-48c326cc07ce')}
            color={AppStylesV2.content_paragraph}
            weight={'regular'}
            align={'center'}
            size={3}>
            {`${t('FamilyWallets.Missions.Label2')}: ${moment(
              mission?.endDate
            ).format('MMM DD')}`}
          </Text>
        </View>
      </Card>
    </View>
  );
}

export default MissionItem;
