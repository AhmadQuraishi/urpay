import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useFamilyMember} from '../../routes/context/familyMemberContext';
import {Util} from 'urpay/utils';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {SELECTED_ACCOUNT} from '../../routes/context/familyConstants';
import {
  getFamilyPermissions,
  updateFamilyPermissions,
  updateFamilyMemberStatus,
  manageFamilyProfile,
  getTierDetails,
} from '../../api';
import {PermissionsMap} from '../../api/types';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {
  FIELD_TYPES,
  OPERATORS,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import {
  PERMISSION_TEXT_MAPPING,
  FIELD_NAMES,
  PERMISSION_GROUPS_WITH_LIMITS,
} from './constants';
import {KidSettingsFormValues, MaxLimits} from './types';
import {ConfirmSheetRef} from 'src/v2/components/templates/sheets/confirmSheet';
import {IScreenWithFormRef} from 'src/v2/components/templates/screens/screenWithForm/types';
import pickBy from 'lodash/pickBy';

const useController = () => {
  const reduxDispatch = useDispatch();
  const {t} = useTranslation();
  const {
    data: {selectedAccount},
    dispatch: contextDispatch,
  } = useFamilyMember();

  const wallet = selectedAccount?.wallets?.[0];
  const confirmSheetRef = useRef<ConfirmSheetRef>(null);
  const screenRef = useRef<IScreenWithFormRef>(null);
  const previousFreezeValueRef = useRef<boolean>(
    selectedAccount?.freezed ?? false,
  );

  const [permissions, setPermissions] = useState<PermissionsMap>({});
  const [maxLimits, setMaxLimits] = useState<MaxLimits>({});
  const [allowedTransactionGroups, setAllowedTransactionGroups] = useState<
    string[]
  >([]);
  const [isFrozen, setIsFrozen] = useState(selectedAccount?.freezed ?? false);
  const [isNotifyEnabled, setIsNotifyEnabled] = useState(
    selectedAccount?.notifyFamilyHead ?? false,
  );
  const [loading, setLoading] = useState(true);
  const [pendingFreezeValue, setPendingFreezeValue] = useState<boolean | null>(
    null,
  );
  const maxLimitDecider = (
    groupLimit: number,
    globalLimit: number,
  ): number => {
    if (groupLimit < 0 || !groupLimit) {
      return globalLimit;
    }
    return Math.min(globalLimit, groupLimit);
  };

  const fetchPermissions = useCallback(async () => {
    if (!selectedAccount?.consumerId) return;
    setLoading(true);

    try {
      const response = await getFamilyPermissions({
        familyMemberId: selectedAccount.consumerId,
      });

      if (response.withError) {
        reduxDispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger'),
        );
        return;
      }

      if (!response.familyPermissions) return;

      let permissionsData = response.familyPermissions;

      // Merge tier max limits
      if (wallet?.tierId) {
        const tierResponse = await getTierDetails({
          tierId: wallet.tierId,
          allowAllTxnGroups: true,
          invalidateCache: true,
        });

        if (!tierResponse.withError && tierResponse.body) {
          const groupLimits = tierResponse.body.allowedTransactionGroups;
          const newMaxLimits: MaxLimits = {};

          groupLimits.forEach(element => {
            if (permissionsData[element.transactionGroupCode]) {
              const maxMonthly = maxLimitDecider(
                element.outgoingMonthlyLimit,
                tierResponse.body.outgoingMonthlyLimit,
              );
              const maxDaily = maxLimitDecider(
                element.outgoingDailyLimit,
                tierResponse.body.outgoingDailyLimit,
              );

              permissionsData[
                element.transactionGroupCode
              ].maxOutgoingMonthlyLimit = maxMonthly;
              permissionsData[
                element.transactionGroupCode
              ].maxOutgoingDailyLimit = maxDaily;

              newMaxLimits[element.transactionGroupCode] = {
                maxDaily,
                maxMonthly,
              };
            }
          });

          setMaxLimits(newMaxLimits);
        }
      }

      // Filter by Firebase Remote Config
      await Util.Functions.fetchRemoteConfig();
      const remoteResponse = Util.Functions.getRemoteValue(
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.FAMILY_PERMISSIONS,
      );
      const parsedPermissions: string[] = JSON.parse(remoteResponse);
      setAllowedTransactionGroups(parsedPermissions);

      const filtered = pickBy(permissionsData, (_value, key) =>
        parsedPermissions.includes(key),
      ) as PermissionsMap;

      setPermissions(filtered);
    } catch (e: any) {
      reduxDispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [selectedAccount?.consumerId, wallet?.tierId]);

  useEffect(() => {
    fetchPermissions();
  }, []);

  const buildMonthlyLimitField = (
    groupCode: string,
    permissionsState: PermissionsMap,
    disableConditions: any[],
  ) => {
    const monthlyFieldName = `${groupCode}_monthly`;
    const max = maxLimits[groupCode];

    return {
      name: monthlyFieldName,
      label: {key: 'FWNew.Spending.Label1'},
      type: FIELD_TYPES.NUMBER,
      disabled: false,
      conditional: {disable: disableConditions},
      defaultValue: permissionsState[groupCode]?.outgoingMonthlyLimit?.toString() || '',
      placeholder: {key: 'FWNew.Spending.Label1'},
      helpTextResolver: () =>
        max
          ? {
              key: 'FWNew.Spending.Hint',
              interpolationMap: {
                amount: Util.Functions.MoneyFormat(max.maxMonthly),
              },
            }
          : undefined,
      validation: max
        ? [
            {
              type: VALIDATION_TYPES.MAX,
              value: max.maxMonthly,
              message: {
                key: 'FWNew.Spending.Hint',
                interpolationMap: {
                  amount: Util.Functions.MoneyFormat(max.maxMonthly),
                },
              },
            },
          ]
        : undefined,
      order: 2,
    };
  };

  const buildDailyLimitField = (
    groupCode: string,
    permissionsState: PermissionsMap,
    disableConditions: any[],
  ) => {
    const dailyFieldName = `${groupCode}_daily`;
    const max = maxLimits[groupCode];

    return {
      name: dailyFieldName,
      label: {key: 'FWNew.Spending.Label2'},
      type: FIELD_TYPES.NUMBER,
      disabled: false,
      conditional: {disable: disableConditions},
      defaultValue: permissionsState[groupCode]?.outgoingDailyLimit?.toString() || '',
      placeholder: {key: 'FWNew.Spending.Label2'},
      helpTextResolver: () =>
        max
          ? {
              key: 'FWNew.Spending.Hint',
              interpolationMap: {
                amount: Util.Functions.MoneyFormat(max.maxDaily),
              },
            }
          : undefined,
      validation: max
        ? [
            {
              type: VALIDATION_TYPES.MAX,
              value: max.maxDaily,
              message: {
                key: 'FWNew.Spending.Hint',
                interpolationMap: {
                  amount: Util.Functions.MoneyFormat(max.maxDaily),
                },
              },
            },
          ]
        : undefined,
      order: 3,
    };
  };

  // Build limit fields for a permission group
  const buildLimitFields = (
    groupCode: string,
    permissionsState: PermissionsMap,
  ) => {
    // Disable when frozen OR when the parent switch is OFF
    const disableConditions: any[] = [
      {field: FIELD_NAMES.FREEZE, operator: OPERATORS.EQUALS, value: true, action: 'disable'},
      {field: groupCode, operator: OPERATORS.EQUALS, value: false, action: 'disable'},
    ];

    return [
      buildMonthlyLimitField(groupCode, permissionsState, disableConditions),
      buildDailyLimitField(groupCode, permissionsState, disableConditions),
    ];
  };

  // Build permission fields for a transaction group
  const buildPermissionFields = (
    groupCode: string,
    startOrder: number,
    permissionsState: PermissionsMap,
  ) => {
    const mapping = PERMISSION_TEXT_MAPPING[groupCode];
    if (!mapping) return [];

    const hasLimits = PERMISSION_GROUPS_WITH_LIMITS.includes(
      groupCode as (typeof PERMISSION_GROUPS_WITH_LIMITS)[number],
    );

    const fields: any[] = [
      {
        name: groupCode,
        label: {key: mapping.label},
        type: FIELD_TYPES.SWITCH,
        disabled: false,
        conditional: {
          disable: [
            {
              field: FIELD_NAMES.FREEZE,
              operator: OPERATORS.EQUALS,
              value: true,
              action: 'disable',
            },
          ],
        },
        defaultValue: permissionsState[groupCode]?.isEnabled ?? false,
        options: [
          {
            label: {key: mapping.label},
            subLabel: {key: mapping.subText},
            value: groupCode,
          },
        ],
        align: 'end',
        order: startOrder,
      },
    ];

    if (hasLimits) {
      fields.push(
        ...buildLimitFields(groupCode, permissionsState).map((f, i) => ({
          ...f,
          order: startOrder + i + 1,
        })),
      );
    }

    return fields;
  };

  const formConfig = useMemo((): FormConfig => {
    const fields: any[] = [
      {
        name: FIELD_NAMES.NOTIFICATIONS,
        label: {key: 'parentKidProfile.swis'},
        type: FIELD_TYPES.SWITCH,
        defaultValue: isNotifyEnabled,
        options: [
          {
            label: {key: 'parentKidProfile.swis'},
            value: FIELD_NAMES.NOTIFICATIONS,
          },
        ],
        align: 'end',
        order: 1,
      },
      {
        name: FIELD_NAMES.FREEZE,
        label: {key: 'parentKidProfile.switcher'},
        type: FIELD_TYPES.SWITCH,
        defaultValue: isFrozen,
        options: [
          {
            label: {key: 'parentKidProfile.switcher'},
            subLabel: {key: 'parentKidProfile.frozenDesc'},
            value: FIELD_NAMES.FREEZE,
          },
        ],
        align: 'end',
        order: 2,
      },
    ];

    // Build permission fields from allowed transaction groups
    let fieldOrder = 3;
    allowedTransactionGroups.forEach(groupCode => {
      const permFields = buildPermissionFields(groupCode, fieldOrder, permissions);
      fields.push(...permFields);
      fieldOrder += permFields.length;
    });

    return {
      id: 'kidSettings',
      sections: [
        {
          name: 'kidSettings',
          fields,
          order: 1,
        },
      ],
    };
  }, [
    isFrozen,
    isNotifyEnabled,
    permissions,
    allowedTransactionGroups,
    maxLimits,
  ]);

  const initialValues = useMemo(() => {
    const values: Record<string, any> = {
      [FIELD_NAMES.NOTIFICATIONS]: isNotifyEnabled,
      [FIELD_NAMES.FREEZE]: isFrozen,
    };

    allowedTransactionGroups.forEach(groupCode => {
      values[groupCode] = permissions[groupCode]?.isEnabled ?? false;

      if (
        PERMISSION_GROUPS_WITH_LIMITS.includes(
          groupCode as (typeof PERMISSION_GROUPS_WITH_LIMITS)[number],
        )
      ) {
        values[`${groupCode}_monthly`] =
          permissions[groupCode]?.outgoingMonthlyLimit?.toString() || '';
        values[`${groupCode}_daily`] =
          permissions[groupCode]?.outgoingDailyLimit?.toString() || '';
      }
    });

    return values;
  }, [isFrozen, isNotifyEnabled, permissions, allowedTransactionGroups]);

  // shared by the confirmed-freeze and the instant-unfreeze paths below —
  // matches src/container/parentKidProfile/parentFreezeKid.js's
  // freezeAccount/unFreezAccount: only freezing shows a success toast
  const updateFreezeStatus = useCallback(
    async (nextValue: boolean, showSuccessToast: boolean) => {
      if (!selectedAccount?.consumerId) return;

      setLoading(true);
      try {
        const response = await updateFamilyMemberStatus({
          familyMemberConsumerId: selectedAccount.consumerId,
          action: nextValue ? 'FREEZE' : 'UNFREEZE',
        });

        if (response.withError) {
          reduxDispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger'),
          );
          screenRef.current?.formRef.current?.setFieldValue?.(
            FIELD_NAMES.FREEZE,
            previousFreezeValueRef.current,
          );
          return;
        }

        setIsFrozen(nextValue);
        if (showSuccessToast) {
          reduxDispatch(
            SetToast(t('parentKidProfile.messages.freezeSuccess'), 'success'),
          );
        }

        // Update context so MemberDetails reflects the change
        contextDispatch({
          type: SELECTED_ACCOUNT,
          payload: {
            account: {
              ...selectedAccount,
              freezed: nextValue,
            },
          },
        });
      } catch (e: any) {
        reduxDispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        screenRef.current?.formRef.current?.setFieldValue?.(
          FIELD_NAMES.FREEZE,
          previousFreezeValueRef.current,
        );
      } finally {
        setLoading(false);
      }
    },
    [selectedAccount, contextDispatch, reduxDispatch, t],
  );

  const onFieldChange = useCallback(
    (fieldName: string, value: any) => {
      if (fieldName === FIELD_NAMES.FREEZE) {
        previousFreezeValueRef.current = isFrozen;
        if (value) {
          // freezing needs confirmation first
          setPendingFreezeValue(value);
          confirmSheetRef.current?.open();
        } else {
          // unfreezing is immediate — no confirmation, no success toast
          updateFreezeStatus(false, false);
        }
        return;
      }
    },
    [isFrozen, updateFreezeStatus],
  );

  const handleFreezeConfirm = useCallback(async () => {
    if (pendingFreezeValue === null) return;
    confirmSheetRef.current?.close();
    await updateFreezeStatus(pendingFreezeValue, true);
    setPendingFreezeValue(null);
  }, [pendingFreezeValue, updateFreezeStatus]);

  const handleFreezeCancel = useCallback(() => {
    confirmSheetRef.current?.close();
    screenRef.current?.formRef.current?.setFieldValue?.(
      FIELD_NAMES.FREEZE,
      previousFreezeValueRef.current,
    );
    setPendingFreezeValue(null);
  }, []);

  const handleSubmit = useCallback(
    async (values: KidSettingsFormValues) => {
      if (!selectedAccount?.consumerId) return;
      setLoading(true);

      try {
        // Handle notifications toggle
        const notifyChanged = values.notifications !== isNotifyEnabled;
        if (notifyChanged) {
          const notifyResponse = await manageFamilyProfile({
            familyMemberId: selectedAccount.consumerId,
            notifyFamilyHead: values.notifications,
          });

          if (notifyResponse.withError) {
            reduxDispatch(
              SetToast(
                API.getErrorMessage(notifyResponse.errorCode),
                'danger',
              ),
            );
            setLoading(false);
            return;
          }

          setIsNotifyEnabled(values.notifications);
        }

        // Build permissions payload
        const familyPermissionsPayload = allowedTransactionGroups.map(key => {
          const permissionEntry = permissions[key];
          const isToggled = values[key as keyof KidSettingsFormValues];
          const monthlyKey =
            `${key}_monthly` as keyof KidSettingsFormValues;
          const dailyKey = `${key}_daily` as keyof KidSettingsFormValues;

          return {
            isEnabled:
              typeof isToggled === 'boolean'
                ? isToggled
                : permissionEntry?.isEnabled ?? false,
            enabled:
              typeof isToggled === 'boolean'
                ? isToggled
                : permissionEntry?.enabled,
            outgoingMonthlyLimit:
              Number(values[monthlyKey]) || permissionEntry?.outgoingMonthlyLimit || 0,
            outgoingDailyLimit:
              Number(values[dailyKey]) || permissionEntry?.outgoingDailyLimit || 0,
            transactionGroupCode: key,
          };
        });

        // Validate monthly >= daily for each permission with limits
        for (const perm of familyPermissionsPayload) {
          if (
            PERMISSION_GROUPS_WITH_LIMITS.includes(
              perm.transactionGroupCode as (typeof PERMISSION_GROUPS_WITH_LIMITS)[number],
            )
          ) {
            if (perm.outgoingMonthlyLimit < perm.outgoingDailyLimit) {
              reduxDispatch(
                SetToast(t('family.messages.isNotValidLimit'), 'danger'),
              );
              setLoading(false);
              return;
            }
          }
        }

        const response = await updateFamilyPermissions({
          familyMemberId: selectedAccount.consumerId,
          familyPermissions: familyPermissionsPayload,
        });

        if (response.withError) {
          reduxDispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger'),
          );
        } else {
          reduxDispatch(SetToast(t('FWNew.Success.SuccessMsg'), 'success'));
          await fetchPermissions();
        }
      } catch (e: any) {
        reduxDispatch(
          SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'),
        );
      } finally {
        setLoading(false);
      }
    },
    [permissions, isNotifyEnabled, selectedAccount],
  );

  return {
    formConfig,
    initialValues,
    handleSubmit,
    onFieldChange,
    loading,
    confirmSheetRef,
    screenRef,
    handleFreezeConfirm,
    handleFreezeCancel,
    // userName,
    isFrozen,
  };
};

export default useController;
