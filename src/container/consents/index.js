import React, {useEffect, useState} from 'react';
import getTestId from 'urpay/utils/getTestId';
import {StyleSheet, View} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {AppHeader} from '../../components/AppHeaderV2';
import {setIsPrivacyConsent, SetIsTabsShowing} from 'urpay/redux/redux.actions';
import ConsentList from './components/ConsentList';
import {useFocusEffect} from '@react-navigation/native';
import {PrivateRoutes} from 'src/routes/RoutesList';
import API from 'urpay/api';
import {useSelector} from 'react-redux';
import {getUserDetails} from 'urpay/redux/redux.selectors';
import {Loader} from 'src/components/Loader';
import {getUserConsents} from 'urpay/redux/redux.selectors';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils/index';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Button from 'src/components/ButtonV2';
import {HELP_CENTER_ROUTES} from 'src/features/helpCenter&Support/constants';
import {getFormatedTimeStamp} from 'urpay/utils/FUNC/consentUtils';

// Function to sort consents in the desired order: T&C, PP, SMS, PN
const sortConsentsByOrder = (consents) => {
  const order = [
    Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS, // tnc_UrPay
    Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY, // pv_UrPay
    Util.Constants.CONSENTS.POLICY.SMS_NOTIFICATIONS, // UrPayMCSMS
    Util.Constants.CONSENTS.POLICY.PUSH_NOTIFICATIONS, // UrPayMCPN
  ];

  return consents.sort((a, b) => {
    const indexA = order.indexOf(a.policyId);
    const indexB = order.indexOf(b.policyId);

    // If both items are in the order array, sort by their position
    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB;
    }

    // If only one item is in the order array, prioritize it
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;

    // If neither item is in the order array, maintain original order
    return 0;
  });
};

export default function Consents(props) {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const route = useRoute();
  const {headerTitle = 'Consents'} = route.params ?? {};

  const dispatch = useDispatch();
  const {t} = useTranslation();

  const userConsents = useSelector(getUserConsents);
  const userDetails = useSelector(getUserDetails);

  const [isLoading, setLoading] = useState(false);
  const [consentData, setConsentData] = useState([]);

  const {poiNumber} = userDetails;
  let poiType = Util.Functions.getPoiType(poiNumber);

  useFocusEffect(
    React.useCallback(() => {
      dispatch(SetIsTabsShowing(false));
    }, [])
  );

  useEffect(() => {
    callAPI();
  }, []);

  const callAPI = async () => {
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
        // Sort consents in the desired order: T&C, PP, SMS, PN
        const sortedConsents = sortConsentsByOrder(consents);
        setConsentData(sortedConsents);
        setLoading(false);
      }
    } catch (error) {
      console.error('Consnets error:-------> ', error);
      setLoading(false);
      dispatch(
        SetToast(API.getErrorMessage(error.errorCode, error), 'warning')
      );
    }
  };

  const goBack = () => {
    navigation.goBack();
  };

  const getPolicyURL = (policyId, policyURL) => {
    if (policyURL) {
      return policyURL;
    }
    switch (policyId) {
      case Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS:
        return Util.Constants.TERMS_URL;
      case Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY:
        return Util.Constants.PRIVACY;
      case Util.Constants.CONSENTS.POLICY.SMS_NOTIFICATIONS:
        return Util.Constants.SMS_NOTIFICATIONS_URL;
      case Util.Constants.CONSENTS.POLICY.PUSH_NOTIFICATIONS:
        return Util.Constants.PUSH_NOTIFICATIONS_URL;
      default:
        return undefined;
    }
  };

  const onAccept = async (item) => {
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

      console.error('Consnets error:-------> ', {
        channelType: item.channelType,
        entityId: item.entityId,
        entityIdType: item.entityIdType,
        policyId: item.policyId,
        policyVersion: item.policyVersion,
        isConsentGranted: true,
        consentDate: getFormatedTimeStamp('YYYY-MM-DDTHH:mm:ss'),
      });

      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        callAPI();
        setLoading(false);
        goBack();
      }
    } catch (error) {
      console.error('Consnets error:-------> ', error);
      setLoading(false);
      dispatch(
        SetToast(API.getErrorMessage(error.errorCode, error), 'warning')
      );
    }
  };

  const onDecline = async (item) => {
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
        callAPI();
        setLoading(false);
        // Only update setIsPrivacyConsent for mandatory consents
        // UrPayMCPN and UrPayMCSMS are non-mandatory, so don't update setIsPrivacyConsent
        const isMandatoryConsent =
          item.policyId === Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY ||
          item.policyId === Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS;
        if (isMandatoryConsent) {
          dispatch(setIsPrivacyConsent(false));
        }
        goBack();
      }
    } catch (error) {
      console.error('Consnets error:-------> ', error);
      setLoading(false);
      dispatch(
        SetToast(API.getErrorMessage(error.errorCode, error), 'warning')
      );
    }
  };

  const handleConsentSelect = (item) => {
    const policyURL = getPolicyURL(item?.policyId, item?.policyURL);
    navigation.navigate(PrivateRoutes.DASHBOARD.CONSENT_POLICY_VIEW, {
      source: policyURL,
      headerTitle: t(item?.policyTitle),
      showAcceptButton: false, // item?.consentStatus === false,
      showDeclineButton: false, //item?.consentStatus === true,
      onAccept: () => onAccept(item),
      onDecline: () => onDecline(item),
      policyId: item?.policyId,
      currentConsentStatus: item?.consentStatus, // Pass the current consent status
    });
  };

  const gotoCreateTicket = () => {
    navigation.navigate(PrivateRoutes.HELP_CENTER, {
      screen: HELP_CENTER_ROUTES.dataManagementTicket,
    });
  };

  return (
    <View
      {...getTestId('View.56a410b2-f033-8dca-af0d-fbf936aa4650')}
      style={styles.container}>
      <Loader visible={isLoading} />
      <AppHeader
        bgColor={AppStylesV2.background_light}
        statusBarStyle={'dark-content'}
        headerText={headerTitle}
        headerColor={AppStylesV2.solid_black}
        leftIcon={{
          icon: 'ArrowLeft',
          fill: AppStylesV2.solid_color_1,
          action: goBack,
        }}
      />
      <View
        {...getTestId('View.10062544-a77e-9ad5-a496-bac5e3d64ac5')}
        style={styles.list}>
        <ConsentList data={consentData} onItemPress={handleConsentSelect} />
      </View>
      <View style={styles.bottomButtonContainer}>
        <Button label={t('ManageYourData.Button')} action={gotoCreateTicket} />
      </View>
    </View>
  );
}

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_light,
    },
    list: {
      marginTop: 8,
      flex: 1,
    },
    rowContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      margin: 16,
    },
    label: {
      marginStart: 8,
    },
    labelContainer: {
      flex: 1,
      justifyContent: 'center',
    },
    bottomButtonContainer: {
      padding: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
      marginBottom: AppStylesV2.page_padding * 2,
    },
  });
