// @flow
import * as React from "react";
import { Image, View, ScrollView, TouchableOpacity, StatusBar } from "react-native";
import style from "./_style";
import API from "../../api";
import { Button_Icon } from "../../components/Button.Icon";
import { AppStyles } from "../../App.style";
import { ProfilePicture } from "../../components/ProfilePicture";
import { Util } from "../../util";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Cards_BalanceCards } from "../../components/Cards.BalanceCards";
import Button from "../../components/Button";
import Icon from "../../components/Icons";
import { useNavigation } from "@react-navigation/core";
import SetComingSoon from "../../redux/redux.actions/setShowComingSoon";
import { PrivateRoutes } from "../../routes/RoutesList";
import Text from "../../components/Text";
import { SetIsTabsShowing } from "../../redux/redux.actions/setIsMenuShow";
import firebase from 'firebase';

type Props = {};
export const Dashboard_TopSection = (props: Props): * => {
  const { i18n, t } = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const reduxState: ReducerTypes = useSelector(state => state);
  const [notificationsCount, setNotificationsCount] = React.useState(null);

  // UNSAFE_componentWillMount() {
    // Initialize Firebase
  React.useEffect(()=>{

    const config = {
      apiKey: "AIzaSyBa4DlyvSx1yxyebmWvzbvC7s3UqmrqIOA",
      authDomain: "cloud-messaging-86581.firebaseapp.com",
      databaseURL: "https://cloud-messaging-86581-default-rtdb.firebaseio.com/",
      projectId: "cloud-messaging-86581",
      storageBucket: "cloud-messaging-86581.appspot.com",
      messagingSenderId: "594438218163",
      appId: ":594438218163:android:c28cb4e1960892a73a6bc6",
      // measurementId: MEASUMENT_ID,
    };
    // firebase.initializeApp(config);
    if (!firebase.apps.length) {
      firebase.initializeApp(config);
    }else {
      firebase.app(); // if already initialized, use that one
    }


  },[]);
    // const config = {
    //   apiKey: "AIzaSyBa4DlyvSx1yxyebmWvzbvC7s3UqmrqIOA",
    //   authDomain: "cloud-messaging-86581.firebaseapp.com",
    //   databaseURL: "https://cloud-messaging-86581-default-rtdb.firebaseio.com/",
    //   projectId: "cloud-messaging-86581",
    //   storageBucket: "cloud-messaging-86581.appspot.com",
    //   messagingSenderId: "594438218163",
    //   appId: ":594438218163:android:c28cb4e1960892a73a6bc6",
    //   // measurementId: MEASUMENT_ID,
    // };
    // firebase.initializeApp(config);
  // }
  // React.useEffect(()=>{
    // Initialize Firebase
    // const config = {
    //   apiKey: "AIzaSyBa4DlyvSx1yxyebmWvzbvC7s3UqmrqIOA",
    //   authDomain: "cloud-messaging-86581.firebaseapp.com",
    //   databaseURL: "https://cloud-messaging-86581-default-rtdb.firebaseio.com/",
    //   projectId: "cloud-messaging-86581",
    //   storageBucket: "cloud-messaging-86581.appspot.com",
    //   messagingSenderId: "594438218163",
    //   appId: ":594438218163:android:c28cb4e1960892a73a6bc6",
    //   // measurementId: MEASUMENT_ID,
    // };
    // firebase.initializeApp(config);
  //
  // })

  React.useEffect(() => {
    // getNotificationCounter();
  }, []);

  const onTopSectionIconClicked = (action: string) => {
    switch (action) {
      case "profile":
        navigation.push("Profile");
        break;
      case "notifications":
        navigation.push("Notification");
        break;
      case "chat":
        navigation.push("Chat");
        break;
    }
  };

  const getNotificationCounter = async () => {
    try {
      const response = await API.API_Calls.Notifications.notificationRetained({
        notificationMethod: "INBOX",
        offset: 0,
        limit: 10,
        // includeReadMessages: false,
        // includeDeletedMessages: false,
        relationType: API.CONSTANTS.NOTIFICATION_RELATION_TYPES.WALLET_NUM,
        relationValue: reduxState.UserDetails.wallets[0].id,
      });
      if (response.withError === false) {
        setTimeout(() => {
          Util.Functions.LayoutAnimation("easeInEaseOut");
          setNotificationsCount(response.body.transactionsCountDetails.recordsCount);
        }, 1000);
      } else {
        console.log("ssss");
      }
    } catch (e) {
      console.log(e);
    }
  };

  const getProfileName = () => {
    if (reduxState.UserDetails.consumerFirstName && reduxState.UserDetails.consumerFirstName?.en) {
      if (reduxState.UserDetails.consumerName && reduxState?.UserDetails?.consumerFirstName[i18n.language]) {
        return `${t("general.hala")} ${reduxState?.UserDetails?.consumerFirstName[i18n.language]}`;
      } else {
        return `${t("general.hala")} ${reduxState?.UserDetails?.consumerFirstName?.en}`;
      }
    } else {
      return t("general.helloThere");
    }
  };

  const getProfileImg = () => {
    if (reduxState.UserDetails.profilePic) {
      return Util.Functions.GetProfileImageURI(reduxState.UserDetails.profilePic, "small");
    } else {
      return null;
    }
  };

  const addMoney = () => {
    if (reduxState.UserDetails.wallets[0].tier === Util.Constants.TIERS_LIST.A) {
      navigation.push(PrivateRoutes.DASHBOARD.VERIFICATIONS_LIST);
    } else if (reduxState.UserDetails.consumerStatus !== Util.Constants.USER_STATUS.ACTIVE) {
      navigation.push(PrivateRoutes.DASHBOARD.PROFILE_KYC);
    } else {
      navigation.push("TopupList");
    }
  };

  const tabsActions = (action: string) => {
    switch (action) {
      case "withdraw":
        dispatch(SetComingSoon(true));
        break;
      case "transfers":
        if (reduxState.UserDetails.wallets[0].tier === Util.Constants.TIERS_LIST.A) {
          navigation.push("VerificationsList");
        } else {
          navigation.push("SendMoney");
        }
        break;
    }
  };

  const personalization = () => {
    dispatch(SetComingSoon(true));
  };

  return (
    <View style={{ marginBottom: 30 }}>
      <StatusBar barStyle={"light-content"}
                 backgroundColor={`rgba(${Util.Functions.HexToRgb(AppStyles.body_bg_color_2)},0.8)`} />
      <Image source={require("../../assets/img/dashboardTopSectionBG.png")} resizeMode={"cover"}
             style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} />
      {/*icons section*/}
      <View style={style.topSectionMainContainer}>
        <View style={style.topSectionIconRow}>
          <View style={{ flexDirection: "row", marginLeft: "auto" }}>
            <Button_Icon style={{ padding: 5 }} icon={"Chat"} size={25}
                         color={AppStyles.base_color_10}
                         onPress={onTopSectionIconClicked.bind(this, "chat")} />
            <Button_Icon style={{ padding: 5 }} icon={"Notifications"} size={25}
                         color={AppStyles.base_color_10}
                         onPress={onTopSectionIconClicked.bind(this, "notifications")} />
            {
              reduxState.NotificationsCounter !== null && reduxState.NotificationsCounter > 0 &&
              <View style={style.bubbleContainer}>
                <Text weight={"bold"} size={2} style={style.bubbleValue}>
                  {reduxState.NotificationsCounter}
                </Text>
              </View>
            }
          </View>
        </View>
        {/*profile section*/}
        <View>
          <ProfilePicture profileName={getProfileName()}
                          onClick={onTopSectionIconClicked.bind(this, "profile")}
                          profileNameTextStyle={{ fontSize: Util.Functions.FontSize(7) }} imgSize={40}
                          profileNamePosition={"right"} img={getProfileImg()} />
        </View>
        {/*balance section*/}
        <View style={{ marginTop: 10 }}>
          <Cards_BalanceCards amt={reduxState.UserDetails.availableBalance}
                              label={t("dashboard.currentBalance")}
                              action={addMoney} actionText={t("dashboard.addAmount")} />
        </View>
        {/*actions button section*/}
        {/*<ScrollView horizontal={true}*/}
        {/*            showsVerticalScrollIndicator={false}*/}
        {/*            showsHorizontalScrollIndicator={false}*/}
        {/*            contentContainerStyle={{*/}
        {/*                flexDirection: 'row',*/}
        {/*                marginTop: 15,*/}
        {/*                marginBottom: 15,*/}
        {/*                width: '100%',*/}
        {/*            }}>*/}
        {/*    <Button label={t('dashboard.withdrawal')} style={style.topSectionButt}*/}
        {/*            action={tabsActions.bind(this, 'withdraw')}*/}
        {/*            type={'quaternary'}/>*/}
        {/*    <Button label={t('dashboard.transfers')} style={style.topSectionButt}*/}
        {/*            action={tabsActions.bind(this, 'transfers')} type={'quaternary'}/>*/}
        {/*</ScrollView>*/}
      </View>
      <TouchableOpacity onPress={personalization}
                        style={style.topSectionComponentPressIcon}>
        <Icon name={"UpDownArrow"} width={25} height={25} fill={AppStyles.primary_color_2} />
      </TouchableOpacity>
    </View>
  );
};
