import {useCallback, useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';
import {
  getDateProgress,
  getDaysLeft as getDaysLeftUtil,
  formatDateTimeWithDot,
  isSameDay,
} from 'src/util/dateUtil';
import {t} from 'i18next';
import RNFS from 'react-native-fs';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import type {Asset} from 'react-native-image-picker';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {useFamilyMissionTypes} from 'src/hooks/useFamilyMissionTypes';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import type {
  FamilyMission,
  GetFamilyMissionsDetailResType,
} from 'src/api/family.types';
import type {APIResponseType} from 'urpay/types';
import type {FamilyMissionType} from 'src/hooks/useFamilyMissionTypes';

export type StatusBucket = 'NOT_STARTED' | 'ONGOING' | 'COMPLETED' | 'NOT_ACHIEVED';

const MAX_FILE_SIZE = 5_000_000; // 5 MB
const PROOF_VISIBLE_STATUSES = ['STARTED', 'NOT_STARTED', 'ACHIEVED'];
// v1/family-missions/document only accepts these — anything else (e.g. HEIC
// straight from an iOS camera) fails server-side with "Invalid Schema"
const ALLOWED_PROOF_FILE_TYPES = ['JPEG', 'PNG'];

export type MissionDetailsData = {
  familyMission: FamilyMission;
  proofOfAchievement: any;
  comments: any[];
};

type RouteParams = {
  id: string;
  onRefresh?: (data: any) => void;
};

const useMissionDetailsController = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const {id: missionId} = route.params as RouteParams;
  const {familyMissionTypes, missionTypesLoading} = useFamilyMissionTypes();

  const [missionDetails, setMissionDetails] =
    useState<MissionDetailsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [reminderSent, setReminderSent] = useState(false);

  // Proof of achievement state
  const [proofLoading, setProofLoading] = useState(false);
  const [proofContent, setProofContent] = useState<string | null>(null);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [proofReviewVisible, setProofReviewVisible] = useState(false);

  const fetchMissionById = useCallback(async () => {
    try {
      setLoading(true);
      const response = (await API.API_Calls.Family.getMissionsById({
        missionId,
      })) as GetFamilyMissionsDetailResType & APIResponseType;
      if (response.withError) {
        setMissionDetails(null);
      } else {
        setMissionDetails(response.body);
      }
    } catch (e) {
      const err = e as {errorCode: string} | string;
      const isString = typeof err === 'string';
      dispatch(
        SetToast(
          API.getErrorMessage(isString ? '' : err.errorCode, isString ? err : ''),
          'danger',
        ),
      );
    } finally {
      setLoading(false);
    }
  }, [missionId, dispatch]);

  const goBack = useCallback(() => {
    const params = route.params as RouteParams;
    params?.onRefresh?.({selectedTabs: 0, statusCategory: 'ACTIVE'});
    navigation.goBack();
  }, [navigation, route.params]);

  const getMissionType = useCallback(
    (mission: FamilyMission): FamilyMissionType | undefined =>
      familyMissionTypes.find(
        ({key}) => key?.toUpperCase() === mission?.missionType?.toUpperCase(),
      ),
    [familyMissionTypes],
  );

  const getThemeUrl = useCallback(
    (mission: FamilyMission) => {
      const missionType = getMissionType(mission);
      const theme = missionType?.themes.find(
        (v) => v.id === mission?.missionIconId,
      );
      return theme?.url ?? missionType?.themes[0]?.url;
    },
    [getMissionType],
  );

  const COMPLETED_STATUSES = ['ACHIEVED', 'REWARDED', 'REWARD_INITIATED'];
  const NOT_ACHIEVED_STATUSES = ['REJECTED', 'NOT_ACHIEVED', 'REWARD_FAILED'];

  const getStatusBucket = useCallback(
    (mission: FamilyMission): StatusBucket => {
      const {missionStatus, missionStatusCategory} = mission;
      if (!missionStatus || missionStatus === 'NOT_STARTED')
        return 'NOT_STARTED';
      if (NOT_ACHIEVED_STATUSES.includes(missionStatus))
        return 'NOT_ACHIEVED';
      if (COMPLETED_STATUSES.includes(missionStatus)) return 'COMPLETED';
      // closed by the backend without landing on a known completed status
      // (e.g. still STARTED) — treat as not achieved instead of leaving it
      // on a stale date-based progress bar
      if (missionStatusCategory === 'CLOSED') return 'NOT_ACHIEVED';
      return 'ONGOING';
    },
    [],
  );

  const getProgress = useCallback((mission: FamilyMission) => {
    const bucket = getStatusBucket(mission);
    if (bucket === 'COMPLETED' || bucket === 'NOT_ACHIEVED') return 1;
    return getDateProgress(mission.startDate, mission.endDate);
  }, [getStatusBucket]);

  const getDaysLeft = useCallback(
    (mission: FamilyMission) => getDaysLeftUtil(mission.endDate),
    [],
  );

  const getStatusLabel = useCallback(
    (status: FamilyMission['missionStatus']): string => {
      const map: Record<string, string> = {
        STARTED: 'Ongoing.Status',
        NOT_STARTED: 'NotStarted.Status',
        ACHIEVED: 'Completed.Status',
        REWARDED: 'Rewarded.Status',
        REJECTED: 'NotAchieved.Status',
        NOT_ACHIEVED: 'NotAchieved.Status',
        REWARD_FAILED: 'NotAchieved.Status',
        REWARD_INITIATED: 'NotAchieved.Status',
      };
      return map[status] ?? '';
    },
    [],
  );


  // Check if reminder was already sent today
  useEffect(() => {
    if (missionDetails?.familyMission?.lastReminderTimestamp) {
      if (isSameDay(missionDetails.familyMission.lastReminderTimestamp)) {
        setReminderSent(true);
      }
    }
  }, [missionDetails]);

  const markMissionAsDone = useCallback(async () => {
    setActionLoading(true);
    try {
      const response = (await API.API_Calls.Family.MarkMissionAsAchieve({
        missionId,
      })) as APIResponseType;
      if (response.withError) {
        throw response;
      }
      dispatch(SetToast(t('FW.DoneMission.SuccessMsg'), 'success'));
      await fetchMissionById();
    } catch (_e) {
      // error handled by API layer
    } finally {
      setActionLoading(false);
    }
  }, [missionId, dispatch, fetchMissionById]);

  const askForReward = useCallback(async () => {
    setActionLoading(true);
    try {
      const response = (await API.API_Calls.Family.RewardReminder({
        missionId,
      })) as APIResponseType;
      if (response.withError) {
        throw response;
      }
      setReminderSent(true);
      dispatch(
        SetToast(t('FamilyWallets.MissionDet.SucessMsg2'), 'success'),
      );
    } catch (_e) {
      // error handled by API layer
    } finally {
      setActionLoading(false);
    }
  }, [missionId, dispatch]);

  // ─── Proof of Achievement ───────────────────────────────

  const hasProof = !!missionDetails?.proofOfAchievement?.proofOfAchievementFileName;

  // once proof was submitted, keep the section around so the kid can still
  // view it later — even after the mission moves on to REWARDED/REJECTED/etc.
  // and would otherwise fall outside PROOF_VISIBLE_STATUSES entirely
  const showProofSection =
    missionDetails?.familyMission?.missionType !== 'SAVING' &&
    (PROOF_VISIBLE_STATUSES.includes(
      missionDetails?.familyMission?.missionStatus ?? '',
    ) ||
      hasProof);

  const fetchProofContent = useCallback(async () => {
    const ref =
      missionDetails?.proofOfAchievement?.proofOfAchievementReference;
    const mid = missionDetails?.familyMission?.missionId;
    if (!ref || !mid) return;
    try {
      setProofLoading(true);
      const response = (await API.API_Calls.Family.getMissionProof({
        missionId: mid,
        proofOfAchievementReferenceId: ref,
      })) as unknown as APIResponseType;
      if (!response.withError) {
        setProofContent(
          (response as any).body?.proofOfAchievementContent ?? null,
        );
      }
    } catch (_e) {
      // silent
    } finally {
      setProofLoading(false);
    }
  }, [missionDetails]);

  const uploadProof = useCallback(
    async (asset: Asset) => {
      if (!asset.uri || !asset.type) return;
      const filePath = asset.uri.startsWith('file://')
        ? asset.uri.replace('file://', '')
        : asset.uri;
      const fileName =
        asset.fileName ??
        `image_${Date.now()}.${asset.type.split('/')[1]}`;
      const fileType = asset.type.split('/')[1]?.toUpperCase().replace("JPG","JPEG");

      let base64: string;
      try {
        base64 = await RNFS.readFile(filePath, 'base64');
      } catch (_e) {
        return;
      }

      try {
        setProofLoading(true);
        const response =
          (await API.API_Calls.Family.UpdateProofOfAchievementRequest({
            missionId,
            proofOfAchievementContent: base64,
            proofOfAchievementFileName: fileName,
            proofOfAchievementFileType: fileType,
          })) as unknown as APIResponseType;
        if (response.withError) throw response;
        dispatch(SetToast(t('FW.UploadPic.SuccessMsg'), 'success'));
        await fetchMissionById();
      } catch (e) {
        const err = e as {errorCode: string} | string;
        const isString = typeof err === 'string';
        dispatch(
          SetToast(
            API.getErrorMessage(isString ? '' : err.errorCode, isString ? err : ''),
            'danger',
          ),
        );
      } finally {
        setProofLoading(false);
      }
    },
    [missionId, dispatch, fetchMissionById],
  );

  const deleteProof = useCallback(async () => {
    try {
      setProofLoading(true);
      setProofReviewVisible(false);
      const response =
        (await API.API_Calls.Family.DeleteProofOfAchievementRequest({
          missionId,
        })) as APIResponseType;
      if (response.withError) throw response;
      setProofContent(null);
      dispatch(SetToast(t('FW.DeletePic.SuccessMsg'), 'success'));
      await fetchMissionById();
    } catch (_e) {
      // error handled by API layer
    } finally {
      setProofLoading(false);
    }
  }, [missionId, dispatch, fetchMissionById]);

  const retakeProof = useCallback(() => {
    setProofReviewVisible(false);
    setTimeout(() => setPickerVisible(true), 500);
  }, []);

  const onProofPress = useCallback(() => {
    if (hasProof) {
      fetchProofContent().then(() => setProofReviewVisible(true));
    } else {
      setPickerVisible(true);
    }
  }, [hasProof, fetchProofContent]);

  const handlePickerAsset = useCallback(
    (asset: Asset) => {
      if (asset.fileSize && asset.fileSize > MAX_FILE_SIZE) {
        dispatch(
          SetToast(t('FamilyWallets.UploadProof.ErrorMsg1'), 'danger'),
        );
        return;
      }
     
      // normalize the odd-but-real 'image/jpg' MIME some pickers return
      const fileType = asset.type?.split('/')[1]?.toUpperCase()
        .replace('JPG', 'JPEG');

      if (!fileType || !ALLOWED_PROOF_FILE_TYPES.includes(fileType)) {
        dispatch(SetToast(t('Emkan.Format.ErrorMsg'), 'danger'));
        return;
      }
      uploadProof(asset);
    },
    [dispatch, uploadProof],
  );

  const openCamera = useCallback(() => {
    setPickerVisible(false);
    launchCamera(
      {mediaType: 'photo', saveToPhotos: false, includeBase64: false},
      result => {
        if (result.didCancel || !result.assets?.length) return;
        handlePickerAsset(result.assets[0]);
      },
    );
  }, [handlePickerAsset]);

  const openGallery = useCallback(() => {
    setPickerVisible(false);
    launchImageLibrary(
      {mediaType: 'photo', selectionLimit: 1, includeBase64: false},
      result => {
        if (result.didCancel || !result.assets?.length) return;
        handlePickerAsset(result.assets[0]);
      },
    );
  }, [handlePickerAsset]);

  const navigateToRewardDetails = useCallback(() => {
    const mission = missionDetails?.familyMission;
    if (!mission) return;
    (navigation as any).navigate(
      PrivateRoutes.FAMILY_MISSION.FAMILY_MISSION_REWARD_DETAILS,
      {
        rewardAmount: mission.rewardAmount ?? 0,
        rewardType: 'MONEY',
        sentDate: mission.initiateRewardTimestamp
          ? formatDateTimeWithDot(mission.initiateRewardTimestamp)
          : undefined,
      },
    );
  }, [missionDetails, navigation]);

  return {
    missionId,
    missionDetails,
    loading,
    missionTypesLoading,
    familyMissionTypes,
    fetchMissionById,
    goBack,
    getMissionType,
    getThemeUrl,
    getProgress,
    getStatusBucket,
    getDaysLeft,
    getStatusLabel,
    navigateToRewardDetails,
    // Action card
    markMissionAsDone,
    askForReward,
    actionLoading,
    reminderSent,
    // Proof of achievement
    showProofSection,
    hasProof,
    proofLoading,
    proofContent,
    pickerVisible,
    setPickerVisible,
    proofReviewVisible,
    setProofReviewVisible,
    onProofPress,
    deleteProof,
    retakeProof,
    openCamera,
    openGallery,
  };
};

export default useMissionDetailsController;
