import React, {useCallback, useMemo} from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {FamilyMember} from '../../types/familyMember';
import FamilyMemberCard from '../../components/familyMemberCard';

const FamilyWalletDashboard = () => {
  const {fetchData, navToAdd, navToTopUp, navToMission, navToDetails, version} = useController();
  const viewStyle = useStyle(styles);

  const renderItem = useCallback(
    (item: FamilyMember, index: number) => {
      return (
        <FamilyMemberCard
          navToTopUp={() => navToTopUp(item)}
          navToMission={() => navToMission(item)}
          navToDetails={() => navToDetails(item)}
          memberDetails={{...item}}
        />
      );
    },
    []
  );

  return (
    <ScreenWithListView<FamilyMember>
      fetchData={fetchData}
      renderItem={renderItem}
      version={`${version}`}
      emptyViewProps={{
        iconName: 'discover_option_3',
        titleKey: {key: 'neopFamilyWallet.Empty.Title'},
        subTitleKey: {key: 'neopFamilyWallet.Empty.Description'},
        cta: {
          label: {key: 'AddNewMember.Button'},
          iconName: 'userAdd_revamp',
          onPress: navToAdd,
        },
      }}
      headerProps={{
        headerLabel: {key: 'neopFamilyWallet.Empty.Header'},
        closeIndicator: 'POP',
        rightActions: [
          {
            iconName: 'userAdd_revamp',
            onPress: navToAdd,
          },
        ],
      }}
    />
  );
};

export default React.memo(FamilyWalletDashboard);
