import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/core';

import { AVATAR_SIZES } from 'src/v2/components/atoms/avatar/constants';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { MOINavigationProp } from 'src/v2/features/sadadMOI/routes/types';
import MOIUtils, { MOI_MODES } from 'src/v2/features/sadadMOI/util';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import type { MOIModeT } from 'src/v2/features/sadadMOI/util/types';

import API from 'src/api';
import { SetIsTabsShowing, SetToast } from 'src/redux/redux.actions';
import { useTheme } from 'src/Theme/useTheme';

export const useMOIModesController = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const navigation = useNavigation<MOINavigationProp>();
  const dispatch = useDispatch();

  const { AppStylesV2 } = useTheme();

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, [dispatch]);

  const onGetCategories = useCallback(
    async (_, mode: MOIModeT) => {
      try {
        setLoading(true);
        const response = await API.API_Calls.MOIv2.GetSadadMOIBillersList();
        if (response.withError) {
          throw response;
        }
        navigation.navigate(PrivateRoutes.SADAD_MOI.CATEGORIES, {
          mode,
          billers: MOIUtils.GetFilteredDDL({
            mode,
            list: response.body?.billers || [],
          }),
        });
      } catch (e: any) {
        console.error({ onGetCategoriesError: e, message: e?.message });
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [dispatch, navigation]
  );

  const fetchData = useCallback(async () => {
    return {
      pagination: false,
      data: [
        {
          onPress: onGetCategories,
          id: '0',
          title: { key: 'neoC&P.GVSMain.Option1' },
          avatar: {
            fill: AppStylesV2.content_action,
            iconName: 'Payment2',
            size: AVATAR_SIZES.SMALL,
            backgroundColor: AppStylesV2.button_secondary,
          },
          item: MOI_MODES.PAYMENT,
        },
        {
          id: '1',
          title: { key: 'neoC&P.GVSMain.Option2' },
          onPress: onGetCategories,
          avatar: {
            fill: AppStylesV2.content_action,
            iconName: 'Refund',
            size: AVATAR_SIZES.SMALL,
            backgroundColor: AppStylesV2.button_secondary,
          },
          item: MOI_MODES.REFUND,
        },
      ] as ICellViewProps[],
    };
  }, [AppStylesV2, onGetCategories]);

  return {
    loading,
    fetchData,
  };
};
