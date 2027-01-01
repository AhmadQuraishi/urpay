// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useCallback, useEffect, useMemo, useRef} from 'react';
import {View} from 'react-native';
import LottieView from 'lottie-react-native';
import {FlatlistWithCustomRefresh} from 'src/components/ScreenWithRefresh/FlatlistWithCustomRefresh';
import {ScrollViewWithCustomRefresh} from 'src/components/ScreenWithRefresh/ScrollViewWithCustomRefresh';
import {Util} from 'src/util';
import _ from 'lodash';

type Props = {
  children?: any,
  onRefresh: () => {},
  isRefreshing: boolean,
  style?: {},
  asFlatList?: boolean,
  onScrollAction?: () => {},
  animationPositionTop?: number,
};
const ScreenWithRefresh = (props: Props) => {
  const animatedRefreshRef = useRef();
  const isRefreshRef = useRef(false);
  const lastRefreshTime = useRef(new Date().getTime());
  const lottieRef = useRef();
  const UrpayScrollView = props.asFlatList
    ? FlatlistWithCustomRefresh
    : ScrollViewWithCustomRefresh;
  const lottieAsset = useMemo(
    () =>
      props.isDark
        ? require('../../assets/lottie/Urpay_Loader_Blue.json')
        : require('../../assets/lottie/Urpay_Loader_lottie.json'),
    []
  );
  const {isRefreshing, onRefresh} = props;

  useEffect(() => {
    isRefreshRef.current = isRefreshing;
    if (!isRefreshing) {
      lastRefreshTime.current = new Date().getTime();
    }
  }, [isRefreshing]);

  const onAnimationFinish = useCallback((isCancelled) => {
    if (isRefreshRef.current && !isCancelled) {
      lottieRef.current.play(30, 55);
    }
  }, []);

  const LoadingView = useMemo(
    () => (
      <LottieView
        {...getTestId('LottieView.a69d1276-fbcd-4356-8eac-f4953ab594fd')}
        ref={lottieRef}
        source={lottieAsset}
        style={{width: 25, height: 72}}
        resizeMode={'cover'}
        autoPlay={false}
        speed={1}
        loop={false}
        onAnimationFinish={onAnimationFinish}
      />
    ),
    []
  );

  const onScroll = useCallback(
    async (event) => {
      const deltaY = event?.nativeEvent?.contentOffset?.y * -1;
      animatedRefreshRef.current.setNativeProps({
        height: isRefreshing ? 72 : deltaY,
      });
      const timeFromLastPull = new Date().getTime() - lastRefreshTime.current;
      if (isRefreshing) {
        lottieRef.current.play(20, 55);
      } else if (deltaY > 2 && timeFromLastPull > 1000) {
        const frame = (20 * Math.min(deltaY, 72)) / 72;
        lottieRef.current.play(frame, frame);
      } else if (deltaY < 2) {
        lottieRef.current.play(55, 100);
        let debounced_fun = _.debounce(
          function () {
            lottieRef.current.reset();
            animatedRefreshRef.current.setNativeProps({
              height: 0,
            });
          },
          500,
          {leading: true, trailing: true}
        );
        debounced_fun();
      }
      if (typeof props.onScrollAction === 'function') {
        props.onScrollAction(event);
      }
    },
    [animatedRefreshRef.current, lottieRef.current, isRefreshing]
  );

  if (!Util.Functions.IsIOS()) {
    return (
      <>
        <UrpayScrollView
          {...getTestId('UrpayScrollView.2f50221a-0131-4661-926a-0bcb89547d39')}
          onScroll={props.onScrollAction}
          {...props}
        />
      </>
    );
  } else
    return (
      <>
        <View
          {...getTestId('View.30fcf959-91b9-4c9c-91c3-12ca12af3417')}
          ref={animatedRefreshRef}
          style={{
            position: 'absolute',
            top: props.animationPositionTop ?? 100,
            left: 0,
            right: 0,
            height: 0,
            maxHeight: 100,
            zIndex: 111,
            flex: 1,
            overflow: 'hidden',
          }}>
          <View
            {...getTestId('View.61f2d5a5-381c-44f7-9cf2-5ff5f189a887')}
            style={{
              flex: 1,
              alignContent: 'center',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            {LoadingView}
          </View>
        </View>
        <UrpayScrollView
          {...getTestId('UrpayScrollView.fe6cdce4-5091-4710-846e-628dcedca930')}
          onScroll={onScroll}
          {...props}
        />
      </>
    );
};

export default ScreenWithRefresh;
