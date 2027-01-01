import { useNavigation } from '@react-navigation/native';
import { useCallback, useMemo } from 'react';
import { useTheme } from 'src/Theme/useTheme';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { mmkvStorage } from 'src/hooks';
import { Util } from 'src/util';
import { useDispatch, useSelector } from 'react-redux';
import {
  getUserDateOfBirth,
  getUserIsAddressFilled,
} from 'src/redux/redux.selectors';
import moment from 'moment';
import { SetToast } from 'src/redux/redux.actions';
import { useTranslation } from 'react-i18next';
import { showModal } from 'src/features/dashboard/utils/util';
import { DASHBOARD_MODAL_NAME } from 'src/features/dashboard/constants';

const useTakafulTypesController = () => {
  const navigation = useNavigation<any>();
  const userDOB = useSelector(getUserDateOfBirth);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const isAddressFilled = useSelector(getUserIsAddressFilled);

  const { AppStylesV2 } = useTheme();

  const onItemPress = useCallback(
    (id) => {
      if (id === 'motor') {
        const item =
          mmkvStorage.getBoolean(Util.Constants.MMKV_KEYS.TAKAFUL) || false;
        navigation.navigate(PrivateRoutes.TAKAFUL.TAKAFUL, {
          screen: item
            ? PrivateRoutes.TAKAFUL.PLANS
            : PrivateRoutes.TAKAFUL.TUTORIAL,
        });
      } else {
        if (!isAddressFilled) {
          showModal(DASHBOARD_MODAL_NAME.NATIONAL_ADDRESS);
          return;
        }
        const age = moment().diff(moment(userDOB), 'years');
        if (age < 18 || age > 69) {
          return dispatch(SetToast(t('neopC&P.Takaful.ErrorMsg'), 'danger'));
        }
        navigation.navigate(PrivateRoutes.TRAVEL_INS.ROOT, {
          screen: PrivateRoutes.TRAVEL_INS.TRIP_TYPE,
        });
      }
    },
    [navigation, userDOB, t, isAddressFilled]
  );

  const data = useMemo(() => {
    return [
      {
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.TAKAFUL,
        item: {
          withArrow: true,
          id: 'motor',
          title: { key: 'neopC&P.Takaful.Option1' },
          subtitle: { key: 'neopC&P.Takaful.Description2' },
          avatar: {
            iconName: 'CarV3',
            fill: AppStylesV2.content_action,
          },
          onPress: onItemPress,
        },
      },
      {
        pageKey: Util.Constants.ITEM_ENTITLEMENTS.TAKAFUL_TRAVEL,
        item: {
          withArrow: true,
          id: 'travel',
          title: { key: 'neopC&P.Takaful.Option2' },
          subtitle: { key: 'neopC&P.Takaful.Description3' },
          avatar: {
            iconName: 'AirplaneII',
            fill: AppStylesV2.content_action,
          },
          onPress: onItemPress,
        },
      },
    ];
  }, [AppStylesV2, onItemPress]);

  return {
    data,
  };
};
export default useTakafulTypesController;
