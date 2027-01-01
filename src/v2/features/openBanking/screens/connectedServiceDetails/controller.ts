import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/core';
import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';
import { useTheme } from 'src/Theme/useTheme';
import {
  OPEN_BANKING_DASHBOARD_STATUS,
  OPEN_BANKING_REVOKED_BY_LABEL,
} from '../../utils/constants';
import { getSharedTermsDetails } from '../../utils/helper';
import { OpenBankingRouteNames } from '../../routes/list';
import type { ConsentDetails } from '../../types';

type RouteParams = {
  consentId?: string;
  status?: string;
  readOnly?: boolean;
  ttpName?: string;
  lastUpdate?: string;
  statusUpdateDate?: string;
};

export const useController = () => {
  const { t } = useTranslation();
  const { AppStylesV2 } = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const routeParams = (route?.params ?? {}) as RouteParams;

  const consentId = routeParams.consentId;
  const statusFromParams = routeParams.status;
  const lastUpdateFromParams = routeParams.lastUpdate;
  const statusUpdateDateFromParams = routeParams.statusUpdateDate;
  const readOnly = routeParams.readOnly === true;

  const [data, setData] = useState<ConsentDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [revokeLoading, setRevokeLoading] = useState(false);
  const [showDisconnectConfirm, setShowDisconnectConfirm] = useState(false);

  const loadSharedTerms = useCallback(async () => {
    if (!consentId) {
      dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
      navigation.goBack();
      return;
    }

    try {
      setLoading(true);
      const response =
        await API.API_Calls.OpenBankingConsent.getSharedTermsData({
          consentId,
        });

      const details = response.withError
        ? null
        : getSharedTermsDetails(response.body);

      if (!details?.ttpName) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        navigation.goBack();
        return;
      }

      setData({
        ...details,
        status: statusFromParams || details.status,
        lastUpdate: lastUpdateFromParams,
        statusUpdateDate: statusUpdateDateFromParams,
      });
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  }, [
    consentId,
    statusFromParams,
    lastUpdateFromParams,
    statusUpdateDateFromParams,
    dispatch,
    navigation,
    t,
  ]);

  useEffect(() => {
    loadSharedTerms();
  }, [loadSharedTerms]);

  const connectionStatus = statusFromParams || data?.status;
  const providerName = data?.ttpName || routeParams.ttpName;
  const logoUrl = data?.logo;
  const isActiveStatus =
    connectionStatus === OPEN_BANKING_DASHBOARD_STATUS.AUTHORIZED ||
    connectionStatus === OPEN_BANKING_DASHBOARD_STATUS.ACTIVE;
  const statusColor = isActiveStatus
    ? AppStylesV2.content_positive
    : AppStylesV2.content_negative;
  const revokedByLabelKey = data?.revokedBy
    ? OPEN_BANKING_REVOKED_BY_LABEL[data.revokedBy]
    : undefined;

  const openDisconnectConfirm = useCallback(() => {
    setShowDisconnectConfirm(true);
  }, []);

  const closeDisconnectConfirm = useCallback(() => {
    setShowDisconnectConfirm(false);
  }, []);

  const onDisconnect = useCallback(async () => {
    if (!consentId) {
      dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
      return;
    }

    setRevokeLoading(true);
    try {
      const response = await API.API_Calls.OpenBankingConsent.revokeConsent({
        consentId,
        xConsentToken: data?.xConsentToken,
      });

      if (response?.withError) {
        // Clear the full-screen loader before toasting: it's a top-level
        // overlay (see screen/styles.ts loaderOverlay, zIndex 999999) that
        // paints above CustomToast, which is mounted as an earlier sibling
        // in App.tsx (Host -> SafeAreaProvider -> CustomToast -> routes) -
        // zIndex only orders siblings sharing a parent, so a toast fired
        // while this overlay is still up renders underneath it and is
        // invisible to the user.
        setRevokeLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      navigation.navigate(OpenBankingRouteNames.DISCONNECT_SUCCESS, {
        consentName: providerName,
      });
      // Deliberately leave revokeLoading set on success: navigation.navigate()
      // doesn't await the transition, so clearing it here would flash this
      // screen's details view for a frame before the push lands.
    } catch (e: any) {
      setRevokeLoading(false);
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      API.setHeaderData({ xConsentToken: undefined });
    }
  }, [consentId, data?.xConsentToken, dispatch, navigation, providerName, t]);

  return {
    loading,
    data,
    readOnly,
    providerName,
    logoUrl,
    connectionStatus,
    statusColor,
    revokedByLabelKey,
    revokeLoading,
    showDisconnectConfirm,
    openDisconnectConfirm,
    closeDisconnectConfirm,
    onDisconnect,
  };
};
