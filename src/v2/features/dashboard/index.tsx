import DashboardSummary from './items/header';
import useController from './useController';
import { useStyle } from 'src/Theme/useStyle';
import { memo } from 'react';
import { DASHBOARD_ITEMS_MAP } from './constants';
import CustomizeButton from './items/others/customizeButton';
import FamilyReqAlert from './items/others/familyReqAlert';
import BlockUserWrapper from './components/blockWrapper';
import LeftComponent from './items/header/dashboardHeader';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import styles from './style';
import ModalContainer from 'src/v2/features/dashboard/items/modals';
import { isBlocked } from 'src/features/dashboard/utils/util';
import { isKidBlocked } from 'src/v2/features/dashboard/utils/util';
import { useThemeBackground } from 'src/Theme/useThemeBackground';
import View from 'src/v2/components/atoms/view';
import MaintenanceToast from './items/others/maintenanceToast';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import { Platform } from 'react-native';
import { Util } from 'urpay/utils/index';

const Dashboard = () => {
  const {
    isRefresh,
    DashboardItems,
    pullToRefresh,
    showBlockModal,
    showKidBlockedModal,
    navToScan,
    navToNotifications,
    chatUnreadCount,
    navigateToChat,
  } = useController();

  const style = useStyle(styles);
  const blocked = isBlocked();
  const kidBlocked = isKidBlocked();
  const themeBackground = useThemeBackground();

  const onBlockedPress = () => {
    if (kidBlocked) {
      showKidBlockedModal();
      return;
    }
    showBlockModal();
  };

  return (
    <BlockUserWrapper isBlocked={blocked || kidBlocked} action={onBlockedPress}>
      <ScreenWithScroll
        disableBottomPadding={true}
        isRefresh={isRefresh}
        refreshable={true}
        backgroundProps={{
          lottieProps: {
            name: themeBackground,
            withGradient: true,
          },
        }}
        onRefresh={pullToRefresh}
        screenStyle={{
          style: style.transparent,
          contentStyle: style.screen,
        }}
        headerProps={{
          leftComponent: <LeftComponent isRefresh={isRefresh} />,
          closeIndicator: 'CUSTOM',
          type: 'action',
          statusBarBackground: 'transparent',
          rightActions: [
            Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.CHAT)
              .entitled && {
              iconName: 'RevampUrpayContactsChat',
              onPress: navigateToChat,
              type: 'icon_button',
              badgeProps: {
                textColor: style.chatCountColor,
                badge: chatUnreadCount ? 1 : 0,
                backgroundColor: style.chatCountColor,
              },
            },
            {
              iconName: 'QRIcon',
              onPress: navToScan,
              type: 'icon_button',
            },
            {
              iconName: 'RevampBell',
              onPress: navToNotifications,
              type: 'icon_button',
            },
          ],
        }}
      >
        <DashboardSummary />
        <MaintenanceToast />
        <View style={style.contents}>
          {DashboardItems.map((item, index) => {
            const Component = DASHBOARD_ITEMS_MAP[item.id];
            return (
              <Component
                key={item.id + index}
                isRefresh={isRefresh}
                name={item.name}
              />
            );
          })}
        </View>
        <CustomizeButton />
        <PageSpace size={Platform.OS === 'ios' ? 72 : 0} />
      </ScreenWithScroll>
      <ModalContainer />
      <FamilyReqAlert />
    </BlockUserWrapper>
  );
};

export default memo(Dashboard);
