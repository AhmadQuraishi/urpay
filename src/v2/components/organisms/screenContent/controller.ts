import _ from 'lodash';
import { Platform } from 'react-native';
import { useCallback, useMemo, useRef, useEffect, useState } from 'react';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';

interface IUseControllerProps {
  headerRef?: React.RefObject<any>;
  searchRef?: React.RefObject<any>;
  filterRef?: React.RefObject<any>;
  headerHeight?: number;
  searchHeight?: number;
  filterHeight?: number;
  isRefresh?: boolean;
  onRefresh?: () => void;
}

const useController = ({
  headerRef,
  searchRef,
  filterRef,
  headerHeight = 0,
  searchHeight = 0,
  filterHeight = 0,
  isRefresh = false,
  onRefresh,
}: IUseControllerProps) => {
  const animatedRefreshRef = useRef<any>();
  const isRefreshRef = useRef<boolean>(false);
  const lastRefreshTime = useRef<number>(new Date().getTime());
  const lottieRef = useRef<any>();
  const refreshTriggeredRef = useRef(false);
  // const [animatedHeight, setAnimatedHeight] = useState(0);



  useEffect(() => {
    isRefreshRef.current = isRefresh;
    if (Platform.OS === 'android') return;
    if (!isRefresh) {
      refreshTriggeredRef.current = false;
      lastRefreshTime.current = new Date().getTime();
      animatedRefreshRef.current?.setNativeProps({ height: 0 });
      // setAnimatedHeight(0)
      lottieRef.current?.reset();
    }else{
      lottieRef.current.play(20, 55);
    }
  }, [isRefresh]);

  const onAnimationFinish = useCallback((isCancelled) => {
    if (isRefreshRef.current && !isCancelled) {
      lottieRef.current.play(30, 55);
    }
  }, []);

  const onScroll = useCallback(
    async (event) => {
      // Android uses the native RefreshControl; the custom loader is iOS-only
      if (Platform.OS === 'android' || isRefresh) return;
      const deltaY = event?.nativeEvent?.contentOffset?.y * -1;
      animatedRefreshRef.current?.setNativeProps({ height: deltaY });
      const timeFromLastPull = new Date().getTime() - lastRefreshTime.current;
      if (isRefresh) {
        lottieRef.current.play(20, 55);
      } else if (deltaY > 2 && deltaY <= 72 && timeFromLastPull > 1000) {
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
          { leading: true, trailing: true }
        );
        debounced_fun();
      }

      if (deltaY > getScreenHight(15) && timeFromLastPull > 1000) {
        onRefresh && onRefresh();
      }
      // if (typeof props.onScrollAction === 'function') {
      //   props.onScrollAction(event);
      // }

    },
    [
      headerRef,
      searchRef,
      filterRef,
      headerHeight,
      searchHeight,
      filterHeight,
      isRefresh,
      animatedRefreshRef.current,
      lottieRef.current,
    ]
  );

  return {
    animatedRefreshRef,
    lottieRef,
    // animatedHeight,
    onAnimationFinish,
    onScroll,
  };
};

export default useController;
