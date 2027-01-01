import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {GetFamilyMissionsResType} from 'src/api/family.types';
import MissionCard from 'src/v2/features/familyWallet/components/missionCard';
import BottomSheet from 'src/v2/components/organisms/bottomSheet';
import ScreenHeader from 'src/v2/components/molecules/screenHeader';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import View from 'src/v2/components/atoms/view';

const MissionsDashboard = () => {
  const {
    fetchData,
    getImage,
    addMission,
    onMissionPress,
    modalRef,
    missionsTypesList,
    chipsList,
    onFilterChange,
    getKidName, 
    version,
  } = useController();
  const viewStyle = useStyle(styles);
  return (
    <>
      <ScreenWithListView<GetFamilyMissionsResType['familyMissions'][number]>
        fetchData={fetchData}
        version={`${version}`}
        refreshable={true}
        renderItem={(item) => (
          <MissionCard
            image={getImage(item.missionType, item.missionIconId)}
            title={item.missionName}
            rewardAmount={item.rewardAmount}
            startDate={item.startDate}
            endDate={item.endDate}
            name={getKidName(item)}
            missionStatus={item.missionStatus}
            missionStatusCategory={item.missionStatusCategory}
            onPress={() => onMissionPress(item)}
          />
        )}
        headerProps={{
          closeIndicator: 'POP',
          headerLabel: {
            key: 'FW.MissionList.Header',
          },
          subTitleLabel: {
            key: 'FW.MissionList.Description',
          },
          rightActions: [
            {
              iconName: 'Plus',
              onPress: addMission,
            },
          ],
        }}>
        <View style={viewStyle.chipsContainer}>
          <ChoiceBar
            chipsList={chipsList}
            variant="segment"
            onPress={onFilterChange}
            style={viewStyle.segment}
          />
        </View>
      </ScreenWithListView>

      <BottomSheet
        ref={modalRef}
        withDragHandle
        sheetSize="L"
        closeButton
        scrollEnabled>
        <ScreenHeader
          headerLabel={{
            key: 'AddNewMission.Button',
          }}
        />
        <CardDetails
          data={missionsTypesList}
        />
      </BottomSheet>
    </>
  );
};
export default React.memo(MissionsDashboard);
