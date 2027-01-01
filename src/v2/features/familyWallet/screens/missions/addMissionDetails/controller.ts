import {useCallback, useMemo, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {useFamilyMember} from '../../../routes/context/familyMemberContext';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useCreateFamilyMission} from 'src/container/family.wallet/Hooks/useCreateFamilyMission';
import {useUpdateFamilyMission} from 'src/container/family.wallet/Hooks/useUpdateFamilyMission';
import languageUtil from 'urpay/utils/languageUtil';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import moment from 'moment';
import { dateFormatter } from 'urpay/utils/dateUtil';

const useController = () => {
  const navigation = useNavigation<any>();
  const {data} = useFamilyMember();
  const {addMission} = data;
  const {missionLoading, createFamilyMission} = useCreateFamilyMission();
  const {missionLoading: updateLoading, updateFamilyMission} =
    useUpdateFamilyMission();
  const {t} = useTranslation();
  const isEditing = !!addMission?.missionId;

  const navigateTo = useCallback(
    (route: string) => () => navigation.navigate(route),
    [navigation],
  );

  const missionTypeName = t(addMission?.selectedMissionType?.label ?? '');
  const isSavingMission =
    (addMission?.selectedMissionType?.key ?? '').toUpperCase() === 'SAVING';

  const formatDate = useCallback(
    (date?: string) => (date ? dateFormatter(new Date(date), false) : ''),
    [],
  );

  const detailRows = useMemo(
    () => [
      {
        id: 'type',
        title: {key: 'FamilyWallets.ConfirmaMission.Label1'},
        subtitle: missionTypeName,
      },
      {
        id: 'name',
        title: {key: 'FamilyWallets.ConfirmaMission.Label2'},
        button: {
          id: 'editName',
          iconName: 'pen',
          label: addMission?.missionName ?? '',
          onPress: navigateTo(PrivateRoutes.FAMILY_ROUTES.ADD_MISSION),
        },
      },
      isSavingMission
        ? {
            id: 'savingAmount',
            title: {key: 'FamilyWallets.ConfirmaMission.Label8'},
            amount: addMission?.savingAmount,
            button: {
              id: 'editSavingAmount',
              iconName: 'pen',
              onPress: navigateTo(PrivateRoutes.FAMILY_ROUTES.ADD_MISSION),
            },
          }
        : {
            id: 'target',
            title: {key: 'FamilyWallets.ConfirmaMission.Label3'},
            button: {
              id: 'editTarget',
              iconName: 'pen',
              label: addMission?.missonDescription ?? '',
              onPress: navigateTo(PrivateRoutes.FAMILY_ROUTES.ADD_MISSION),
            },
          },
      {
        id: 'reward',
        title: {key: 'FamilyWallets.ConfirmaMission.Label4'},
        amount: addMission?.rewardAmount,
        button: {
          id: 'editReward',
          iconName: 'pen',
          onPress: navigateTo(
            PrivateRoutes.FAMILY_ROUTES.MISSION_REWARD_AMOUNT,
          ),
        },
      },
      {
        id: 'start',
        title: {key: 'FamilyWallets.ConfirmaMission.Label5'},
        button: {
          id: 'editStart',
          iconName: 'pen',
          label: formatDate(addMission?.startDate),
          onPress: navigateTo(PrivateRoutes.FAMILY_ROUTES.MISSION_DEADLINE),
        },
      },
      {
        id: 'end',
        title: {key: 'FamilyWallets.ConfirmaMission.Label6'},
        button: {
          id: 'editEnd',
          iconName: 'pen',
          label: formatDate(addMission?.endDate),
          onPress: navigateTo(PrivateRoutes.FAMILY_ROUTES.MISSION_DEADLINE),
        },
      },
    ],
    [addMission, missionTypeName, isSavingMission, navigateTo, formatDate],
  );

  const memberRows: ICellViewProps[] = useMemo(
    () =>
      (addMission?.memebers ?? []).map((m) => {
        const name = languageUtil.translate({
          ar: `${m.nameAr.firstName} ${m.nameAr.familyName}`,
          en: `${m.nameEn.firstName} ${m.nameEn.familyName}`,
        });
        return {
          id: m.consumerId,
          avatar: {text: name},
          title: name,
          subtitle2: m.mobileNumber,
          button: {
            id: 'editMember',
            iconName: 'pen',
            type: 'text_action',
            appearance: 'button_small',
            onPress: navigateTo(PrivateRoutes.FAMILY_ROUTES.ADD_MISSION),
          },
        };
      }),
    [addMission?.memebers, navigateTo],
  );

  const onConfirm = useCallback(async () => {
    if (!addMission) return;

    const isSaving =
      (addMission.selectedMissionType?.key ?? '').toUpperCase() === 'SAVING';

    const missionIconThemeId =
      addMission.selectedMissionType?.themes?.[0]?.id?.toString() ?? '';

    if (isEditing) {
      const result = await updateFamilyMission({
        missionId: addMission.missionId!,
        missionIconId: missionIconThemeId,
        missionName: addMission.missionName,
        ...(isSaving
          ? {savingAmount: addMission.savingAmount ?? 0}
          : {missionRule: addMission.missonDescription}),
        rewardAmount: addMission.rewardAmount ?? 0,
        startDate: addMission.startDate ?? '',
        endDate: addMission.endDate ?? '',
      });

      if (result) {
        navigation.navigate(PrivateRoutes.FAMILY_ROUTES.ADD_MISSION_SUCCESS);
      }
      return;
    }

    const uniqueMembers = [
      ...new Set(addMission.memebers?.map((m) => m.consumerId) ?? []),
    ];

    const result = await createFamilyMission({
      missionType: (
        addMission.selectedMissionType?.key ?? 'GENERIC'
      ).toUpperCase() as any,
      missionIconId: missionIconThemeId,
      missionName: addMission.missionName,
      ...(isSaving
        ? {savingAmount: addMission.savingAmount ?? 0}
        : {missionRule: addMission.missonDescription}),
      rewardAmount: addMission.rewardAmount ?? 0,
      startDate: addMission.startDate ?? '',
      endDate: addMission.endDate ?? '',
      familyMembers: uniqueMembers,
    });

    if (result) {
      navigation.navigate(PrivateRoutes.FAMILY_ROUTES.ADD_MISSION_SUCCESS);
    }
  }, [addMission, isEditing, createFamilyMission, updateFamilyMission, navigation]);

  return {
    detailRows,
    memberRows,
    onConfirm,
    isEditing,
    isLoading: missionLoading || updateLoading,
  };
};

export default useController;