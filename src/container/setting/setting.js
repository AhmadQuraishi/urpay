// @flow
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';

import { AppHeader } from '../../components/AppHeaderV2';
import Text from '../../components/TextV2';
import Icon from '../../components/IconsV2';
import { SetIsTabsShowing } from 'urpay/redux/redux.actions';
import { Avatar } from '../../components/Avatar';
import ButtonV2 from '../../components/ButtonV2';
import { useFocusEffect } from '@react-navigation/native';

import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {PrivateRoutes} from '../../routes/RoutesList';
import {isConsentFeatureEnabled} from '../../util/FUNC/consentUtils';

const Settings = (props) => {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [isLoading, setLoading] = React.useState(false);

  // Check if consent feature is enabled
  const isConsentEnabled = isConsentFeatureEnabled();
  const Options = getSettingsOptions(isConsentEnabled, AppStylesV2);

  useFocusEffect(
    React.useCallback(() => {
      dispatch(SetIsTabsShowing(false));
    }, [dispatch])
  );

  const onItemPress = async (routeName) => {
    if (routeName === PrivateRoutes.DASHBOARD.CONSENTS) {
      navigation.navigate(PrivateRoutes.DASHBOARD.CONSENTS, {
        screen: PrivateRoutes.DASHBOARD.CONSENTS_LIST,
        params: { headerTitle: t('Prof&Setting.Main.Label') },
      });
    } else {
      navigation.navigate(routeName);
    }
  };

  const go = () => {
    props.navigation.goBack();
  };

  const logOut = () => {
    setLoading(true);
    Util.Functions.Alert(
      `${t('general.logout')}`,
      `${t('general.messages.5')}`,
      'aa',
      `${t('profile.yes')}`,
      `${t('profile.cancel')}`,
      async (id, isSuccess) => {
        if (isSuccess) {
          // the screen unmounts once the login status flips, so no state reset here
          await Util.SharedProcess.SessionLogout();
          return;
        }
        setLoading(false);
      }
    );
  };

  return (
    <View
      {...getTestId('View.56a410b2-f033-4ae3-af0d-fbf936aa4650')}
      style={styles.container}
    >
      <AppHeader
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('Settings.Header')}
        headercolor={AppStylesV2.content_heading}
        leftIcon={{
          icon: 'ArrowLeft',
          fill: AppStylesV2.primary,
          action: go,
        }}
      />
      <View
        {...getTestId('View.10062544-a77e-457e-a496-bac5e3d64ac5')}
        style={styles.list}
      >
        {Options.map((item, index) => {
          return (
            <View
              {...getTestId('View.421d3ea0-f56b-4011-b64d-417dfa3f8151')}
              key={`${item.label}-${index}`}
            >
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.57c34429-0f55-429b-a34f-abce709d70fb.' +
                    index
                )}
                onPress={() => {
                  onItemPress(item.name);
                }}
                style={styles.rowContainer}
              >
                <Avatar
                  type={'icon'}
                  name={item.icon}
                  // onPress={() => {
                  //   onItemPress(item.name);
                  // }}
                  size={42}
                  //color={item.bgColor}
                  bgColor={item.bgColor}
                />
                <View
                  {...getTestId(
                    'View.9921875a-0fe8-4399-a7e7-a7c3c8c8a515.' + index
                  )}
                  style={styles.labelContainer}
                >
                  <Text
                    {...getTestId(
                      'Text.390fe1ce-cf3f-4333-b7c8-f6fbac527adf.' + index
                    )}
                    size="14"
                    style={styles.label}
                  >
                    {t(item.label)}
                  </Text>
                </View>
                <Icon
                  {...getTestId(
                    'Icon.8b79c398-7e73-4334-8ac3-7af777e507b9.' + index
                  )}
                  name="RightArrow"
                  width={20}
                  height={20}
                  fill={AppStylesV2.content_paragraph}
                />
              </TouchableOpacity>
              {/* {index != 1 ? <View
{...getTestId('View.8b210d59-a724-4a42-b97f-2d8acc03e01b')}
 style={styles.borderBottom} /> : null} */}
            </View>
          );
        })}
      </View>

      <View
        {...getTestId('View.f067e4ad-aef2-4bda-8a11-caaa5e0596d1')}
        style={styles.bottom}
      >
        <ButtonV2
          {...getTestId('ButtonV2.f2b05586-aa92-4c72-91e5-f9a61ed4fc8f')}
          label={t('Logout.Button')}
          type={'secondary'}
          size={'medium'}
          containerStyle={styles.butttonStyle}
          loading={isLoading}
          action={logOut}
        />
      </View>
    </View>
  );
};
const getSettingsOptions = (isConsentEnabled, AppStylesV2) => {
  const baseOptions = [
    {
      label: 'Theme.Setting.Label1',
      name: PrivateRoutes.MORENAV.SETTINGS.CHANGE_PASS_CODE,
      icon: 'UnLock',
      bgColor: AppStylesV2.green,
    },
    {
      label: 'Theme.Setting.Label2',
      name: PrivateRoutes.MORENAV.SETTINGS.LANGUAGE,
      icon: 'World',
      bgColor: AppStylesV2.dodger_blue,
    },
    {
      label: 'Theme.Setting.Label3',
      name: PrivateRoutes.MORENAV.SETTINGS.APPEARANCE,
      icon: 'SettingsStar',
      bgColor: AppStylesV2.secondary_pink,
    },
  ];

  if (isConsentEnabled) {
    baseOptions.push({
      label: 'Prof&Setting.Main.Label',
      name: PrivateRoutes.DASHBOARD.CONSENTS,
      icon: 'TCDoc',
      bgColor: AppStylesV2.dodger_blue,
    });
  }

  return baseOptions;
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    list: {
      marginTop: 8,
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
    borderBottom: {
      opacity: 0.1,
      borderBottomWidth: 1,
      borderBottomColor: AppStylesV2.border_default,
      // paddingVertical: 8,
      flex: 1,
      alignItems: 'center',
      flexDirection: 'row',
      marginStart: 66,
      marginEnd: 16,
    },
    bottom: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    butttonStyle: {
      marginBottom: 30,
      margin: 16,
    },
  });

export default Settings;
