import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {CommonActions, useNavigation, useRoute} from '@react-navigation/core';
import delay from 'lodash/delay';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {
  getUserProfilePic,
  getUserUpgradeConsumerRules,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';
import {PublicRoutes} from 'src/v2/routes/RoutesList';
import {isUserInFamilyTier} from 'src/features/authentication/registration/useAuthController/utils';
import {useAuthController} from 'src/features/authentication/registration/useAuthController';
import {FamilyRequestStatus} from '../../api/types';
import {useFamilyRequestDetails} from '../../hooks/useFamilyRequestDetails';
import {useKidAccount} from '../../hooks/useKidAccount';
import {headerName} from '../../utils/headerName';
import {username} from '../../utils/requestName';
import {requestDetailsStatusLabel} from '../../utils/statusLabel';
import {ApproveRequestRef} from '../../components/approveRequest';
import {RejectFamilyRequestRef} from '../../components/rejectRequest';
import {CancelFamilyRequestRef} from '../../components/cancelFamilyRequest';

const getStatusTagType = (status?: FamilyRequestStatus): string => {
  switch (status) {
    case 'APPROVED':
    case 'VERIFIED':
      return 'completed';
    case 'REJECTED':
    case 'UNVERIFIED':
    case 'CANCELLED':
      return 'canceled';
    default:
      return 'pending';
  }
};

const useController = () => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const route = useRoute<any>();
  const {id, selectedTabIndex, onRefreshRequest, isLogin} = route.params || {};

  const {isKidAccount} = useKidAccount();
  const {navigationAction} = useAuthController();
  const rules = useSelector(getUserUpgradeConsumerRules);
  const userProfilePic = useSelector(getUserProfilePic);

  const [loading, setLoading] = useState(false);

  const rejectSliderRef = useRef<RejectFamilyRequestRef>(null);
  const cancelFamilyRequestRef = useRef<CancelFamilyRequestRef>(null);
  const approvalSliderRef = useRef<ApproveRequestRef>(null);

  const {
    getFamilyRequestDetail,
    handleAcceptRequest,
    isSubmitting,
    requestDetail,
  } = useFamilyRequestDetails({id, onRefreshRequest, selectedTabIndex});

  useEffect(() => {
    (async () => {
      await getFamilyRequestDetail();
      dispatch(SetIsTabsShowing(false));
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openRejectSlider = useCallback(() => {
    rejectSliderRef.current?.open();
  }, []);

  const onCancelRequest = useCallback(() => {
    cancelFamilyRequestRef.current?.open();
  }, []);

  const goBack = useCallback(() => {
    navigation.goBack();
    onRefreshRequest?.(selectedTabIndex === 0);
  }, [navigation, onRefreshRequest, selectedTabIndex]);

  const headerTitle = useMemo(
    () => headerName(requestDetail?.type),
    [requestDetail?.type],
  );

  const name = useMemo(() => username(requestDetail), [requestDetail]);

  const statusKey = useMemo(
    () =>
      requestDetail?.statusCategory === 'PENDING'
        ? 'PENDING'
        : requestDetail?.status || '',
    [requestDetail?.statusCategory, requestDetail?.status],
  );

  const statusItem = useMemo(
    () => requestDetailsStatusLabel(AppStylesV2)[statusKey],
    [AppStylesV2, statusKey],
  );

  const statusTagType = useMemo(
    () =>
      requestDetail?.statusCategory === 'PENDING'
        ? 'pending'
        : getStatusTagType(requestDetail?.status),
    [requestDetail?.statusCategory, requestDetail?.status],
  );

  const imageBgColor = useMemo(
    () => Util.Functions.GetNameBgColor(name),
    [name],
  );

  const profileImg = useMemo(
    () => Util.Functions.GetProfileImageURI(requestDetail?.profilePicture),
    [requestDetail?.profilePicture],
  );

  const isPending = useMemo(
    () => requestDetail?.statusCategory === 'PENDING',
    [requestDetail?.statusCategory],
  );

  const handleUpdateStatuses = useCallback(async () => {
    if (isLogin) {
      if (isUserInFamilyTier(rules)) {
        setLoading(true);
        await navigationAction();
        delay(() => setLoading(false), 1500);
      } else {
        navigation.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [
              {name: PublicRoutes.AUTHENTICATION.QUICK_LOGIN_PASSCODE},
              {
                name: PublicRoutes.AUTHENTICATION.REGISTRATION_THROUGH_PARENT,
                params: {hideLeftIcon: true},
              },
            ],
          }),
        );
      }
    } else {
      await getFamilyRequestDetail();
    }
  }, [isLogin, getFamilyRequestDetail, navigation, rules, navigationAction]);

  return {
    requestDetail,
    headerTitle,
    name,
    statusItem,
    statusTagType,
    imageBgColor,
    profileImg,
    userProfilePic,
    isKidAccount,
    isPending,
    loading,
    isSubmitting,
    rejectSliderRef,
    cancelFamilyRequestRef,
    approvalSliderRef,
    handleAcceptRequest,
    openRejectSlider,
    onCancelRequest,
    goBack,
    getFamilyRequestDetail,
    handleUpdateStatuses,
  };
};

export default useController;
