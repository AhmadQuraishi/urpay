import {useCallback, useMemo} from 'react';
import {useRoute} from '@react-navigation/native';
import {useNavigation} from '@react-navigation/core';
import {FamilyRequestItem} from '../../api/familyRequests/types';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {Util} from 'urpay/utils';
import {useKidAccount} from 'src/features/familyRequests/hooks/useKidAccount';
import {useFamilyRequestActions} from '../../hooks/useFamilyRequestActions';
import {
  getRequestTypeName,
  getUsername,
  formatRequestDateTime,
  isChangeMobileType,
  getStatusTagType,
  getStatusLabel,
} from '../../utils/requestHelpers';

const useController = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const item: FamilyRequestItem = route.params?.item;
  const onRefresh: (() => void) | undefined = route.params?.onRefresh;

  const {isKidAccount} = useKidAccount();

  const goBackAndRefresh = useCallback(() => {
    onRefresh?.();
    navigation.goBack();
  }, [onRefresh, navigation]);

  const {
    selectedItem,
    actionLoading,
    handleApprove,
    delinkConfirmSheetRef,
    handleDelinkConfirm,
    mobileConfirmSheetRef,
    handleMobileConfirm,
    rejectConfirmSheetRef,
    handleReject,
    confirmReject,
    cancelConfirmSheetRef,
    handleCancel,
    confirmCancel,
  } = useFamilyRequestActions({
    onSuccess: goBackAndRefresh,
    navigationParams: {onRefresh},
  });

  const isPending = useMemo(
    () => item?.statusCategory === 'PENDING',
    [item?.statusCategory],
  );

  const onApprovePress = useCallback(() => handleApprove(item), [
    handleApprove,
    item,
  ]);
  const onRejectPress = useCallback(() => handleReject(item), [
    handleReject,
    item,
  ]);
  const onCancelPress = useCallback(() => handleCancel(item), [
    handleCancel,
    item,
  ]);

  const name = useMemo(() => getUsername(item), [item]);

  const bgColor = useMemo(
    () => Util.Functions.GetNameBgColor(name),
    [name],
  );

  const profileImg = useMemo(
    () => Util.Functions.GetProfileImageURI(item?.profilePicture),
    [item?.profilePicture],
  );

  const statusTagType = useMemo(
    () => getStatusTagType(item?.status),
    [item?.status],
  );

  const statusLabel = useMemo(
    () => getStatusLabel(item?.status),
    [item?.status],
  );

  const cardDetailsData: ICellViewProps[] = useMemo(() => {
    const data: ICellViewProps[] = [
      {
        id: 'type',
        title: {key: 'FWRevamp.Detail.Type'},
        subtitle: getRequestTypeName(item?.type),
      },
      {
        id: 'requestDate',
        title: {key: 'FWRevamp.Detail.RequestDate'},
        subtitle: formatRequestDateTime(item?.createDateTime) as any,
      },
      {
        id: 'lastUpdate',
        title: {key: 'FWRevamp.Detail.LastUpdate'},
        subtitle: formatRequestDateTime(item?.lastUpdateDateTime) as any,
      },
    ];

    if (isChangeMobileType(item?.type) && item?.mobileNumber) {
      data.push({
        id: 'mobileNumber',
        title: {key: 'FWRevamp.Pending.Label4'},
        subtitle: item.mobileNumber as any,
      });
    } else if (item?.mobileNumber) {
      // every request is tied to a mobile number (matches old code's
      // requestDetails util, which showed this for all request types)
      data.push({
        id: 'mobileNumber',
        title: {key: 'general.mobile'},
        subtitle: item.mobileNumber as any,
      });
    }

    if (item?.status === 'REJECTED' && item?.lastUpdateReason) {
      data.push({
        id: 'rejectionReason',
        title: {key: 'FWRevamp.Detail.RejectionReason'},
        subtitle: item.lastUpdateReason as any,
      });
    }

    return data;
  }, [item]);

  return {
    item,
    name,
    bgColor,
    profileImg,
    statusTagType,
    statusLabel,
    cardDetailsData,
    // Actions
    isKidAccount,
    isPending,
    actionLoading,
    selectedItem,
    onApprovePress,
    onRejectPress,
    onCancelPress,
    // Sheets
    delinkConfirmSheetRef,
    handleDelinkConfirm,
    mobileConfirmSheetRef,
    handleMobileConfirm,
    rejectConfirmSheetRef,
    confirmReject,
    cancelConfirmSheetRef,
    confirmCancel,
  };
};

export default useController;
