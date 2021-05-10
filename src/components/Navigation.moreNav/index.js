// @flow
import * as React from "react";
import { View } from "react-native";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { getVersion, getBuildNumber } from "react-native-device-info";
import { Util } from "../../util";
import { LOGIN_STATUS, SetLoginStatus } from "../../redux/redux.actions/setLoginStatus";
import style from "./_style";
import { AppHeader } from "../AppHeader";
import { Navigation_MoreNav_Item } from "./navItem";
import Text from "../Text";
import PageContainer from "../PageContainer";
import { AppStyles } from "../../App.style";
import { Pages_LanguagesList } from "../Pages.LanguagesList";

type Props = {
  close: ()=>void,
  state: *,
  navigation: *,
  descriptors: *,
};
export const Navigation_MoreNav = (props: Props): any => {
    const dispatch = useDispatch();
    const [showLanguageSelection, setShowLanguageSelection] = React.useState(false);
    const { t } = useTranslation();

    const onPress = React.useCallback((index) => {
      const isFocused = props.state.index === index + 4;
      const route = props.state.routes[index + 5];

      const event = props.navigation.emit({
        type: "tabPress",
        target: route.key,
      });
      props.navigation.navigate(route.name);
      //close modal
      props.close();

    }, [props.state, props.navigation]);

    const logout = React.useCallback(() => {
      Util.Functions.Alert(t("general.logout"), t("general.messages.5"), "0", "Yes", "Cancel", (id, isSuccess) => {
        if (isSuccess === true) {
          dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
        }
      });
    }, []);

    const toggleLanguageSelection = () => {
      setShowLanguageSelection(!showLanguageSelection);
    };

    const changeLanguage = () => {
      Util.Functions.ChangeLanguage();

    };
    const onChatClicked = () => {
      props.navigation.navigate("Chat");
      props.close();
    };

    return (
      <>
        <PageContainer withPadding={false}>
          {/* <StatusBar backgroundColor={'white'} barStyle={'light-content'} /> */}
          <AppHeader headerText={t("general.more")} leftIcon={{ icon: "Cancel", action: props.close }} />
          <PageContainer withPadding={true} withScroll={true}>
            {
              props.state.routes.slice(5).map((route, index) => {
                const { options } = props.descriptors[route.key];
                const iconName = options.tabBarIcon;
                const isFocused = props.state.index === index + 5;
                console.log("icon name", iconName);
                return (
                  <Navigation_MoreNav_Item key={route.name} name={route.name} index={index}
                                           onPress={onPress.bind(this, index)}
                                           label={options.tabBarLabel}
                                           isFocused={isFocused} iconName={iconName} />
                );
              })

            }
            <Navigation_MoreNav_Item index={-1} onPress={onChatClicked.bind(this, "chat")}
                                     label={t("general.chat")}
                                     route={{}} isFocused={false} iconName={"Chat"} />
            <Navigation_MoreNav_Item index={-1} onPress={toggleLanguageSelection}
                                     label={t("general.changeLanguage")}
                                     route={{}} isFocused={false} iconName={"Language"} />
            <Navigation_MoreNav_Item index={-1} onPress={logout}
                                     label={t("general.logout")}
                                     route={{}} isFocused={false} iconName={"Logout"} />
          </PageContainer>
          <View style={[style.versionContainer]}>
            <Text size={3}
                  style={{ color: AppStyles.base_color_3 }}>{t("general.version")} {getVersion()} ({t("general.build")} {getBuildNumber()})</Text>
          </View>
        </PageContainer>
        {
          showLanguageSelection === true &&
          <Pages_LanguagesList close={toggleLanguageSelection} />
        }
      </>
    );
  }
;
