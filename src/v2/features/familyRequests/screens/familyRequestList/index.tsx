import React, {useCallback, useMemo} from 'react';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import RequestListItem from '../../components/requestListItem';
import RejectFamilyRequest from '../../components/rejectRequest';
import ApproveFamilyRequest from '../../components/approveRequest';
import {FamilyRequestItem} from '../../api/types';
import useController from './controller';

const FamilyRequestList = () => {
  const {
    fetchRequests,
    chipList,
    listVersion,
    selectedItem,
    rejectSliderRef,
    approvalSliderRef,
    handleRequestReject,
    handleRequestApprove,
    confirmApprove,
    refreshList,
    onRefreshRequest,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: {key: 'WLinkingReq.Header'},
      closeIndicator: 'POP' as const,
    }),
    [],
  );

  const emptyViewProps = useMemo(
    () => ({
      titleKey: {key: 'FWRevamp.RejectSuccess.Title'} as any,
      subTitleKey: {key: 'FWRevamp.RejectSuccess.Description'} as any,
      iconName: 'EmptyEidya',
    }),
    [],
  );

  const renderItem = useCallback(
    (item: FamilyRequestItem) => (
      <RequestListItem
        item={item}
        onPressReject={handleRequestReject}
        onPressApprove={handleRequestApprove}
        onRefreshRequest={onRefreshRequest}
        selectedTabIndex={0}
      />
    ),
    [handleRequestReject, handleRequestApprove, onRefreshRequest],
  );

  return (
    <>
      <ScreenWithListView
        fetchData={fetchRequests}
        renderItem={renderItem}
        headerProps={headerProps}
        filterProps={{chipsList: chipList}}
        withoutBackground
        emptyViewProps={emptyViewProps}
        version={listVersion}
      />

      <RejectFamilyRequest
        ref={rejectSliderRef}
        selectedItem={selectedItem}
        updateStatuses={refreshList}
      />

      <ApproveFamilyRequest
        ref={approvalSliderRef}
        selectedItem={selectedItem}
        onConfirm={confirmApprove}
      />
    </>
  );
};

export default React.memo(FamilyRequestList);
