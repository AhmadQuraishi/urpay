import { useCallback, useMemo, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { useTheme } from 'src/Theme/useTheme';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { Util } from 'urpay/utils/index';
import { TermsAndConditions } from 'src/v2/constants/termsAndConditions';
import API from 'urpay/api';
import { SetToast, setIsPrivacyConsent } from 'urpay/redux/redux.actions';
import { getFormatedTimeStamp } from 'urpay/utils/FUNC/consentUtils';
import { HELP_CENTER_ROUTES } from 'src/v2/features/helpCenter/routes/constants';
import { CONSENT_LABELS } from 'src/v2/features/profile/utils/constants.ts';

// Sort consents in the desired order: T&C, PP, SMS, PN
const sortConsentsByOrder = (consents: any[]) => {
  const order = [
    Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS,
    Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY,
    Util.Constants.CONSENTS.POLICY.SMS_NOTIFICATIONS,
    Util.Constants.CONSENTS.POLICY.PUSH_NOTIFICATIONS,
  ];

  return consents.sort((a, b) => {
    const indexA = order.indexOf(a.policyId);
    const indexB = order.indexOf(b.policyId);

    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB;
    }
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return 0;
  });
};

const getPolicyURL = (policyId: string, policyURL?: string) => {
  if (policyURL) {
    return policyURL;
  }
  switch (policyId) {
    case Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS:
      return TermsAndConditions.ConsentsTermsUrl;
    case Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY:
      return TermsAndConditions.ConsentsPrivacyUrl;
    case Util.Constants.CONSENTS.POLICY.SMS_NOTIFICATIONS:
      return Util.Constants.SMS_NOTIFICATIONS_URL;
    case Util.Constants.CONSENTS.POLICY.PUSH_NOTIFICATIONS:
      return Util.Constants.PUSH_NOTIFICATIONS_URL;
    default:
      return undefined;
  }
};

const useController = () => {
  const { AppStylesV2 } = useTheme();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [loading, setLoading] = useState(false);
  const [consentData, setConsentData] = useState<any[]>([]);

  // Fetch consents from API
  const fetchConsents = useCallback(async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.ConsentManagement.inquireConsents();

      if (
        response.withError === true ||
        !Array.isArray(response?.body?.consents)
      ) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        const consents = response?.body?.consents;
        const sortedConsents = sortConsentsByOrder(consents);
        setConsentData(sortedConsents);
        setLoading(false);
      }
    } catch (error: any) {
      console.error('Consents error:', error);
      setLoading(false);
      dispatch(
        SetToast(API.getErrorMessage(error.errorCode, error), 'warning')
      );
    }
  }, [dispatch]);

  useEffect(() => {
    fetchConsents();
  }, [fetchConsents]);

  // Accept consent - called from ConsentPolicyView
  const onAccept = useCallback(
    async (item: any) => {
      setLoading(true);
      try {
        const response =
          await API.API_Calls.ConsentManagement.updateConsumerConsent({
            consents: [
              {
                channelType: item.channelType,
                entityId: item.entityId,
                entityIdType: item.entityIdType,
                policyId: item.policyId,
                policyVersion: item.policyVersion,
                isConsentGranted: true,
                consentDate: getFormatedTimeStamp('YYYY-MM-DDTHH:mm:ss'),
              },
            ],
          });

        if (response.withError === true) {
          setLoading(false);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          fetchConsents();
          setLoading(false);
        }
      } catch (error: any) {
        console.error('Consents error:', error);
        setLoading(false);
        dispatch(
          SetToast(API.getErrorMessage(error.errorCode, error), 'warning')
        );
      }
    },
    [dispatch, fetchConsents]
  );

  // Decline consent - called from ConsentPolicyView
  const onDecline = useCallback(
    async (item: any) => {
      setLoading(true);
      try {
        const response =
          await API.API_Calls.ConsentManagement.updateConsumerConsent({
            consents: [
              {
                channelType: item.channelType,
                entityId: item.entityId,
                entityIdType: item.entityIdType,
                policyId: item.policyId,
                policyVersion: item.policyVersion,
                isConsentGranted: false,
                deconsentDate: getFormatedTimeStamp('YYYY-MM-DDTHH:mm:ss'),
              },
            ],
          });

        if (response.withError === true) {
          setLoading(false);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          fetchConsents();
          setLoading(false);
          // Only update setIsPrivacyConsent for mandatory consents
          const isMandatoryConsent =
            item.policyId === Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY ||
            item.policyId ===
              Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS;
          if (isMandatoryConsent) {
            dispatch(setIsPrivacyConsent(false));
          }
        }
      } catch (error: any) {
        console.error('Consents error:', error);
        setLoading(false);
        dispatch(
          SetToast(API.getErrorMessage(error.errorCode, error), 'warning')
        );
      }
    },
    [dispatch, fetchConsents]
  );

  // Handle consent item press - navigate to ConsentPolicyView
  const handleConsentPress = useCallback(
    (item: any) => {
      const policyURL = getPolicyURL(item?.policyId, item?.policyURL);
      navigation.navigate(PrivateRoutes.DASHBOARD.CONSENT_POLICY_VIEW, {
        source: policyURL,
        showAcceptButton: false,
        showDeclineButton: false,
        onAccept: () => onAccept(item),
        onDecline: () => onDecline(item),
        policyId: item?.policyId,
        currentConsentStatus: item?.consentStatus,
      });
    },
    [navigation, t, onAccept, onDecline]
  );

  // Generate consent card data
  const consentCardData: ICellViewProps[] = useMemo(() => {
    return consentData.map((consent) => {
      const labelConfig = CONSENT_LABELS[consent.policyId] || {
        title: consent.policyTitle,
        index: 99,
      };
      return {
        id: consent.policyId,
        title: labelConfig.title,

        item: consent,
        onPress: (id: string, item: any) => {
          handleConsentPress(item);
        },
        withArrow: true,
      };
    });
  }, [consentData, AppStylesV2, handleConsentPress]);

  return {
    loading,
    consentCardData,
  };
};

export default useController;
