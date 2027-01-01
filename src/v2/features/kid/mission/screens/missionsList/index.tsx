import React, {useCallback} from 'react';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import Loader from 'src/v2/components/atoms/loader';
import MissionCard from '../../components/MissionCard';
import useMissionsController from './useController';
import type {FamilyMission} from 'src/api/family.types';

const MissionsList: React.FC = () => {
  const {
    fetchData,
    filterProps,
    onMissionPress,
    familyMissionTypes,
   
    listVersion,
  } = useMissionsController();

  const renderItem = useCallback(
    (item: FamilyMission): React.ReactElement => (
      <MissionCard
        mission={item}
        missionTypes={familyMissionTypes}
        onPress={onMissionPress}
      />
    ),
    [familyMissionTypes, onMissionPress],
  );

  return (
    <ScreenWithListView<FamilyMission>
      headerProps={{
        headerLabel: {key: 'FW.KidMission.Header'},
        closeIndicator: 'POP',
      }}
      filterProps={filterProps}
      fetchData={fetchData}
      renderItem={renderItem}
      emptyViewProps={{
        iconName: 'emptyMission',
        iconSize: 120,
        titleKey: {key: 'neopFamilyWallet.EmptyMissions.Title'},
        subTitleKey: {key: 'neopFamilyWallet.EmptyMissions.Description'},
      }}
      refreshable
      version={listVersion}
    />
  );
};

export default MissionsList;
