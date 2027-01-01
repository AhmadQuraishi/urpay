import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useNavigation, useRoute, useFocusEffect} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {DeviceEventEmitter} from 'react-native';
import moment from 'moment';
import _ from 'lodash';
import API from 'urpay/api';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from 'urpay/utils';
import {
  GetFamilyMissionsDetailResType,
  FamilyMission,
} from 'src/api/family.types';
import {APIResponseType} from 'urpay/types';
import {useFamilyMember} from '../../../routes/context/familyMemberContext';
import {ADD_MISION, MISSION_ICONS} from '../../../routes/context/familyConstants';
import {CategoryItem} from '../../../api/types';
import {getFamilyMission as getMissionIcons} from 'src/database/firestore/managers/Configuration';
import {getFamilyMembers} from 'urpay/redux/redux.selectors';
import {SetToast} from 'urpay/redux/redux.actions';
import languageUtil from 'urpay/utils/languageUtil';
import {useFamilyMissionReward} from 'src/container/family.wallet/Hooks/useFamilyMissionReward';
import {MISSION_REWARD} from '../../../routes/context/familyConstants';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import { dateFormatter } from 'urpay/utils/dateUtil';

export type MissionStatus =
  | 'NOT_STARTED'
  | 'ONGOING'
  | 'COMPLETED'
  | 'NOT_ACHIEVED';

