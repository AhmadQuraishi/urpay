import React, { useCallback, useMemo } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { useNavigation, usePreventRemove } from '@react-navigation/native';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import AppContext from 'urpay/utils/AppContext';
import { useCtaActionLog } from 'src/v2/features/advertisements/hooks/useCtaActionLog';
import { useSuccessScreenAnalytics } from 'src/analytics/hooks/ useSuccessScreenAnalytics';
import { useJourneyName } from 'src/v2/hooks/useJourneyName';
import styles from './style';
import type { IScreenWithSuccessProps } from '.';

interface IUseControllerProps {
  primaryButton: IScreenWithSuccessProps['primaryButton'];
  style?: StyleProp<ViewStyle>;
  cardStyle?: StyleProp<ViewStyle>;
  screenStyle?: IScreenWithSuccessProps['screenStyle'];
  ignoreDidGoBackShit: boolean;
  screenName?: string;
}

export const useController = ({
  primaryButton,
  style,
  cardStyle,
  screenStyle,
  ignoreDidGoBackShit,
  screenName,
}: IUseControllerProps) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const navigation = useNavigation<any>();
  const journeyName = useJourneyName();
  const adScreenName = screenName || journeyName;
  useCtaActionLog(adScreenName);
  useSuccessScreenAnalytics(adScreenName);

  const didGoBackRef = React.useRef<boolean>(false);
  const isKid = AppContext.isKidMode();

  usePreventRemove(true, useCallback((e) => {
    try {
      if (didGoBackRef.current || ignoreDidGoBackShit) {
        navigation.dispatch(e.data.action);
      }
    } catch (error) { }
  }, [navigation]));

  const containerStyle = useMemo(
    () => [viewStyle.container, style, screenStyle?.style],
    [viewStyle.container, style, screenStyle?.style]
  );

  const successCardStyle = useMemo(
    () => [viewStyle.successCard, cardStyle],
    [viewStyle.successCard, cardStyle]
  );

  const handlePrimaryButtonPress = useCallback(() => {
    try {
      if (typeof primaryButton.onCustomPress === 'function') {
        didGoBackRef.current = true;
        primaryButton.onCustomPress();
      } else {
        if (!didGoBackRef.current) {
          didGoBackRef.current = true;
          navigation.popToTop();
          navigation.popToTop();
        }
      }
    } catch (error) {}
  }, [primaryButton, navigation]);

  return {
    viewStyle,
    adScreenName,
    adMarginSize: AppStylesV2.page_padding * 4,
    isKid,
    containerStyle,
    successCardStyle,
    handlePrimaryButtonPress,
  };
};
