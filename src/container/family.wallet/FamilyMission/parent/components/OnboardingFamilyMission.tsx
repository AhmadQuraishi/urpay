// @flow

import getTestId from 'urpay/utils/getTestId';
import {StackActions, useNavigation, useRoute} from '@react-navigation/core';
import {FC, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, View} from 'react-native';
import {AppHeader} from '../../../../../components/AppHeaderV2';
import Button from '../../../../../components/ButtonV2';
import Icon from '../../../../../components/IconsV2';
import PageContainer from '../../../../../components/PageContainer';
import Text from '../../../../../components/TextV2';
import {PrivateRoutes} from '../../../../../routes/RoutesList';
import Images from 'src/components/images';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const OnboardingFamilyMission: FC = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();

  const {id} = route.params as {id: string};

  const rightIcon = useMemo(
    () => [
      {
        icon: 'Cancel',
        action: navigation.goBack,
        size: 28,
        padding: 2,
      },
    ],
    []
  );

  const labels = [
    t('FW.Missiononb.Label1'),
    t('FW.Missiononb.Label2'),
    t('FW.Missiononb.Label3'),
    t('FW.Missiononb.Label4'),
  ];

  return (
    <PageContainer
      {...getTestId('PageContainer.8018a8be-cbf0-4112-bcfc-71a2327dc88b')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={true}
      style={styles.container}>
      <AppHeader
        rightIcon={rightIcon}
        headerText={t('FW.Missiononb.Header') || ''}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />
      <View
        {...getTestId('View.f0771a84-68d3-4ab1-8558-74fd7e69bb6f')}
        style={styles.marginTop}>
        <Images
          {...getTestId('Images.9ff113a4-bc3d-47a2-b169-d25044b5f2e4')}
          name={'FamilyMissionEntry'}
          style={styles.img}
          width={200}
          height={187}
        />
        <View
          {...getTestId('View.66e24372-9e28-499b-8c7d-76640c123c2e')}
          style={styles.paddingHorizontal}>
          <Text
            {...getTestId('Text.e3ed73e2-b270-4f1f-9770-82c819422948')}
            size="24"
            weight="regular"
            color={AppStylesV2.content_heading}
            align="center">
            {t('FW.Missiononb.Title')}
          </Text>
          <View
            {...getTestId('View.8b3dbb70-5e31-4bba-b9c1-97cb961276b8')}
            style={styles.itemsContainer}>
            {labels.map((item) => (
              <View
                {...getTestId('View.3551110b-67a9-43e1-a941-c39dee642322')}
                style={styles.row}>
                <Icon
                  {...getTestId('Icon.50abdb95-7fb6-4ae2-b66c-f5381e502b82')}
                  name="TickCircle"
                  width={24}
                  height={24}
                  fill={AppStylesV2.primary}
                />
                <Text
                  {...getTestId('Text.454fe013-0123-4069-9fb4-23f33e5d572a')}
                  size="16"
                  color={AppStylesV2.content_heading}
                  style={styles.item}>
                  {item}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
      <View
        {...getTestId('View.d04506d9-88f6-4e09-9b9c-512cf826606a')}
        style={styles.bottom}>
        <Button
          label={t('GetStarted.Button')}
          action={() =>
            navigation.dispatch(
              StackActions.replace(
                PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_DASHBOARD,
                {isOnboarding: true, id}
              )
            )
          }
        />
      </View>
    </PageContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    itemsContainer: {margin: 15},
    bottom: {
      position: 'absolute',
      bottom: AppStylesV2.tabs_height * 0.75,
      width: '100%',
      alignSelf: 'center',
      paddingHorizontal: 16,
    },
    item: {marginHorizontal: 10},
    row: {
      alignItems: 'center',
      flexDirection: 'row',
      marginTop: 30,
    },
    paddingHorizontal: {paddingHorizontal: 15},
    img: {marginVertical: 36, resizeMode: 'contain', alignSelf: 'center'},
    marginTop: {marginTop: 30},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
  });
