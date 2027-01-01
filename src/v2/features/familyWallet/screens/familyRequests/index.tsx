import React, {useCallback, useMemo} from 'react';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import ConfirmSheet from 'src/v2/components/templates/sheets/confirmSheet';
import FamilyRequestCard from '../../components/familyRequestCard';
import RejectSheet from '../../components/rejectSheet';
import useController from './controller';
import {FamilyRequestItem} from '../../api/familyRequests/types';
import {getUsername} from '../../utils/requestHelpers';
import {STATUS_CATEGORIES} from './constants';

const FamilyRequestsScreen = () => {
  const {
    fetchRequests,
    chipList,
    listVersion,
    isKidAccount,
    handleApprove,
    handleReject,
    handleItemPress,
    selectedItem,
    // Delink sheet
    delinkConfirmSheetRef,
    handleDelinkConfirm,
    // Mobile sheet
    mobileConfirmSheetRef,
    handleMobileConfirm,
    // Reject sheet
    rejectConfirmSheetRef,
    confirmReject,
    // Cancel sheet
    cancelConfirmSheetRef,
    handleCancel,
    confirmCancel,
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
      titleKey: {key: 'FWRevamp.Empty.Title'} as any,
      subTitleKey: {key: 'FWRevamp.Empty.Description'} as any,
      iconName: 'emptysearch',
    }),
    [],
  );

  const selectedName = useMemo(
    () => getUsername(selectedItem),
    [selectedItem],
  );

  const renderItem = useCallback(
    (item: FamilyRequestItem, index: number) => (
      <FamilyRequestCard
        item={item}
        isPendingTab={item.statusCategory === STATUS_CATEGORIES.PENDING}
        isKidAccount={isKidAccount}
        onApprove={handleApprove}
        onReject={handleReject}
        onCancel={handleCancel}
        onPress={handleItemPress}
      />
    ),
    [isKidAccount, handleApprove, handleReject, handleCancel, handleItemPress],
  );

  return (
    <>
      <ScreenWithListView
        fetchData={fetchRequests}
        renderItem={renderItem}
        headerProps={headerProps}
        filterProps={{
          chipsList: chipList,
        }}
        withoutBackground
        emptyViewProps={emptyViewProps}
        version={listVersion}
      />

      {/* Delink approve confirmation */}
      <ConfirmSheet
        ref={delinkConfirmSheetRef}
        onConfirm={handleDelinkConfirm}
        titleLabel={{key: 'FWRevamp.Delink.Title'}}
        descriptionLabel={{
          key: 'FWRevamp.Delink.Description',
          interpolationMap: {Name: selectedName},
        }}
        confirmButtonLabel={{key: 'Confirm.Button'}}
        cancelButtonLabel={{key: 'Back.Button'}}
        iconName="Insufficient"
      />

      {/* Change mobile approve confirmation */}
      <ConfirmSheet
        ref={mobileConfirmSheetRef}
        onConfirm={handleMobileConfirm}
        titleLabel={{key: 'FWRevamp.Confirm.Title'}}
        descriptionLabel={{
          key: 'FWRevamp.Confirm.Description',
          interpolationMap: {mobileNum: selectedItem?.mobileNumber || ''},
        }}
        confirmButtonLabel={{key: 'Confirm.Button'}}
        cancelButtonLabel={{key: 'Back.Button'}}
        iconName="Mobile2"
      />

      {/* Reject bottom sheet */}
      <RejectSheet
        ref={rejectConfirmSheetRef}
        selectedItem={selectedItem}
        onConfirmReject={confirmReject}
      />

      {/* Cancel request confirmation (requester) */}
      <ConfirmSheet
        ref={cancelConfirmSheetRef}
        onConfirm={confirmCancel}
        titleLabel={{key: 'FWRevamp.CancelReq.Title'}}
        descriptionLabel={{key: 'FWRevamp.CancelReq.Decription'}}
        confirmButtonLabel={{key: 'CancelRequest.Button'}}
        cancelButtonLabel={{key: 'NoThanks.Button'}}
      />
    </>
  );
};

export default React.memo(FamilyRequestsScreen);
