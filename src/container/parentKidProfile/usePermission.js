// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import type {TransactionGroupCodeType} from '../../api/family.types';
import type {FamilyMemberType} from '../../api/family.types';
import type {GetWalletConsumedLimitResType} from '../../api/consumerMng.types';
import {useTranslation} from 'react-i18next';
import pickBy from 'lodash/pickBy';
import {Util} from 'urpay/utils/index';
import type {
  ConfigPermission,
  ConfigType,
  PermissionsType,
  UsePermissionResponseType,
} from './types';
import {textMapping} from './mapping';

export const usePermission = (props: {
  member: FamilyMemberType,
}): UsePermissionResponseType => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const member = props.member;
  const [allowedTransactionGroups, setAllowedTransactionGroups] = useState<
    Array<string>,
  >([]);
  const [config, setConfig] = React.useState<
    Omit<ConfigType, 'configPermissions'>,
  >({
    permissions: {},
    loading: true,
  });

  useEffect(() => {
    getPermissionsAPI();
  }, []);

  const setPermissions = (
    newPermissions: PermissionsType,
    loading: boolean = false
  ) => {
    setConfig((pre) => ({
      ...pre,
      permissions: newPermissions,
      loading: loading,
    }));
  };
  const setLoader = (loading: boolean) => {
    setConfig((pre) => ({...pre, loading: loading}));
  };

  const isValidateAmount = (limits: {
    outgoingMonthlyLimit: any,
    outgoingDailyLimit: any,
  }) => {
    if (
      Number(limits.outgoingMonthlyLimit) < Number(limits.outgoingDailyLimit)
    ) {
      dispatch(SetToast(t('family.messages.isNotValidLimit'), 'danger'));
      return false;
    }
    return true;
  };

  const updateLimit = async (
    type: TransactionGroupCodeType,
    limit: {outgoingMonthlyLimit: number, outgoingDailyLimit: number}
  ) => {
    setLoader(true);
    if (!isValidateAmount(limit)) {
      setLoader(false);
      return;
    }

    let newPermissions = {...config.permissions};
    //will be used to reset to the old values in case of failur request
    const oldValues = {...config.permissions};
    newPermissions[type] = {
      ...newPermissions[type],
      ...limit,
    };

    try {
      const response = await API.API_Calls.Family.updateFamilyPermissions({
        familyMemberId: member?.consumerId,
        familyPermissions: Object.keys(newPermissions).map((key) => {
          return {
            isEnabled: newPermissions[key]?.isEnabled,
            outgoingMonthlyLimit: Number(
              newPermissions[key]?.outgoingMonthlyLimit
            ),
            outgoingDailyLimit: Number(newPermissions[key]?.outgoingDailyLimit),
            transactionGroupCode: key,
          };
        }),
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setPermissions(oldValues);
      } else {
        dispatch(SetToast(t('FWNew.Success.SuccessMsg'), 'success'));
        await getPermissionsAPI();
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoader(false);
    }
  };

  const getPermissionsAPI = async () => {
    setLoader(true);
    try {
      const response = await API.API_Calls.Family.getFamilyPermissions({
        familyMemberId: member?.consumerId,
      });

      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }
      if (response.familyPermissions === null) {
        return;
      }

      let permissionsArray = response.familyPermissions;
      const kidLimits = await API.API_Calls.WalletManage.getTierDetails({
        tierId: member.wallets[0].tierId,
        allowAllTxnGroups: true,
        invalidateCache: true,
      });
      if (kidLimits.withError) {
        dispatch(SetToast(API.getErrorMessage(kidLimits.errorCode), 'danger'));
      } else {
        const arrayOfLimit: GetWalletConsumedLimitResType =
          kidLimits.body.allowedTransactionGroups;

        arrayOfLimit.forEach((element, index) => {
          if (permissionsArray[element.transactionGroupCode] !== undefined) {
            permissionsArray[
              element.transactionGroupCode
            ].maxOutgoingMonthlyLimit = maxLimitDecider(
              element.outgoingMonthlyLimit,
              kidLimits.body.outgoingMonthlyLimit
            );
            permissionsArray[
              element.transactionGroupCode
            ].maxOutgoingDailyLimit = maxLimitDecider(
              element.outgoingDailyLimit,
              kidLimits.body.outgoingDailyLimit
            );
          }
        });
      }

      await Util.Functions.fetchRemoteConfig();

      const remoteResponse = Util.Functions.getRemoteValue(
        Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.FAMILY_PERMISSIONS
      );

      const parsedPermissions = (JSON.parse(remoteResponse): Array<string>);

      setAllowedTransactionGroups(parsedPermissions);

      const result = pickBy(permissionsArray, (value, key) => {
        return parsedPermissions.some((v) => v === key);
      });

      setPermissions(result);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e), 'danger'));
    } finally {
      setLoader(false);
    }
  };

  const maxLimitDecider = (groupLimit: number, globalLimit: number) => {
    if (groupLimit < 0 || !groupLimit) {
      return globalLimit;
    }
    return Math.min(globalLimit, groupLimit);
  };

  const updatePermissionAPI = async (
    type: TransactionGroupCodeType,
    value: boolean
  ) => {
    let newPermissions = {...config.permissions};

    //will be used to reset to the old values in case of failur request
    const oldValues = {...config.permissions};
    newPermissions[type].isEnabled = value;

    setLoader(true);

    try {
      const response = await API.API_Calls.Family.updateFamilyPermissions({
        familyMemberId: member?.consumerId,
        familyPermissions: Object.keys(newPermissions).map((key) => {
          return {
            enabled: newPermissions[key]?.enabled,
            isEnabled: newPermissions[key]?.isEnabled,
            outgoingDailyLimit: newPermissions[key]?.dailyLimit,
            outgoingMonthlyLimit: newPermissions[key]?.monthlyLimit,
            transactionGroupCode: newPermissions[key]?.transactionGroupCode,
          };
        }),
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setPermissions(oldValues);
        setLoader(false);
      } else {
        dispatch(
          SetToast(t(`FWNew.Success.SuccessMsg${value ? '' : 2}`), 'success')
        );

        getPermissionsAPI();
      }
    } catch (e) {
      console.error(e);
      setLoader(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const configPermissions = allowedTransactionGroups.map((item) => {
    const result: ConfigPermission = {
      label: t(textMapping[item].label),
      subText: t(textMapping[item].subText),
      action: (value: boolean) => updatePermissionAPI(item, value),
      value: (config.permissions?.[item]: any),
      isEnabled: config.permissions?.[item]?.isEnabled,
      type: item,
    };
    if (
      config.permissions?.[item]?.maxOutgoingMonthlyLimit &&
      config.permissions?.[item]?.outgoingMonthlyLimit
    ) {
      result.monthlyLimit = {
        monthlyMax: config.permissions?.[item]?.maxOutgoingMonthlyLimit,
        monthlySet: config.permissions?.[item]?.outgoingMonthlyLimit,
      };
    }
    if (
      config.permissions?.[item]?.maxOutgoingDailyLimit &&
      config.permissions?.[item]?.outgoingDailyLimit
    ) {
      result.dailyLimit = {
        dailyMax: config.permissions?.[item]?.maxOutgoingDailyLimit,
        dailySet: config.permissions?.[item]?.outgoingDailyLimit,
      };
    }
    return result;
  });

  return {
    updatePermissionAPI,
    getPermissionsAPI,
    permissions: config.permissions,
    loading: config.loading,
    updateLimit,
    configPermissions,
  };
};
