// @flow
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Avatar } from '../../Avatar';
import { useTranslation } from 'react-i18next';
import Text from '../../TextV2';
import Icon from '../../IconsV2';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { Util } from 'urpay/utils';
import { ModalRoutes } from '../../../routes/RoutesList';
import { SurveyTemplate } from '../../../api/survey.types';
import _ from 'lodash';
import { getUserConsumerId, getUserWallets } from 'urpay/redux/redux.selectors';
import getTestId from 'urpay/utils/getTestId';
import { isConsentFeatureEnabled } from 'urpay/utils/FUNC/consentUtils';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import HiveComponent from 'src/features/Hive/components/HiveComponent';
import {useChatUnreadCount} from 'src/features/urpayContactsChat/hooks/useChatUnreadCount';
import {URPAY_CONTACTS_CHAT_ROUTE} from 'src/features/urpayContactsChat/constants';

// IProps interface removed - using PropTypes or direct prop destructuring

const MoreOptionList = ({
  onTAndCPress,
  onSettings,
  onPrivacyPress,
  onOptionPress,
  isRateUsShowing,
}) => {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const { t, i18n } = useTranslation();
  const navigation = useNavigation();
  const userWallets = useSelector(getUserWallets);
  const [hiveTrigger, setHiveTrigger] = React.useState(false);
  const isHiveEnabled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.HIVE_SURVEY
  ).entitled;
  const chatUnreadCount = useChatUnreadCount();

  const onRatePress = () => {
    if (isHiveEnabled) {
      setHiveTrigger(true);
      return;
    }
    navigation.navigate(ModalRoutes.SURVEYS.SURVEY, {
      templateId: SurveyTemplate.NPS_MONTHLY,
    });
  };

  const onItemPress = (item) => {
    const { name, label } = item;
    switch (name) {
      case 'UrpayContactsChat':
        navigation.navigate(URPAY_CONTACTS_CHAT_ROUTE);
        break;
      case 'Help':
        onOptionPress(undefined, name);
        break;
      case 'termsAndConditions':
        onTAndCPress(true);
        break;
      case 'settings':
        onSettings();
        break;
      case 'privacy':
        onPrivacyPress(true);
        break;
      case 'rate':
        onRatePress();
        break;
      default:
        break;
    }
  };

  const menuOptions = [
    {
      label: 'UrpayChat.IconicButton',
      name: 'UrpayContactsChat',
      icon: 'UrpayContactsChat',
      bgColor: AppStylesV2.new_color_15,
    },
    // {
    //   label: 'HelpCenter.IconicButton',
    //   name: 'Help',
    //   icon: 'HelpCenter',
    //   bgColor: AppStylesV2.content_paragraph,
    // },
    {
      label: 'RateUrpay.IconicButton',
      name: 'rate',
      icon: 'RateUs',
      bgColor: AppStylesV2.new_color_11,
    },
    {
      label: 'Settings.Header',
      name: 'settings',
      icon: 'Setting1',
      bgColor: AppStylesV2.new_color_19,
    },
  ];

  // no consent section will show the p and tc
  const noConsentSection = [
    {
      label: 'Privacy.IconicButton',
      name: 'privacy',
      icon: 'Secure',
      bgColor: AppStylesV2.new_color_20,
    },
    {
      label: 'TNC.IconicButton',
      name: 'termsAndConditions',
      icon: 'TCDoc',
      bgColor: AppStylesV2.new_color_15,
    },
  ];

  // Check for consent feature flag
  const isConsentEnabled = isConsentFeatureEnabled();

  const MoreOptions = isConsentEnabled
    ? menuOptions
    : [...menuOptions, ...noConsentSection];

  const visitorOption = _.filter(MoreOptions, (item) => {
    return (
      item.label !== t('general.requestList') &&
      item.name !== 'inviteFriend' &&
      item.name !== 'rate'
    );
  });
  const Page =
    userWallets[0].tier === Util.Constants.TIERS_LIST.VISITOR
      ? visitorOption
      : MoreOptions;
  const newPages = [...Page];

  return (
    <View style={styles.container}>
      {newPages.map((item, index) => {
        if (
          (item.name === 'rate' && !isRateUsShowing) ||
          (item.name === 'UrpayContactsChat' &&
            Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.CHAT)
              .entitled === false)
        ) {
          return null;
        }
        return (
          <View key={item.label}>
            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.c8f0f901-187b-468a-a39d-20e8cb925edc.' + index
              )}
              onPress={() => {
                onItemPress(item);
              }}
              style={styles.rowContainer}
            >
              <Avatar
                type={'icon'}
                name={item.icon}
                onPress={() => {
                  onItemPress(item);
                }}
                size={42}
                color="transparent"
                bgColor={item.bgColor}
              />
              <View style={styles.labelContainer}>
                <Text size="14" style={styles.label}>
                  {t(item.label)}
                </Text>
              </View>
              {item.name === 'UrpayContactsChat' && chatUnreadCount > 0 ? (
                <View style={styles.unreadBadge}></View>
              ) : null}
              <Icon
                name="RightArrow"
                width={20}
                height={20}
                fill={AppStylesV2.content_paragraph}
              />
            </TouchableOpacity>
            {index != 4 ? <View style={styles.borderBottom} /> : null}
          </View>
        );
      })}
      <HiveComponent
        hiveTrigger={hiveTrigger}
        setHiveTrigger={setHiveTrigger}
        dispositionCodes={[
          Util.Constants.HIVE_SURVEY_CODES.HIVE_NPS_SURVEY_MANUAL,
        ]}
        text={{
          title: 'SurvayPop.Shared.Title',
          description: 'SurvayPop.Shared.Description',
        }}
      />
    </View>
  );
};

export default MoreOptionList;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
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
      borderBottomWidth: 1,
      borderBottomColor: AppStylesV2.border_default,
      flex: 1,
      alignItems: 'center',
      flexDirection: 'row',
      marginStart: 66,
      marginEnd: 16,
    },
    // Mirrors the unread bubble on the chat list rows so the same count reads
    // identically in both places.
    unreadBadge: {
      minWidth: 12,
      height: 12,
      paddingHorizontal: 6,
      borderRadius: 10,
      marginEnd: 8,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.secondary_yellow,
    },
    unreadBadgeText: {
      fontSize: 11,
      lineHeight: 14,
      color: AppStylesV2.content_inverted,
    },
    footerContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 25,
    },
    logoutButton: {
      flexDirection: 'row',
    },
  });
