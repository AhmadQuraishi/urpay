import React, {useCallback, useMemo} from 'react';
import {useNavigation} from '@react-navigation/native';

import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import ListItem from 'src/v2/features/advanceSalary/components/listItem';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import useController from './controller';
import type {ApplicationItem} from '../../api/types';

const AdvanceSalaryRequests = () => {
  const {
    pendingCount,
    setSelectedIndex,
    selectedIndex,
    fetchData,
    versionKey,
    onRefreshList,
  } = useController();

  const navigation = useNavigation<any>();

  const renderItem = useCallback(
    (item: ApplicationItem) => {
      return <ListItem item={item} fetchPage={onRefreshList} />;
    },
    [onRefreshList]
  );

  const chipsList = useMemo(
    () => [
      {label: {key: 'Active.Status'}, payload: 0},
      {label: {key: 'Completed.Status'}, payload: 1},
    ],
    []
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        disabled: pendingCount > 0,
        onPress: () =>
          navigation.navigate(PrivateRoutes.ADVANCE_SALARY.ONBOARDING),
        label: {key: 'NewRequest.Button'},
      },
    }),
    [pendingCount, navigation]
  );

  return (
    <ScreenWithListView<ApplicationItem>
      headerProps={{
        headerLabel: {key: 'AdvanceSalary.Header'},
        closeIndicator: 'POP',
      }}
      filterProps={{variant: 'segment', chipsList, onPress: setSelectedIndex}}
      footerProps={footerProps}
      fetchData={fetchData}
      emptyViewProps={{
        titleKey: {key: 'neopC&P.EmpReq.Title'},
        subTitleKey: {key: 'neopC&P.EmpReq.Description'},
      }}
      renderItem={renderItem}
      version={`${versionKey}-${selectedIndex}`}
      skeletonNumber={3}
      refreshable
    />
  );
};

export default React.memo(AdvanceSalaryRequests);
