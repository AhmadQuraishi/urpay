import getTestId from 'urpay/utils/getTestId';
import React, {FC, useContext} from 'react';
import {FamilyMission} from 'src/api/family.types';
import CloseandActiveMission from '../../components/CloseandActiveMission';
import {FamilyMissionContext} from '../types';
import {MultiStepFlowContext} from 'urpay/components';

type Props = {
  onOpenMissionDetails: (item: FamilyMission) => void;
  item: FamilyMission;
  selectedTab: number;
  index: number;
};

export const FamilyMissionListItem: FC<Props> = ({
  item,
  onOpenMissionDetails,
  selectedTab,
  index,
}) => {
  const state = useContext<FamilyMissionContext>(MultiStepFlowContext as any);
  const {missionTypes} = state;

  return (
    <CloseandActiveMission
      {...getTestId(
        'CloseandActiveMission.3df47878-5144-4a11-afff-37620b5aeb45'
      )}
      index={index}
      item={item}
      tapeIndex={selectedTab}
      missionTypes={missionTypes}
      onPress={(item) => onOpenMissionDetails(item)}
      endDate={item.endDate}
    />
  );
};
