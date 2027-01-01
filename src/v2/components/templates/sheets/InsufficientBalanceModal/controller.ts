import { useNavigation } from "@react-navigation/native";
import { useCallback, useRef, useMemo } from "react";
import { useSelector } from "react-redux";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { getUserAvailableBalance, getUserTierDetails } from "urpay/redux/redux.selectors";

const useInsufficientBalanceModalController = ({ isKid, kidAction, onPressAddMoney }: { isKid?: boolean, kidAction?: () => void, onPressAddMoney?: () => void }) => {
  const availableBalance = useSelector(getUserAvailableBalance);
  const tierDetails = useSelector(getUserTierDetails);
  const navigation = useNavigation<any>();
  // Get current route name safely - useRoute() fails in modal/sheet context outside navigator
  const currentRouteName = useMemo(() => {
    try {
      const state = navigation.getState();
      const routes = state?.routes ?? [];
      return routes[routes.length - 1]?.name ?? '';
    } catch {
      return '';
    }
  }, [navigation]);
  const isUserKid = tierDetails?.code === 'FAMILY' || isKid;
  const requestMoneyRef = useRef<any>();

  // TopUp button action - navigates to topup screen
  const handleSecondaryAction = useCallback(() => {

  }, []);

  // Continue button action - handles kid action or just dismisses
  const handlePrimaryAction = useCallback(() => {
    if (typeof onPressAddMoney === 'function') {
      onPressAddMoney();
    } else if (isUserKid) {
      requestMoneyRef.current?.open('top');
    } else {
      console.log('navigation.navigate ---->', currentRouteName);
      navigation.navigate(PrivateRoutes.TOPUP.TOPUP, {
        screen: PrivateRoutes.TOPUP.TOPUP_LANDING,
        params: { backToPage: currentRouteName }
      });
    }
  }, [isUserKid, kidAction, currentRouteName, navigation, onPressAddMoney]);

  return { handlePrimaryAction, handleSecondaryAction, requestMoneyRef, availableBalance };
}

export default useInsufficientBalanceModalController;