import React, { useCallback, useState, useEffect, useMemo } from 'react';
import getTestId from 'urpay/utils/getTestId';
import {
  StyleSheet,
  View,
  Image,
  Dimensions,
  BackHandler,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/core';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { AppHeader } from '../../components/AppHeaderV2';
import { AppStylesV2 } from '../../AppV2.style';
import { SetIsTabsShowing } from 'urpay/redux/redux.actions';
import { useFocusEffect, CommonActions } from '@react-navigation/native';
import Text from 'src/components/TextV2/TextV2';
import { CheckBoxV2 } from 'src/components/CheckboxV2';
import Button from 'src/components/ButtonV2';
import { PageSpace } from 'urpay/components';
import { PrivateRoutes, PublicRoutes } from 'src/routes/RoutesList';
import { getPoiNumber } from 'urpay/redux/redux.selectors';
import { useSelector } from 'react-redux';
import API from 'urpay/api';
import { SetToast, setIsPrivacyConsent } from 'urpay/redux/redux.actions';
import { getFormatedTimeStamp } from 'urpay/utils/FUNC/consentUtils';
import { Util } from 'urpay/utils/index';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import { getUserDetails } from 'urpay/redux/redux.selectors';
import moment from 'moment';
import { getUserConsents } from 'urpay/redux/redux.selectors';
import IconsV2 from 'src/components/IconsV2';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuthController } from 'src/v2/hooks/useAuthController';

const { width, height } = Dimensions.get('window');

