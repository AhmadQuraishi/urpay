import {useNavigation} from '@react-navigation/core';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import i18n from 'src/i18next/i18n';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import API from 'urpay/api';
import {Util} from 'urpay/utils/index';
import {ICarouselController} from 'src/features/dashboard/interface/carousel.interface';
import {ICarouselProps} from 'src/features/dashboard/interface/carouselProps.interface';
import AppContext from 'urpay/utils/AppContext';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {Linking} from 'react-native';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import {useMarketBannersAnalytics} from 'src/analytics/hooks/useMarketBannersAnalytics';

const useController = (props: ICarouselProps): ICarouselController => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoader] = useState(true);
  const [withError, setWithError] = useState(false);
  const userLong = API.headerData.lang;
  const userLat = API.headerData.lat;
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  const {onBannerClickAnalytics, onBannerViewAnalytics} =
    useMarketBannersAnalytics();

  const OS = useMemo(() => (Util.Functions.IsIOS() ? 'ios' : 'android'), []);
  const itemWidth = useMemo(() => getScreenWidth() - 48, []);
  const itemHeight = useMemo(
    () => itemWidth * parseFloat('0.27844588344'),
    [itemWidth]
  );

  const fetchData = useCallback(async () => {
    const params = {
      channelId: Util.Constants.CHANNEL_ID,
      type_id: 'banners',
      content_type: 'dashboard',
      os: OS,
      lang: i18n.language,
      lng: userLong,
      lat: userLat,
      pageId: 'dashboard',
    };

    try {
      setLoader(true);

      let promo;

      promo = await API.API_Calls.General.getFirebasePromotionsList(params);
      if (promo && promo.length) {
        promo = promo
          .map((item) => {
            if (item?.os === OS || item?.os === 'both' || !item?.os) {
              return {
                ...item,
                bg: item.img,
                image: item.img,
                link: item?.link,
                parentLink: item.parentLink,
                text1: item.text_1,
                text2: item.text_2,
                bgType: 'img',
                img: item.img,
                entityParams: item.entityParams,
              };
            } else {
              return null; // any other value you prefer for items that don't meet the condition
            }
          })
          .filter((item) => item !== null); // Filter out the items that are null

        setData(promo);
      } else {
        setData([]);
      }
      setLoader(false);
    } catch (e) {
      setWithError(true);
    }
  }, []);

  const handleTelecomLink = (item) => {
    const params = item.entityParams || {};
    const screen = ['2', '3'].includes(String(params?.provider?.id))
      ? PrivateRoutes.TELECOM.LOCAL.PACKAGES
      : PrivateRoutes.TELECOM.LOCAL.SERVICES;
    navigation.navigate(item.parentLink, {
      screen,
      params,
    });
  };

  // Opens the banner via handleDeepLink when parentLink or link is mapped in deeplinkingConfig.
  const openMappedDeepLink = useCallback(async (item) => {
    if (item?.entityParams) {
      return false;
    }
    let routeToScreenName: Record<string, string> = {};
    try {
      routeToScreenName =
        JSON.parse(Util.RemoteConfig.deepLinkingMap()?._value)
          ?.routeToScreenName ?? {};
    } catch (error) {
      console.log('bannerDeepLink: invalid deeplinkingConfig', error);
      return false;
    }
    const key = [item?.parentLink, item?.link].find(
      (k) => k && routeToScreenName[k]
    );
    console.log('bannerDeepLink: key', key, Object.keys(routeToScreenName));
    if (!key) {
      return false;
    }
    await Linking.openURL(`urpay://${key}?refreshKey=${Date.now()}`);
    return true;
  }, []);

  const onItemPress = useCallback(
    async (item, index) => {
      try {
        onBannerClickAnalytics({
          journey: item.link,
          name: item.name,
          index,
        });
        let nvaParams = item?.entityParams;
        try {
          if (!item.parentLink && item.link && item.link?.includes('://')) {
            const canOpen = await Linking.canOpenURL(item.link);

            if (canOpen) {
              await Linking.openURL(item.link);
            }
            return;
          }
        } catch (error) {}

        if (await openMappedDeepLink(item)) {
          return;
        }

        if (item?.parentLink) {
          if (item.link === 'STCTelecomLocalServices') {
            navigation.navigate(PrivateRoutes.TELECOM.TELECOM, {
              screen: PrivateRoutes.TELECOM.LOCAL.SERVICES,
              params: {
                provider: {id: '1', isActive: true, providerNameEn: 'STC'},
                backToDMP: true,
              },
            });
          } else if (item.link === PrivateRoutes.TELECOM.LOCAL.SERVICES) {
            handleTelecomLink(item);
          } else {
            navigation.navigate(item.parentLink, {
              screen: item.link,
              params: nvaParams,
            });
          }
        } else if (item?.link) {
          navigation.navigate(item.link, {...nvaParams});
        }

        if (AppContext.isCurrentRouteDashboard() && item.linkType !== 'url') {
          dispatch(SetIsTabsShowing(false));
        }
      } catch (error) {}
    },
    [navigation, dispatch, onBannerClickAnalytics, openMappedDeepLink]
  );

  useEffect(() => {
    fetchData().then();
  }, []);

  useEffect(() => {
    if (props.isRefresh === true) {
      onRetry();
    }
  }, [props.isRefresh]);

  useEffect(() => {
    if (!data?.length) return;
    // first item viewed
    onBannerView(0);
  }, [data]);

  const onBannerView = (index) => {
    onBannerViewAnalytics({
      journey: data?.[index]?.link,
      name: data?.[index]?.name,
      index,
    });
  };

  const reset = () => {
    setWithError(false);
    setLoader(true);
    setData([]);
  };

  const onRetry = useCallback(async () => {
    reset();
    setTimeout(() => {
      fetchData().then();
    }, 750);
  }, []);

  const viewAll = () => {};

  return {
    loading,
    data,
    itemHeight,
    itemWidth,
    withError,
    onBannerView,
    onItemPress,
    viewAll,
    onRetry,
  };
};

export default useController;
