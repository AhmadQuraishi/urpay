//@flow
import { PrivateRoutes } from 'src/routes/RoutesList';
import { CommonActions } from '@react-navigation/native';
import { Util } from 'src/util';
import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';
import { RootReducer } from '../../../../App';
import { shuffle } from 'lodash';
import { GAME_TYPE } from 'src/features/transactionsGame/util/constants';

export const navigateSingleInstance = (navigation, params) => {
  navigation.dispatch((state) => {
    const routes = state.routes.filter(
      (r) => r.name !== PrivateRoutes.DASHBOARD.TRANSACTIONS_GAME
    );
    const routeKey = `${
      PrivateRoutes.DASHBOARD.TRANSACTIONS_GAME
    }-${Date.now()}-${Math.random()}`;
    routes.push({
      key: routeKey,
      name: PrivateRoutes.DASHBOARD.TRANSACTIONS_GAME,
      params,
    });

    return CommonActions.reset({
      routes,
      index: routes.length - 1,
    });
  });
};

export const getPrizeOptions = async (navigation, prizeId: string) => {
  try {
    const response = await API.API_Calls.TransactionsGame.getPrizeOptions({
      eligibleTransactionGameId: prizeId,
    });
    if (response.withError === true) {
      throw response;
    }
    const base = response.body?.prizeAmounts || [];
    while (base.length < 9) {
      base.unshift(0);
    }
    navigateSingleInstance(navigation, {
      item: {},
      percentages: shuffle(base),
      gameType: GAME_TYPE.PRIZE,
      prizeId,
    });
  } catch (e) {
    console.error({ onPlayPrizeError: e, message: e.message });
    RootReducer.dispatch(
      SetToast(API.getErrorMessage(e.errorCode, e), 'danger')
    );
  }
};
