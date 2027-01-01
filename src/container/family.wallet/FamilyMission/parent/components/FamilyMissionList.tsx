import {StackActions, useNavigation} from '@react-navigation/core';
import React, {
  FC,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, View} from 'react-native';
import {FamilyMission} from '../../../../../api/family.types';
import {AppHeader} from '../../../../../components/AppHeaderV2';
import {Avatar} from '../../../../../components/Avatar';
import Button from '../../../../../components/ButtonV2';
import IconsV2 from '../../../../../components/IconsV2';
import {ListView} from '../../../../../components/ListView';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import {PageSpace} from '../../../../../components/PageSpace/pageSpace';
import {Tabs} from '../../../../../components/Tabs/Tabs1';
import Text from '../../../../../components/TextV2';
import {useGetMission} from '../../../../../container/family.wallet/Hooks/useGetFamilyMission';
import i18n from '../../../../../i18next/i18n';
import {PrivateRoutes} from '../../../../../routes/RoutesList';
import {Util} from 'urpay/utils';
import type {FamilyMissionContext} from '../types';
import {FamilyMissionEmptyList} from './FamilyMissionEmptyList';
import {FamilyMissionListItem} from './FamilyMissionListItem';
import {ActivityIndicator} from '../../../../../components/ActivityIndicator';
import getTestId from 'urpay/utils/getTestId';
import {getKidName} from 'src/container/family.wallet/utils';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const {height} = Dimensions.get('window');

const LIMIT = 10;
type Props = {
  onAddNewMission: () => void;
  activeTab?: number;
};