export default function ConsentPolicyUpdate() {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const poiNumber = useSelector(getPoiNumber);
  const poiType = Util.Functions.getPoiType(poiNumber);
  const userConsents = useSelector(getUserConsents);

  const [isLoading, setLoading] = useState(false);
  const [hasTermsAndConditions, setHasTermsAndConditions] = useState(false);
  const [hasPrivacyPolicy, setHasPrivacyPolicy] = useState(false);
  const [isFastonboardingUser, setIsFastonboardingUser] = useState(false);

  const route = useRoute();
  const userDetails = useSelector(getUserDetails);
  const isBulkUser = useMemo(() => Util.Functions.isBulkUser(), []);

  const { navigationAction } = useAuthController();

  useFocusEffect(
    useCallback(() => {
      dispatch(SetIsTabsShowing(false));
    }, [])
  );
  const [consentsData, setConsentsData] = useState([]);

  useEffect(() => {
    const backAction = () => {
      // Always return true to block the back button action
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );
    // Clean up the event listener when leaving the screen
    return () => backHandler.remove();
  }, []);

  const inquireAllConsents = async () => {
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
        setConsentsData(response?.body?.consents);
        setLoading(false);
      }
    } catch (error) {
      console.error('Consnets error: ', error);
      setLoading(false);
      dispatch(
        SetToast(API.getErrorMessage(error.errorCode, error), 'warning')
      );
    }
  };

  useEffect(() => {
    inquireAllConsents();
  }, []);

  const handleAccept = async () => {
    setLoading(true);

    const concentsNeedAccept = [];
    const concentsNeedCreate = [];

    const policiesToCheck = [
      Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS,
      Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY,
      Util.Constants.CONSENTS.POLICY.SMS_NOTIFICATIONS,
      Util.Constants.CONSENTS.POLICY.PUSH_NOTIFICATIONS,
    ];

    policiesToCheck.forEach((policyId) => {
      const existingConsent = consentsData.find(
        (item) => item.policyId === policyId
      );

      if (!existingConsent) {
        concentsNeedCreate.push({
          entityId: poiNumber,
          entityIdType: poiType,
          policyId,
          policyVersion: Util.Constants.CONSENTS.POLICY_VERSION, //TODO:this should be dynamic / but was approved buy Bassam Kalaf to use it as hard coded for phase 1
          channelType: Util.Constants.CONSENTS.CHANNEL_TYPE,
        });
      } else if (!existingConsent.consentStatus) {
        concentsNeedAccept.push({
          channelType: existingConsent.channelType,
          entityId: existingConsent.entityId,
          entityIdType: existingConsent.entityIdType,
          policyId: existingConsent.policyId,
          policyVersion: existingConsent.policyVersion,
          isConsentGranted: true,
          consentDate: getFormatedTimeStamp('YYYY-MM-DDTHH:mm:ss'),
        });
      }
    });

    console.log('To Create:', concentsNeedCreate);
    console.log('To Accept:', concentsNeedAccept);

    try {
      if (concentsNeedCreate.length) {
        const createRes =
          await API.API_Calls.ConsentManagement.createConsumerConsent({
            consents: concentsNeedCreate,
          });

        if (createRes.withError) {
          dispatch(
            SetToast(API.getErrorMessage(createRes.errorCode), 'danger')
          );
          setLoading(false);
          return;
        }
      }

      if (concentsNeedAccept.length) {
        const acceptRes =
          await API.API_Calls.ConsentManagement.updateConsumerConsent({
            consents: concentsNeedAccept,
          });

        if (acceptRes.withError) {
          dispatch(
            SetToast(API.getErrorMessage(acceptRes.errorCode), 'danger')
          );
          setLoading(false);
          return;
        }
      }
      dispatch(setIsPrivacyConsent(true));

      if (isBulkUser) {
        navigation.navigate(PublicRoutes.AUTHENTICATION.REGISTRATION_SUCCESS);
      } else {
        //All succeeded
        goToDashboard();
      }
    } catch (error) {
      console.error('handleAccept error:', error);
      dispatch(
        SetToast(API.getErrorMessage(error?.errorCode, error), 'warning')
      );
    } finally {
      setLoading(false);
    }
  };

  const goToDashboard = async () => {
    if (navigation.getParent() == null) {
      await navigationAction();
    } else {
      Util.Functions.navigation.reset({
        index: 0,
        routes: [
          {
            name: PrivateRoutes.DASHBOARD.DASHBOARD,
            params: {
              screen: PrivateRoutes.MAIN_TABS.DASHBOARD_HOME,
              params: {},
            },
          },
        ],
      });
    }
  };

  const goToViewPolicy = (policyId) => {
    switch (policyId) {
      case Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS:
        navigation.navigate(PrivateRoutes.DASHBOARD.CONSENT_POLICY_VIEW, {
          source: Util.Constants.TERMS_URL,
          headerTitle: t('Terms&Condation.Header'),
          policyId: Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS,
        });
        break;
      case Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY:
        navigation.navigate(PrivateRoutes.DASHBOARD.CONSENT_POLICY_VIEW, {
          source: Util.Constants.PRIVACY,
          headerTitle: t('Privacy.Header'),
          policyId: Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY,
        });
        break;
    }
  };

  const toggleTermsAndConditions = () => {
    setHasTermsAndConditions(!hasTermsAndConditions);
  };

  const togglePrivacyPolicy = () => {
    setHasPrivacyPolicy(!hasPrivacyPolicy);
  };

  return (
    <View
      {...getTestId('View.56a410b2-f033-8dca-af0d-fbf936aa4650')}
      style={[
        styles.container,
        {
          backgroundColor: isBulkUser
            ? AppStylesV2.background_default
            : AppStylesV2.background_light,
        },
      ]}
    >
      <AppHeader
        bgColor={AppStylesV2.solid_color_6}
        statusBarStyle={'dark-content'}
        headerText={t(
          isBulkUser ? 'Payrolls.Heads.Header' : 'PriCon.Update.Header'
        )}
        headerColor={AppStylesV2.solid_black}
      />

      <View style={styles.imageContainer}>
        <IconsV2
          name="Authentication"
          width={width * 0.5}
          height={height * 0.3}
          style={styles.image}
        />
      </View>
      <View style={styles.infoContainer}>
        <Text size="24">
          {t(isBulkUser ? 'Payrolls.Heads.Title' : 'PriCon.Update.Title')}
        </Text>
        <PageSpace
          {...getTestId('PageSpace.4a0560b7-2f40-4720-966a-a293f302d966')}
          size={10}
          isHorizontal={false}
        />
        <Text size="16" style={styles.infoDescription}>
          {t(
            isBulkUser
              ? 'Payrolls.Heads.Description'
              : 'PriCon.Update.Description'
          )}
        </Text>
      </View>
      <View style={styles.checkBoxContainer}>
        <View style={styles.checkBoxInnerContainer}>
          <CheckBoxV2
            onClick={toggleTermsAndConditions}
            id={'termsAndConditions'}
            isActive={hasTermsAndConditions}
          />
          <Text
            size={14}
            color={AppStylesV2.solid_color_9}
            style={styles.checkBoxStaticText}
          >
            {`${t(
              isBulkUser
                ? 'Payrolls.Heads.Checkbox1'
                : 'PriCon.Update.Checkbox1'
            )} `}
          </Text>
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.c9c30ece-3bf9-4252-9248-95dc7717c909'
            )}
            onPress={() =>
              goToViewPolicy(
                Util.Constants.CONSENTS.POLICY.TERMS_AND_CONDITIONS
              )
            }
            style={styles.checkBoxLink}
          >
            <Text
              size={14}
              color={AppStylesV2.content_action_light}
              style={styles.checkBoxLinkText}
            >
              {t('TermsConditions.Button')}
            </Text>
          </TouchableOpacity>
        </View>
        <PageSpace
          {...getTestId('PageSpace.4a0560b7-2f40-4720-966a-a293f302d966')}
          size={24}
          isHorizontal={false}
        />
        <View style={styles.checkBoxInnerContainer}>
          <CheckBoxV2
            onClick={togglePrivacyPolicy}
            id={'privacyPolicy'}
            isActive={hasPrivacyPolicy}
          />
          <Text
            size={14}
            color={AppStylesV2.solid_color_9}
            style={styles.checkBoxStaticText}
          >
            {`${t(
              isBulkUser
                ? 'Payrolls.Heads.Checkbox2'
                : 'PriCon.Update.Checkbox2'
            )} `}
          </Text>
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.c9c30ece-8ce9-4252-9248-95dc7717c2f3'
            )}
            onPress={() =>
              goToViewPolicy(Util.Constants.CONSENTS.POLICY.PRIVACY_POLICY)
            }
            style={styles.checkBoxLink}
          >
            <Text
              size={14}
              color={AppStylesV2.content_action_light}
              style={styles.checkBoxLinkText}
            >
              {t('PrivacyPolicy.Button')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.buttonsContainer}>
        <Button
          type="primary"
          {...getTestId('Button.56dab251-2b70-4fd3-af92-98cdaa7f48e1')}
          label={t('Continue.Button')}
          loading={isLoading}
          action={handleAccept}
          disabled={!hasTermsAndConditions || !hasPrivacyPolicy}
        />
      </View>
    </View>
  );
}

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_light,
      padding: AppStylesV2.page_padding,
      paddingBottom: 29,
    },
    list: {
      marginTop: 8,
    },
    imageContainer: {
      flex: 5,
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 50,
      paddingBottom: 20,
    },
    image: {
      resizeMode: 'contain',
    },
    infoContainer: {
      flex: 2,
      paddingHorizontal: 30,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkBoxContainer: {
      flex: 3,
      alignItems: 'flex-start',
      justifyContent: 'center',
    },
    checkBoxInnerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    checkBoxStaticText: {
      alignItems: 'center',
      alignContent: 'center',
      marginLeft: 10,
      fontSize: 14,
      fontWeight: 500,
    },
    checkBoxLink: {
      alignItems: 'center',
      alignContent: 'center',
    },
    checkBoxLinkText: {
      alignItems: 'center',
      alignContent: 'center',
      fontSize: 14,
      fontWeight: 500,
    },
    infoDescription: {
      opacity: 0.6,
      textAlign: 'center',
    },
    buttonsContainer: {},
  });