export type Participant = {
  id: string;
  name: string;
  phone: string;
  hasProof: boolean;
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const {t} = useTranslation();
  const reduxDispatch = useDispatch();
  const familyMembers = useSelector(getFamilyMembers);
  const {
    data: {missionIcons},
    dispatch,
  } = useFamilyMember();

  const missionId = route.params?.missionId as string;
  const missionItem = route.params?.missionItem as any;

  const [missionDetail, setMissionDetail] =
    useState<GetFamilyMissionsDetailResType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [proofContent, setProofContent] = useState<string | null>(null);
  const [proofLoading, setProofLoading] = useState(false);
  const [isMarkFailedModalOpen, setIsMarkFailedModalOpen] = useState(false);
  const [isInsufficientBalanceOpen, setIsInsufficientBalanceOpen] =
    useState(false);
  const [isRewardSuccessOpen, setIsRewardSuccessOpen] = useState(false);
  const [rewardActionLoading, setRewardActionLoading] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const initialLoadDone = useRef(false);

  const {
    validateFamilyMissionReward,
    rejectFamilyMissionReward,
    rewardLoading,
  } = useFamilyMissionReward();

  // Load mission icons if not loaded
  useEffect(() => {
    if (!missionIcons) {
      getMissionIcons().then((res) => {
        if (res) {
          dispatch({type: MISSION_ICONS, payload: res});
        }
      });
    }
  }, []);

  // Fetch mission details
  const fetchMissionDetails = useCallback(async () => {
    if (!missionId) return;
    if (!initialLoadDone.current) {
      setIsLoading(true);
    }
    try {
      const response = (await API.API_Calls.Family.getMissionsById({
        missionId,
      })) as GetFamilyMissionsDetailResType & APIResponseType;
      if ((response as any)?.withError === true) {
        setMissionDetail(null);
        return;
      }
      setMissionDetail((response as any)?.body);
      initialLoadDone.current = true;
    } catch (e: any) {
      reduxDispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      setIsLoading(false);
    }
  }, [missionId]);

  // Re-fetch on screen focus (including return from OTP screen)
  useFocusEffect(
    useCallback(() => {
      fetchMissionDetails();
      // Check if returning from successful reward OTP
      if (route.params?.rewardSent) {
        setIsRewardSuccessOpen(true);
        // Clear the param so it doesn't trigger again
        navigation.setParams({rewardSent: undefined});
      }
    }, [fetchMissionDetails, route.params?.rewardSent])
  );

  const mission: FamilyMission | undefined = missionDetail?.familyMission;

  // Fetch proof of achievement
  const fetchProof = useCallback(async () => {
    if (
      !missionDetail?.proofOfAchievement?.proofOfAchievementReference ||
      !missionDetail?.familyMission?.missionId
    ) {
      return;
    }
    setProofLoading(true);
    try {
      const response: any = await API.API_Calls.Family.getMissionProof({
        proofOfAchievementReferenceId:
          missionDetail.proofOfAchievement.proofOfAchievementReference,
        missionId: missionDetail.familyMission.missionId,
      });
      if (response?.withError === true) return;
      setProofContent(response?.body?.proofOfAchievementContent ?? null);
    } catch (e) {
      // silent
    } finally {
      setProofLoading(false);
    }
  }, [missionDetail]);

  useEffect(() => {
    if (missionDetail) {
      fetchProof();
    }
  }, [missionDetail, fetchProof]);

  // Derive display status from mission status
  const missionStatus: MissionStatus = useMemo(() => {
    if (!mission) return 'NOT_STARTED';
    const status = mission.missionStatus;
    if (status === 'NOT_STARTED') return 'NOT_STARTED';
    if (
      status === 'ACHIEVED' ||
      status === 'REWARDED' ||
      status === 'REWARD_INITIATED'
    ) {
      return 'COMPLETED';
    }
    if (
      status === 'REJECTED' ||
      status === 'NOT_ACHIEVED' ||
      status === 'REWARD_FAILED'
    ) {
      return 'NOT_ACHIEVED';
    }
    // STARTED -> ONGOING
    return 'ONGOING';
  }, [mission]);

  // Get mission icon image
  const missionImage = useMemo(() => {
    if (!mission || !missionIcons) return missionItem?.image || '';
    const icons: CategoryItem[] = missionIcons?.['missions'];
    if (!icons) return missionItem?.image || '';
    const theme = icons
      ?.find((item) => item.key.toUpperCase() === mission.missionType)
      ?.themes?.find((t) => t.id.toString() === mission.missionIconId);
    return theme?.url || missionItem?.image || '';
  }, [mission, missionIcons, missionItem]);

  // Format dates
  const startDate = useMemo(
    () =>
      mission?.startDate
        ? dateFormatter(mission.startDate, false)
        : missionItem?.startDate
          ? dateFormatter(missionItem.startDate, false)
          : '',
    [mission, missionItem]
  );

  const endDate = useMemo(
    () =>
      mission?.endDate
        ? dateFormatter(mission.endDate, false)
        : missionItem?.endDate
          ? dateFormatter(missionItem.endDate, false)
          : '',
    [mission, missionItem]
  );

  // Days left / status text (left side under progress bar)
  const statusText = useMemo(() => {
    if (missionStatus === 'NOT_STARTED') {
      // "Starts on 12/03/2025"
      return mission?.startDate
        ? `${t('FW.MDetails.Label3')}${dateFormatter(mission.startDate, false)}`

        : '';
    }
    if (missionStatus === 'COMPLETED' || missionStatus === 'NOT_ACHIEVED') {
      // "Started on DD/MM/YYYY"
      return mission?.startDate
        ? `${t('FW.MDetails2.Label1')} ${dateFormatter(mission.startDate, false)}`
        : t('FW.MDetails2.Label2');
    }
    // ONGOING: "X days left" (matches old ProgressBarStatus logic)
    if (mission?.endDate) {
      const today = moment().startOf('day');
      const endDateInclusive = moment(mission.endDate).add(1, 'd').startOf('day');
      const daysLeft = endDateInclusive.diff(today, 'days');
      if (daysLeft < 0) return t('FW.MissionD.Label');
      return t('FW.MDetails1.Label1', {value: daysLeft});
    }
    return '';
  }, [mission, missionStatus, t]);

  // Status label for the right side
  const statusLabel = useMemo(() => {
    if (missionStatus === 'NOT_STARTED') return t('FW.MDetails.Label4');
    if (missionStatus === 'COMPLETED') return t('FW.MDetails2.Label2');
    if (missionStatus === 'NOT_ACHIEVED') return t('FW.MissionD.Label');
    return t('FW.MDetails1.Label2');
  }, [missionStatus, t]);

  // Progress percentage
  const progressPercentage = useMemo(() => {
    if (missionStatus === 'NOT_STARTED') return '0%';
    if (missionStatus === 'COMPLETED' || missionStatus === 'NOT_ACHIEVED')
      return '100%';
    if (!mission?.startDate || !mission?.endDate) return '0%';
    const start = moment(mission.startDate);
    const end = moment(mission.endDate).add(1, 'd');
    const total = end.valueOf() - start.valueOf();
    if (total <= 0) return '0%';
    const elapsed = moment().valueOf() - start.valueOf();
    const pct = Math.round((elapsed / total) * 100);
    return `${Math.min(Math.max(pct, 0), 100)}%`;
  }, [mission, missionStatus]);

  // Mission name + description
  const missionName = mission?.missionName || missionItem?.title || '';
  const missionRule = mission?.missionRule || '';
  const isSavingMission = mission?.missionType === 'SAVING';
  const savingAmount = mission?.savingAmount ?? 0;
  const rewardAmount = mission?.rewardAmount ?? missionItem?.rewardAmount ?? 0;

  // Participants - the assigned kid for this mission
  const participants: Participant[] = useMemo(() => {
    const assignedMemberId = mission?.familyMemberConsumerId;
    if (!assignedMemberId) return [];


    const members: any[] = familyMembers || [];
    const currentKid = _.find(members, ['consumerId', assignedMemberId]);
    if (!currentKid) return [];

    const hasProofData =
      !!missionDetail?.proofOfAchievement?.proofOfAchievementFileName;

    const name = languageUtil.translate({
      ar: `${currentKid?.nameAr?.firstName || ''} ${currentKid?.nameAr?.familyName || ''}`,
      en: `${currentKid?.nameEn?.firstName || ''} ${currentKid?.nameEn?.familyName || ''}`,
    });

    return [
      {
        id: currentKid?.consumerId || '',
        name: name.trim(),
        phone: currentKid?.mobileNumber || '',
        hasProof: hasProofData,
      },
    ];
  }, [mission, missionDetail, familyMembers]);

  // Is mission achieved (enables Send Reward button)
  const isAchieved = mission?.missionStatus === 'ACHIEVED';

  // Is mission not started (enables Delete button)
  const isNotStarted = mission?.missionStatus === 'NOT_STARTED';

  // Is mission ongoing/started (also enables Delete button)
  const isOngoing = mission?.missionStatus === 'STARTED';

  // Is mission rewarded (show only Delete button, no action buttons)
  const isRewarded = mission?.missionStatus === 'REWARDED';

  // Mission has fully wrapped up — reward already sent, still processing, or
  // the mission concluded without a reward (rejected/failed/not achieved).
  // Nothing is left for the parent to do, so the whole action bar is hidden.
  const isConcluded = [
    'REWARDED',
    'REWARD_INITIATED',
    'REJECTED',
    'NOT_ACHIEVED',
    'REWARD_FAILED',
  ].includes(mission?.missionStatus ?? '');

  // Should show proof button (mission is ACHIEVED, REWARDED, REWARD_INITIATED, or similar completed states)
  const showProofButton = useMemo(() => {
    if (!mission) return false;
    const status = mission.missionStatus;
    return (
      status === 'ACHIEVED' ||
      status === 'REWARDED' ||
      status === 'REWARD_INITIATED'
    );
  }, [mission]);

  // ── Actions ──────────────────────────────────────────────

  // Delete mission
  const onDeletePress = useCallback(() => {
    setIsDeleteModalOpen(true);
  }, []);

  const onDeleteConfirm = useCallback(async () => {
    if (!mission?.missionId) return;
    setDeleteLoading(true);
    try {
      const response: any = await API.API_Calls.Family.deleteFamilyMission({
        missionId: mission.missionId,
      });
      if (response?.withError === true) {
        reduxDispatch(
          SetToast(API.getErrorMessage(response?.errorCode, response), 'danger')
        );
        return;
      }
      setIsDeleteModalOpen(false);
      reduxDispatch(SetToast(t('DeleteMission.SuccessMsg'), 'success'));
      navigation.goBack();
    } catch (e: any) {
      reduxDispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      setDeleteLoading(false);
    }
  }, [mission, navigation, reduxDispatch, t]);

  const onDeleteCancel = useCallback(() => {
    setIsDeleteModalOpen(false);
  }, []);

  // Mark as failed / not achieved (reject reward)
  const onMarkAsFailedPress = useCallback(() => {
    setIsMarkFailedModalOpen(true);
  }, []);

  const onMarkAsFailedConfirm = useCallback(async () => {
    if (!mission?.missionId) return;
    const result = await rejectFamilyMissionReward(mission.missionId);
    setIsMarkFailedModalOpen(false);
    if (result === 'SUCCESS') {
      await fetchMissionDetails();
    }
  }, [mission, rejectFamilyMissionReward, fetchMissionDetails]);

  const onMarkAsFailedCancel = useCallback(() => {
    setIsMarkFailedModalOpen(false);
  }, []);

  // Send reward - validate → navigate to OTP screen
  const onSendReward = useCallback(async () => {
    if (!mission?.missionId) return;
    setRewardActionLoading(true);
    try {
      // Step 1: Validate reward
      const validateResult = await validateFamilyMissionReward(
        mission.missionId
      );

      if (validateResult === 'INSUFFICIENT_BALANCE') {
        setIsInsufficientBalanceOpen(true);
        return;
      }
      if (validateResult === 'AMOUNT_EXCEEDING' || validateResult === 'ERROR') {
        return;
      }

      // Step 2: Store mission data in context and navigate to OTP screen
      dispatch({
        type: MISSION_REWARD,
        payload: {
          missionId: mission.missionId,
          rewardAmount: mission.rewardAmount ?? 0,
        },
      });

      navigation.navigate(PrivateRoutes.FAMILY_ROUTES.MISSION_REWARD_OTP);
    } catch (e: any) {
      reduxDispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      setRewardActionLoading(false);
    }
  }, [
    mission,
    validateFamilyMissionReward,
    navigation,
    dispatch,
    reduxDispatch,
  ]);

  // Close insufficient balance modal
  const onCloseInsufficientBalance = useCallback(() => {
    setIsInsufficientBalanceOpen(false);
  }, []);

  // Add money to wallet (from insufficient balance modal)
  const onAddMoney = useCallback(() => {
    setIsInsufficientBalanceOpen(false);
    setTimeout(() => {
      DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
    }, 500);
  }, []);

  // Close reward success modal
  const onCloseRewardSuccess = useCallback(() => {
    setIsRewardSuccessOpen(false);
  }, []);

  // Edit — only offered while the mission hasn't started yet. Pre-fills the
  // create-mission context with the existing values and re-enters the same
  // flow at the "enter details" step (mirrors the old ViewFamilyMissionDetails
  // "Edit Mission" button, which re-entered FamilyMissionDashboard at step 1).
  const onEditPress = useCallback(() => {
    if (!mission) return;

    const icons: CategoryItem[] = missionIcons?.['missions'] ?? [];
    const selectedMissionType = icons.find(
      (item) => item.key.toUpperCase() === mission.missionType
    );

    const members: any[] = familyMembers || [];
    const assignedMember = _.find(members, [
      'consumerId',
      mission.familyMemberConsumerId,
    ]);

    dispatch({
      type: ADD_MISION,
      payload: {
        missionId: mission.missionId,
        selectedMissionType,
        missionName: mission.missionName,
        missonDescription: mission.missionRule,
        savingAmount: mission.savingAmount,
        rewardAmount: mission.rewardAmount,
        startDate: mission.startDate,
        endDate: mission.endDate,
        memebers: assignedMember ? [assignedMember] : [],
      },
    });

    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.ADD_MISSION);
  }, [mission, missionIcons, familyMembers, dispatch, navigation]);

  // View proof of achievement
  const onViewProof = useCallback(
    (participantId: string) => {
      if (!proofContent) return;
      navigation.navigate('ProofViewModal', {
        imageUrl: proofContent,
      });
    },
    [proofContent, navigation]
  );

  return {
    isLoading,
    actionLoading: rewardLoading || rewardActionLoading,
    deleteLoading,
    proofLoading,
    missionName,
    missionImage,
    missionRule,
    missionStatus,
    startDate,
    endDate,
    statusText,
    statusLabel,
    progressPercentage,
    rewardAmount,
    isSavingMission,
    savingAmount,
    participants,
    isAchieved,
    isNotStarted,
    isOngoing,
    isRewarded,
    isConcluded,
    showProofButton,
    isMarkFailedModalOpen,
    isInsufficientBalanceOpen,
    isRewardSuccessOpen,
    isDeleteModalOpen,
    onDeletePress,
    onDeleteConfirm,
    onDeleteCancel,
    onMarkAsFailedPress,
    onMarkAsFailedConfirm,
    onMarkAsFailedCancel,
    onSendReward,
    onCloseInsufficientBalance,
    onAddMoney,
    onCloseRewardSuccess,
    onViewProof,
    onEditPress,
  };
};

export default useController;