export const FamilyMissionList: FC<Props> = ({onAddNewMission, activeTab}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const {t} = useTranslation();
  const [activeTasks, setActiveTasks] = useState(0);
  const [selectedTab, setSelectedTab] = useState(0);
  const currentPage = useRef(0);
  const {getFamilyMission, missions, setMissions, getMissionLoading} =
    useGetMission();

  const state = useContext<FamilyMissionContext>(MultiStepFlowContext as any);

  const paginationDetails = useRef({
    totalRecords: missions.totalMissionsCount,
  });

  const {currentKid} = state;

  useEffect(() => {
    (async () => {
      if (currentKid) {
        const response = await getFamilyMission(
          currentKid.consumerId,
          currentPage.current * LIMIT,
          'ACTIVE',
          LIMIT
        );
        if (response) {
          currentPage.current = currentPage.current + 1;
          paginationDetails.current = {
            ...paginationDetails.current,
            totalRecords: response.totalMissionsCount,
          };
          setActiveTasks(response.totalMissionsCount);
        }
      }
    })();
  }, []);

  useEffect(() => {
    if (typeof activeTab === 'number') {
      setSelectedTab(activeTab);
    }
  }, [activeTab]);

  const selectTabIndex = async (index: number) => {
    if (!currentKid) {
      return;
    }
    setSelectedTab(index);
    currentPage.current = 0;
    setMissions({familyMissions: [], totalMissionsCount: 0});
    const response = await getFamilyMission(
      currentKid.consumerId,
      currentPage.current * LIMIT,
      index === 0 ? 'ACTIVE' : 'CLOSED',
      LIMIT
    );
    if (response) {
      currentPage.current = currentPage.current + 1;
      paginationDetails.current = {
        ...paginationDetails.current,
        totalRecords: response.totalMissionsCount,
      };
      if (index === 0) {
        setActiveTasks(response.totalMissionsCount);
      }
    }
  };

  const onLoadMore = async () => {
    if (!currentKid) {
      return;
    }

    if (
      currentPage.current * LIMIT >=
      (paginationDetails.current?.totalRecords || 0)
    ) {
      return;
    }
    const response = await getFamilyMission(
      currentKid.consumerId,
      currentPage.current * LIMIT,
      selectedTab === 0 ? 'ACTIVE' : 'CLOSED',
      LIMIT
    );
    currentPage.current = currentPage.current + 1;
    if (response && selectedTab === 0) {
      setActiveTasks(response.totalMissionsCount);
    }
    return;
  };

  const onRefresh = useCallback(
    async (data: {
      selectedTabs: SetStateAction<number>;
      consumerId: string | undefined;
      statusCategory?: 'ACTIVE' | 'CLOSED';
    }) => {
      if (!data || !data.consumerId) {
        return;
      }
      setSelectedTab(data?.selectedTabs);
      currentPage.current = 0;
      setMissions({familyMissions: [], totalMissionsCount: 0});
      const response = await getFamilyMission(
        data.consumerId,
        currentPage.current * LIMIT,
        data?.statusCategory,
        LIMIT
      );
      if (response) {
        paginationDetails.current = {
          ...paginationDetails.current,
          totalRecords: response.totalMissionsCount,
        };
        if (data?.selectedTabs === 0) {
          setActiveTasks(response.totalMissionsCount);
        }
      }
    },
    []
  );

  const onOpenMissionDetails = (item: FamilyMission) => {
    //@ts-ignore
    navigation.navigate(PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_DETAILS, {
      id: item?.missionId,
      onRefresh: onRefresh,
    });
  };

  const renderComponent = useCallback(
    ({item, index}: {item: FamilyMission; index: number}) => (
      <FamilyMissionListItem
        index={index}
        {...getTestId(
          'FamilyListItem.fdc7c521-0e1e-4c72-8998-a13bec9c8b88' + index
        )}
        item={item}
        selectedTab={selectedTab}
        onOpenMissionDetails={onOpenMissionDetails}
      />
    ),
    [selectedTab]
  );

  const ListEmptyComponent = useCallback(
    () => <FamilyMissionEmptyList selectedTab={selectedTab} />,
    [selectedTab]
  );

  const profilePicture = useMemo(
    () =>
      currentKid?.profilePicture
        ? Util.Functions.GetProfileImageURI(
            currentKid?.profilePicture,
            'medium',
            false
          )
        : '',
    [currentKid?.profilePicture]
  );

  const fullName = useMemo(() => {
    return getKidName(currentKid);
  }, [currentKid, i18n.language]);

  const onRefreshList = async () => {
    if (!currentKid) {
      return;
    }
    currentPage.current = 0;
    const response = await getFamilyMission(
      currentKid.consumerId,
      currentPage.current * LIMIT,
      selectedTab === 0 ? 'ACTIVE' : 'CLOSED',
      LIMIT
    );
    if (response && selectedTab === 0) {
      currentPage.current = currentPage.current + 1;
      paginationDetails.current = {
        ...paginationDetails.current,
        totalRecords: response.totalMissionsCount,
      };
      setActiveTasks(response.totalMissionsCount);
    }
  };

  if (!currentKid) {
    return <></>;
  }

  return (
    <View style={styles.container}>
      <AppHeader
        headerText={t('FW.MissionList.Header') || ''}
        rightIcon={[
          {
            icon: 'Cancel',
            action: () =>
              navigation.dispatch((state) => {
                let popNumber = 1;
                if (
                  state.routes[state.routes.length - 2].name ===
                  PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_DASHBOARD
                ) {
                  popNumber = 2;
                }
                return StackActions.pop(popNumber);
              }),
          },
        ]}
      />
      <PageSpace />
      <PageSpace />
      <View {...getTestId('View')} style={{alignItems: 'center'}}>
        <Avatar
          type={profilePicture ? 'img' : 'text'}
          name={profilePicture ? profilePicture : fullName}
          size={56}
          bgColor={Util.Functions.GetNameLightBgColor(fullName)}
          color={AppStylesV2.content_inverted}
          disabled
        />
        <PageSpace />
        <Text
          {...getTestId('Text.fullName')}
          weight="regular"
          size="24"
          numberOfLines={2}>
          {fullName}
        </Text>
        <PageSpace size={4} />
        <View {...getTestId('Text.activeTasks')} style={styles.taskContainer}>
          <IconsV2
            name="FamilyMissionActiveTasks"
            width={14}
            height={14}
            fill="transparent"
          />
          <Text
            size="14"
            numberOfLines={2}
            color={AppStylesV2.content_inverted}>
            {t('ActiveTasks.Status', {value: activeTasks})}
          </Text>
        </View>
        <PageSpace />
      </View>
      <Tabs
        {...getTestId('Tabs')}
        items={[t('Active.Tab'), t('Closed.Tab')]}
        activeTab={selectedTab}
        onPress={selectTabIndex}
        unActiveBgColor={AppStylesV2.background_dark_10}
        unActiveFontColor={AppStylesV2.new_background_color_7}
      />
      <ListView
        data={missions.familyMissions}
        isSectionList={false}
        isNoLineSeperater={true}
        onRefresh={onRefreshList}
        keyExtractor={(item: FamilyMission) => item.missionId}
        listContainerStyle={{
          paddingBottom: AppStylesV2.tabs_height * 1.5,
          paddingHorizontal: 0,
        }}
        renderComponent={renderComponent}
        isScrollEnabled={true}
        onLoadMore={missions.familyMissions.length ? onLoadMore : undefined}
        ListEmptyComponent={
          getMissionLoading ? <ActivityIndicator /> : ListEmptyComponent
        }
        listStyle={{backgroundColor: AppStylesV2.background_default}}
      />

      <View style={styles.bottomContainer}>
        <Button label={t('AddNewMission.Button')} action={onAddNewMission} />
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    taskContainer: {
      alignItems: 'center',
      padding: AppStylesV2.page_padding * 0.5,
      borderRadius: 50,
      flexDirection: 'row',
      columnGap: 4,
      backgroundColor: AppStylesV2.background_positive,
      maxWidth: '45%',
    },
    container: {
      height,
      padding: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_default,
    },
    bottomContainer: {
      position: 'absolute',
      width: '100%',
      alignSelf: 'center',
      bottom: AppStylesV2.tabs_height * 0.75,
      zIndex: 10,
    },
  });
