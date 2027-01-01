// @flow

import getTestId from 'urpay/utils/getTestId';
import moment from 'moment';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {Image, StyleSheet, View} from 'react-native';
import {SvgXml} from 'react-native-svg';
import type {FamilyMission} from '../../../../api/family.types';
import Card from '../../../../components/CardV2';
import Icon from '../../../../components/IconsV2';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import Text from '../../../../components/TextV2';
import type {FamilyMissionType} from '../../../../hooks/useFamilyMissionTypes';
import {familyMissionStatusMapping} from '../familyMissionStatusMapping';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onPress: (item: FamilyMission) => Promise<void> | void;
  tapeIndex: number;
  endDate: string;
  item: FamilyMission;
  missionTypes: FamilyMissionType[];
  index: number;
};

const CloseandActiveMission = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {item, missionTypes} = props;
  const missionType = missionTypes.find(
    ({key}) => key?.toUpperCase() === item?.missionType?.toUpperCase()
  );

  const {url} =
    missionType?.themes.find((v) => v.id === item?.missionIconId) || {};
  const {t} = useTranslation();
  const RenderStatus = ({status}: {status: FamilyMission['missionStatus']}) => {
    const {bgColor, title, iconName, textColor} =
      familyMissionStatusMapping[status];
    return (
      <View
        {...getTestId(
          'View.8830f1b3-f445-4eab-8130-1905760d12bd.' + props.index
        )}
        style={[style.statusView, {backgroundColor: bgColor}]}>
        <Icon
          {...getTestId(
            'Icon.69f18271-6c6a-4944-98f5-b56857bab0b5.' + props.index
          )}
          name={iconName}
          width={14}
          height={14}
          fill={AppStylesV2.content_negative}
        />
        <Text
          {...getTestId(
            'Text.c7e65c21-4694-460a-90f4-ff23a9a59f42.' + props.index
          )}
          size={'12'}
          weight={'regular'}
          color={textColor}
          style={{marginLeft: 3}}>
          {t(title)}
        </Text>
      </View>
    );
  };

  if (!missionType) {
    return <></>;
  }

  return (
    <>
      <Card
        index={props.index}
        onPress={() => props.onPress(item)}
        style={style.mainContainer}
        withShadow={true}>
        <View
          {...getTestId(
            'View.07f3086e-304f-4257-9d50-aa3b575f8128.' + props.index
          )}
          style={{flexDirection: 'row', width: '100%'}}>
          <View
            {...getTestId(
              'View.59e952a4-a34d-4fc1-bc27-04c6fbe66b2c.' + props.index
            )}
            style={style.imageContainer}>
            <Image
              {...getTestId(
                'Image.aa44abf8-fbdf-40d2-9485-e60c3bad1309.' + props.index
              )}
              style={{width: 84, height: 127, borderRadius: 8}}
              source={{uri: url ? url : missionType?.themes[0].url}}
            />
          </View>
          <View style={{marginLeft: 18, width: '45%', marginTop: 10}}>
            <View style={style.row}>
              <SvgXml xml={missionType.altIcon} width={14} height={14} />
              <Text
                {...getTestId(
                  'Text.76ec5a3c-c989-4b9f-8648-626320d7e66e.' + props.index
                )}
                size="14"
                weight="light"
                numberOfLines={1}
                style
                color={missionType.color}>
                {t(missionType?.label)}
              </Text>
            </View>
            <PageSpace
              {...getTestId(
                'PageSpace.5b1e2a3b-7aae-40f5-8f21-4f3c3f6b85e2.' + props.index
              )}
              size={8}
            />
            <Text
              {...getTestId(
                'Text.4edeb055-7926-4561-b097-1b48a6e2d7f9.' + props.index
              )}
              size={'16'}
              weight={'regular'}
              color={AppStylesV2.content_heading}
              style={{marginTop: 5}}>
              {item?.missionName}
            </Text>
            <Text
              {...getTestId(
                'Text.c31a04b0-15ae-49d4-9262-2c9b6ada5210.' + props.index
              )}
              size={'12'}
              weight={'regular'}
              color={AppStylesV2.content_paragraph}
              style={{marginTop: 3}}>
              {t('FW.KidMission.Des2')}{' '}
              {moment(item?.endDate).locale('en').format('DD.MM.YYYY')}
            </Text>
          </View>
          <View
            {...getTestId(
              'View.d2e7db31-0285-46cc-b4f8-b1cc6a6ec94f.' + props.index
            )}
            style={{width: '29%'}}>
            <RenderStatus
              {...getTestId(
                'RenderStatus.ad4a670e-813b-468b-9634-23394731942c.' +
                  props.index
              )}
              status={item?.missionStatus}
            />
          </View>
        </View>
      </Card>
      <PageSpace
        {...getTestId(
          'PageSpace.72e280d8-3f28-4bba-b526-4cb819e21bf1.' + props.index
        )}
      />
    </>
  );
};

export default CloseandActiveMission;

const style = StyleSheet.create({
  row: {alignItems: 'center', flexDirection: 'row', columnGap: 2},
  mainContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: 13,
  },
  statusView: {
    alignSelf: 'flex-end',
    padding: 6,
    borderRadius: 16,
    flexDirection: 'row',
  },
  image: {
    width: 84,
    height: 127,
    borderRadius: 8,
  },
  imageContainer: {
    justifyContent: 'center',
    width: '25%',
  },
  childContainer: {
    marginLeft: 18,
    width: '48%',
    marginTop: 10,
  },
});
