import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useFamilyMember} from '../../../routes/context/familyMemberContext';
import {FormField} from 'src/v2/components/organisms/formBuilder/types';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {useDispatch, useSelector} from 'react-redux';
import {getFamilyMembers} from 'urpay/redux/redux.selectors';
import {SetToast} from 'urpay/redux/redux.actions';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import languageUtil from 'urpay/utils/languageUtil';
import {useTranslation} from 'react-i18next';
import {CategoryItem} from '../../../api/types';
import {ADD_MISION} from '../../../routes/context/familyConstants';
import {FamilyMember} from '../../../types/familyMember';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useGetMission} from 'src/container/family.wallet/Hooks/useGetFamilyMission';
import API from 'urpay/api';

const useController = () => {
  const {
    data: {addMission, selectedAccount, missionIcons},
    dispatch,
  } = useFamilyMember();
  const familyMembers = useSelector(getFamilyMembers);
  const reduxDispatch = useDispatch();
  const {t} = useTranslation();
  const navigate = useNavigation<any>();
  const {selectedMissionType} = addMission || {};
  const isSavingMission = selectedMissionType?.key?.toUpperCase() === 'SAVING';
  const isEditing = !!addMission?.missionId;

  // pre-fill the form when editing an existing mission (see missionDetails'
  // onEditPress, which seeds addMission before navigating here)
  const initialValues = useMemo(
    () => ({
      missionName: addMission?.missionName ?? '',
      missionDetails: addMission?.missonDescription ?? '',
      savingAmount: addMission?.savingAmount?.toString() ?? '',
    }),
    [addMission?.missionName, addMission?.missonDescription, addMission?.savingAmount]
  );

  // for SAVING missions the goal amount entered here can't exceed the kid's
  // tier max balance (validated inline, mirroring missionRewardAmount)
  const [maxBalanceLimit, setMaxBalanceLimit] = useState(0);

  useEffect(() => {
    (async () => {
      const tierId = selectedAccount?.wallets?.[0]?.tierId;
      if (!tierId) return;
      const response = await API.API_Calls.WalletManage.getTierDetails({
        tierId,
      } as any);
      setMaxBalanceLimit(response.withError ? 0 : response.body.maxBalance);
    })();
  }, [selectedAccount?.wallets]);

  const [isSwitchActive, setIsSwitchActive] = useState(false);
  const [selectedMembers, setSelectedMembers] = useState<FamilyMember[]>([]);
  const selectedUserMobileNumber = selectedAccount?.mobileNumber;
  const modalRef = useRef<any>();

  // a kid can only have so many active missions at once per type; fetch the
  // cap and each member's current count so it can be enforced before submit
  const {getFamilyMissionsCount, familyMembersMissionsCount} = useGetMission();

  useEffect(() => {
    getFamilyMissionsCount(
      isSavingMission ? 'SAVING' : 'GENERIC',
      selectedAccount?.consumerId ?? ''
    );
  }, [isSavingMission]);

  const isMemberAtMissionCap = useCallback(
    (consumerId: string) =>
      (familyMembersMissionsCount.memberMissionCounts[consumerId] || 0) >=
      familyMembersMissionsCount.maxActiveMissionsCount,
    [familyMembersMissionsCount]
  );

  const onMissionSelect = useCallback((id: string, item: CategoryItem) => {
    dispatch({
      type: ADD_MISION,
      payload: {
        selectedMissionType: item,
      },
    });
    modalRef?.current?.close();
  }, []);

  const showModal = useCallback(() => {
    modalRef?.current?.open();
  }, []);

  const sortedFamilyMembers = useMemo(() => {
    if (!familyMembers?.length) return [];

    return [...familyMembers].sort((a, b) => {
      const aIsMain = a.mobileNumber === selectedUserMobileNumber;
      const bIsMain = b.mobileNumber === selectedUserMobileNumber;

      if (aIsMain === bIsMain) return 0;
      return aIsMain ? -1 : 1; // main user first
    });
  }, [familyMembers, selectedUserMobileNumber]);

  const handleSwitchButton = useCallback(
    (context: {
      values: Record<string, any>;
      field: FormField;
    }): LabelTranslationType | undefined => {
      setIsSwitchActive(context.values['members']);

      return undefined;
    },
    []
  );

  const familyMembersOptions: ICellViewProps[] = useMemo(() => {
    return sortedFamilyMembers.map((member, index) => {
      const name = languageUtil.translate({
        en: member.nameEn.firstName + ' ' + member.nameEn.familyName,
        ar: member.nameAr.firstName + ' ' + member.nameAr.familyName,
      });

      const isChecked = selectedMembers.some(
        (m) => m.consumerId === member.consumerId
      );
      const isMainUser = member.mobileNumber === selectedUserMobileNumber;

      return {
        id: member.consumerId,
        avatar: {
          iconName: 'person#revamp',
        },
        title: name,
        subtitle2: member.mobileNumber,
        checkBox: {
          checked: isMainUser ? true : isChecked,
          onChange: (checked) => {
            if (checked && isMemberAtMissionCap(member.consumerId)) {
              reduxDispatch(
                SetToast(
                  isSavingMission
                    ? t('FamilyWalletKidID.ErrorMsg3')
                    : t('OtherMMission.ErrorMsg', {
                        Value: familyMembersMissionsCount.maxActiveMissionsCount,
                      }),
                  'danger'
                )
              );
              return;
            }
            setSelectedMembers((prev) => {
              if (checked) {
                return [...prev, member];
              } else {
                return prev.filter((m) => m.consumerId !== member.consumerId);
              }
            });
          },
        },
        withCheckBox: true,
      } as ICellViewProps;
    });
  }, [
    sortedFamilyMembers,
    selectedMembers,
    isMemberAtMissionCap,
    isSavingMission,
    familyMembersMissionsCount.maxActiveMissionsCount,
    reduxDispatch,
    t,
  ]);

  const handleSubmit = useCallback(
    (values: Record<string, any>) => {
      // editing an already-assigned mission shouldn't be blocked by the cap —
      // that mission is already counted in memberMissionCounts
      if (
        !isEditing &&
        selectedAccount &&
        isMemberAtMissionCap(selectedAccount.consumerId)
      ) {
        reduxDispatch(
          SetToast(
            isSavingMission
              ? t('FW.SavingMiss.ErrorMsg1')
              : t('NewMissiErr.ErrorMsg', {
                  Value: familyMembersMissionsCount.maxActiveMissionsCount,
                }),
            'danger'
          )
        );
        return;
      }

      selectedMembers.push(selectedAccount!);
      dispatch({
        type: ADD_MISION,
        payload: {
          missionName: values['missionName'],
          missonDescription: isSavingMission ? undefined : values['missionDetails'],
          savingAmount: isSavingMission
            ? Number(values['savingAmount']) || 0
            : undefined,
          memebers: selectedMembers,
        },
      });

      navigate.navigate(PrivateRoutes.FAMILY_ROUTES.MISSION_REWARD_AMOUNT);
    },
    [
      isEditing,
      selectedMissionType,
      isSwitchActive,
      selectedMembers,
      selectedAccount,
      isMemberAtMissionCap,
      isSavingMission,
      familyMembersMissionsCount.maxActiveMissionsCount,
      reduxDispatch,
      t,
    ]
  );

  return {
    selectedMissionType,
    isSwitchActive,
    familyMembersOptions,
    modalRef,
    missionIcons: missionIcons?.['missions'],
    showModal,
    handleSwitchButton,
    onMissionSelect,
    handleSubmit,
    isEditing,
    initialValues,
    isSavingMission,
    maxBalanceLimit,
  };
};

export default useController;
