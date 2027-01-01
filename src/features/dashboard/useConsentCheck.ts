import {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {
  LOGIN_STATUS,
  setIsPrivacyConsent,
  SetToast,
} from 'urpay/redux/redux.actions';
import {
  getIsKid,
  getLoginStatus,
  getPoiNumber,
  getUserTierDetails,
} from 'urpay/redux/redux.selectors';
import {isConsentFeatureEnabled} from 'urpay/utils/FUNC/consentUtils';
import {PrivateRoutes} from 'src/routes/RoutesList';

const useConsentCheck = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  // Select values from Redux
  const tierDetails = useSelector(getUserTierDetails);
  const loginStatus = useSelector(getLoginStatus);
  const poiNumber = useSelector(getPoiNumber);
  const poiType = Util.Functions.getPoiType(poiNumber); // derive POI type
  const isKid = useSelector(getIsKid);

  useEffect(() => {
    const runConsentCheck = async () => {
      // Skip consent check if feature is disabled globally (via remote config or similar)
      if (!isConsentFeatureEnabled()) {
        return;
      }

      // Skip if user is in DEFAULT tier (consent not required)
      if (Util.Constants.TIER_CODES.DEFAULT === tierDetails.code) {
        dispatch(setIsPrivacyConsent(true));
        return;
      }

      // Only proceed if user is logged in
      if (loginStatus !== LOGIN_STATUS.USER_LOGGED_IN) return;

      try {
        // API call to get all user consents
        const consentResponse =
          await API.API_Calls.ConsentManagement.inquireConsents();

        // Handle API error
        if (
          consentResponse.withError ||
          !Array.isArray(consentResponse?.body?.consents)
        ) {
          dispatch(
            SetToast(API.getErrorMessage(consentResponse.errorCode), 'danger')
          );
          return;
        }

        const allConsents = consentResponse?.body?.consents;

        // Find specific consents
        const pvConsent = allConsents.find(
          (item) =>
            item.policyId === Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY
        );
        const tncConsent = allConsents.find(
          (item) =>
            item.policyId ===
            Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS
        );

        // If any consent is missing or not accepted, redirect user to update
        if (
          !pvConsent ||
          !tncConsent ||
          [pvConsent, tncConsent].some((item) => item.consentStatus === false)
        ) {
          dispatch(setIsPrivacyConsent(false));
          navigation.navigate(PrivateRoutes.MAIN_TABS.MORENAV, {
            screen: PrivateRoutes.DASHBOARD.CONSENTS,
            params: {screen: PrivateRoutes.DASHBOARD.CONSENT_POLICY_UPDATE},
          });
          return;
        }

        // All consents are accepted
        dispatch(setIsPrivacyConsent(true));
      } catch (error) {
        console.error('Consent check error:', error);
      }
    };

    if (isKid) {
      runConsentCheck();
    }
  }, [tierDetails, loginStatus, poiNumber]);
};

export default useConsentCheck;
