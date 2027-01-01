// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useEffect, useState} from 'react';
import {
  Animated,
  DeviceEventEmitter,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {getBuildNumber, getVersion} from 'react-native-device-info';
import {Util} from 'urpay/utils';
import styles from './_style';
import Text from '../Text';
import TermsAndConditions_MoreNav from './TermsAndConditions';
import i18n from '../../i18next/i18n';
import {useNavigation} from '@react-navigation/core';
import {
  ModalRoutes,
  PrivateRoutes,
  PrivateRoutes as PRV_Routes,
} from '../../routes/RoutesList';
import {SurveyTemplate} from '../../api/survey.types';
import _ from 'lodash';
import MoreHeader from './components/MoreHeader';
import MoreOptionList from './components/MoreOptionList';
import {Platform} from 'react-native/Libraries/ReactPrivate/ReactNativePrivateInterface';
import {getIsRateUsShowing, getUserWallets} from 'urpay/redux/redux.selectors';
import {useFocusEffect} from '@react-navigation/native';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {SummeryPageWrapper} from '../summaryWrapper';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

// Props interface removed - using PropTypes or direct prop destructuring
export const Navigation_MoreNav = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const pageStyles = useStyle(pageStyle);
  const userWallets = useSelector(getUserWallets);
  const IsRateUsShowing = useSelector(getIsRateUsShowing);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const navigation = useNavigation();
  const yAnimatedValue = React.useRef(new Animated.Value(0)).current;
  const langRef = React.useRef();

  useEffect(() => {
    checkRateUs().then();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      dispatch(SetIsTabsShowing(true));
    }, [])
  );

  const checkRateUs = async () => {
    const Page =
      userWallets[0].tier === Util.Constants.TIERS_LIST.VISITOR
        ? visitorOption
        : page;
    const newPages = [...Page];

    if (IsRateUsShowing) {
      newPages.splice(newPages.length - 1, 0, {
        name: 'rate',
        label: t('survey.rateUs'),
        action: () => {
          navigation.navigate(ModalRoutes.SURVEYS.SURVEY, {
            templateId: SurveyTemplate.NPS_MONTHLY,
          });
        },
        iconName: 'RateUs',
      });
    }
    setPages(newPages);
  };

  const onPress = (pageKey, name) => {
    const checkEnt = Util.Functions.IsItemEntitled(pageKey);
    if (checkEnt && checkEnt.entitled === false) {
      DeviceEventEmitter.emit(
        Util.Constants.EVENTS_LIST.NAV_BLOCKED_ALERT,
        checkEnt
      );
      return;
    }
    navigation.navigate(name);
    //close modal
  };

  const onSettings = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.SETTINGS);
  };

  // const toggleLanguageSelection = () => {
  //   langRef.current.open();
  // };

  // const changeLanguage = () => {
  //   languageUtil.ChangeLanguage();
  // };

  const page = [
    {
      iconName: 'RequestList',
      label: i18n.t('general.requestList'),
      // component: RequestsList,
      pages: [
        {
          label: t('general.moneyRequests'),
          action: onPress,
          name: 'mainRequestsList',
        },
        {
          label: t('general.walletLinkingRequests'),
          action: onPress,
          name: PrivateRoutes.FAMILY_REQUEST.FAMILY_LANDING,
        },
      ],
      // pageKey: Util.Constants.ITEM_ENTITLEMENTS.MORE_REQ_LIST,
    },
    // {
    //   iconName: 'ContactsWhite',
    //   label: i18n.t('expenses.groups'),
    //   // component: RequestsList,
    //   action: onPress,
    //   name: 'AllGroups',
    //   // pageKey: Util.Constants.ITEM_ENTITLEMENTS.MORE_REQ_LIST,
    // },
    // {
    //   iconName: 'PayBills_gradient',
    //   label: i18n.t('foodPickup.myOrders'),
    //   // component: RequestsList,
    //   action: onPress,
    //   name: PRV_Routes.NGO.PAST_ORDERS,
    //   pageKey: Util.Constants.ITEM_ENTITLEMENTS.SHOP_FOOD_PICKUP,
    // },

    // {
    //   name: 'SadadBills',
    //   label: t('sadad.bills'),
    //   label: t('topUp.sadad'),
    //   action: onPress,
    //   // component: SadadBillsRoutes,
    //   iconName: 'PayBills_gradient',
    //   pageKey: Util.Constants.ITEM_ENTITLEMENTS.PAY_SADAD,
    // },
    // {
    //   name: 'chat',
    //   label: t('general.chat'),
    //   action: onChatClicked.bind(this, 'chat'),
    //   iconName: 'Chats',
    // },
    // {
    //   iconName: 'Offers',
    //   label: t('offers.offers'),
    //   action: onPress,
    //   name: 'OFFERS',
    //   pageKey: Util.Constants.ITEM_ENTITLEMENTS.OFFERS,
    // },
    // {
    //   name: 'inviteFriend',
    //   label: t('general.inviteFriend'),
    //   action: onPress,
    //   iconName: 'InviteFriend',
    //   pageKey: Util.Constants.ITEM_ENTITLEMENTS.INVITE_FRIEND,
    // },
    {
      name: 'rewards',
      label: t('Rewards.IconicButton'),
      action: onPress,
      iconName: 'Rewards',
      // pageKey: Util.Constants.ITEM_ENTITLEMENTS.INVITE_FRIEND,
    },
    {
      name: PRV_Routes.REMITTANCE.BENEFICIARY_MANAGEMENT.DASHBOARD,
      label: 'Beneficiaries',
      action: onPress,
      iconName: 'User',
      // pageKey: Util.Constants.ITEM_ENTITLEMENTS.INVITE_FRIEND,
    },
    {
      iconName: 'Helpandsupport',
      label: i18n.t('general.help_support'),
      // component: HelpAndSupport,
      action: onPress,
      name: 'Help',
      // pageKey: Util.Constants.ITEM_ENTITLEMENTS.MORE_HELP,
    },

    // {
    //   name: 'changeLanguage',
    //   label: t('general.changeLanguage'),
    //   action: toggleLanguageSelection,
    //   iconName: 'Languages',
    // },
    {
      name: 'privacy',
      label: t('general.privacy'),
      action: () => setShowPrivacy(true),
      iconName: 'Privacy',
    },

    {
      name: 'termsAndConditions',
      label: t('general.termsAndConditions'),
      action: () => setShowTerms(true),
      iconName: 'TermsCondtions',
    },
    // {
    //   name: 'logout',
    //   label: t('general.logout'),
    //   action: onRemoveAlert,
    //   iconName: 'Logout2',
    // },
  ];

  const visitorOption = _.filter(page, (item) => {
    return (
      item.label !== t('general.requestList') &&
      item.name !== 'inviteFriend' &&
      item.name !== 'rate'
    );
  });

  const [pages, setPages] = useState(page);

  return (
    <View
      {...getTestId('View.28cfbdfe-dcc7-4625-8fb8-1af4d831b5d0')}
      style={pageStyles.container}>
      <SummeryPageWrapper
        {...getTestId(
          'SummeryPageWrapper.ebe6a91d-7bcb-42ec-a201-b4de28038217'
        )}
        isScrollable={false}>
        <MoreHeader
          {...getTestId('MoreHeader.1ac42246-d60b-4228-b03b-254d4061abea')}
          onOptionPress={onPress}
          headerBgColor={props.headerBgColor || AppStylesV2.gradiant_color_2}
        />
        <View
          {...getTestId('View.9adf0872-80c8-4ad1-9b4f-83e4d147648a')}
          style={{flex: 1, justifyContent: 'space-between'}}>
          <View {...getTestId('View.ac724e13-f8be-43ac-b050-78598773628d')}>
            <MoreOptionList
              {...getTestId(
                'MoreOptionList.67f112ad-470a-48d4-95a8-de8ba804c679'
              )}
              onTAndCPress={setShowTerms}
              onSettings={onSettings}
              onPrivacyPress={setShowPrivacy}
              onOptionPress={onPress}
              isRateUsShowing={IsRateUsShowing}
            />
            <TermsAndConditions_MoreNav
              {...getTestId(
                'TermsAndConditions_MoreNav.a6b01bb4-ee44-4d4b-8825-4117089649fc'
              )}
              visible={showPrivacy}
              type={'privacy'}
              close={() => setShowPrivacy(false)}
            />
            <TermsAndConditions_MoreNav
              {...getTestId(
                'TermsAndConditions_MoreNav.985026fe-9e67-4f2c-97e7-bcd54a28f499'
              )}
              visible={showTerms}
              type={'terms'}
              close={() => setShowTerms(false)}
            />
          </View>
          <View
            {...getTestId('View.18f61602-7a9c-41a5-b5e5-47d957d7d172')}
            style={[
              style.versionContainer,
              {justifyContent: 'flex-end', marginBottom: 70},
            ]}>
            <Text
              {...getTestId('Text.38f3e379-b169-4818-b93f-0fc869fa03f3')}
              size={3}
              style={{color: AppStylesV2.content_paragraph}}>
              {t('general.version')} {getVersion()} ({t('general.build')}{' '}
              {getBuildNumber()})
            </Text>
            <Text
              {...getTestId('Text.a8f1b91d-9298-4936-981d-7e3860f64138')}
              size={3}
              style={{color: AppStylesV2.content_paragraph, marginTop: 12}}>
              {t('Login.License.Hint')}
            </Text>
          </View>
        </View>
      </SummeryPageWrapper>
    </View>
  );

  // return (
  //   <>
  //     <PageContainer
  // {...getTestId('PageContainer.8c704b66-70de-469e-abbe-0a513543afad')}
  //  withPadding={false} withBottomPadding={true}>
  //       <DashboardHeader

  // {...getTestId('DashboardHeader.be55f363-b4de-43e2-a090-5454f1b0afce')}
  //         animationVar={yAnimatedValue}
  //         navigation={navigation}
  //       />
  //       <PageContainer
  // {...getTestId('PageContainer.8511ca74-9b0e-400b-8cd2-6e72fe45d223')}
  //  withPadding={true} withScroll={true}>
  //         <Card style={{paddingHorizontal: 20, marginTop: 15}}>
  //           {pages.map((elm, index) => {
  //             // const {options} = descriptors[route.key];
  //             // const iconName = options.tabBarIcon;
  //             // const isFocused = state.index === index + 5;
  //             return (
  //               <>
  //                 {checkMoreMenuEnt(elm.pageKey) ? (
  //                   <>
  //                     <View

  // {...getTestId('View.5d929695-5a45-4386-943c-4a6458d6d13c')}
  //                       style={
  //                         page.length - 1 > page.indexOf(elm)
  //                           ? {
  //                               borderBottomWidth: 0.4,
  //                               borderColor: AppStylesV2.border_default,
  //                             }
  //                           : {}
  //                       }>
  //                       <Navigation_MoreNav_Item

  // {...getTestId('Navigation_MoreNav_Item.7bb81f64-02bf-4d94-9c52-45f38e9df776')}
  //                         key={elm.name}
  //                         name={elm.name}
  //                         index={index}
  //                         pageKey={elm.pageKey}
  //                         label={elm.label}
  //                         // isFocused={isFocused}
  //                         onPress={elm?.action}
  //                         pages={elm?.pages === undefined ? [] : elm?.pages}
  //                         iconName={elm.iconName}
  //                         style={{
  //                           borderBottomWidth: 0.3,
  //                           borderColor: AppStylesV2.border_default,
  //                         }}
  //                       />
  //                     </View>
  //                   </>
  //                 ) : null}
  //               </>
  //             );
  //           })}
  //         </Card>
  //       </PageContainer>
  //       <View
  // {...getTestId('View.b6b4c937-28a2-4387-9c21-2741a4fad2e1')}
  //  style={[style.versionContainer]}>
  //         <Text
  // {...getTestId('Text.921b78b5-43a7-46b2-aa4f-684bb791c3ba')}
  //  size={3} style={{color: AppStylesV2.content_paragraph}}>
  //           {t('general.version')} {getVersion()} ({t('general.build')}{' '}
  //           {getBuildNumber()})
  //         </Text>
  //       </View>
  //     </PageContainer>

  //     <Pages_LanguagesList
  // {...getTestId('Pages_LanguagesList.44ca037b-e429-400f-a019-5ba1c92c1c66')}
  //  ref={langRef} close={() => {}} />

  //   //     <TermsAndConditions_MoreNav

  // {...getTestId('TermsAndConditions_MoreNav.22571bc6-e1ff-4bb6-8457-08f6416cbd30')}
  //       visible={showPrivacy}
  //       type={'privacy'}
  //       close={() => setShowPrivacy(false)}
  //     />

  //     <TermsAndConditions_MoreNav

  // {...getTestId('TermsAndConditions_MoreNav.5d24b51d-4d07-4269-8537-619acac0a8e6')}
  //       visible={showTerms}
  //       type={'terms'}
  //       close={() => setShowTerms(false)}
  //     />
  //   </>
  // );
};

const pageStyle = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
      paddingTop: Platform.OS === 'ios' ? StatusBar.currentHeight : 0,
    },
  });
