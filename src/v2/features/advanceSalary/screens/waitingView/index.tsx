import React, {useMemo} from 'react';
import Lottie from 'src/v2/components/atoms/media/lottie';
import Screen from 'src/v2/components/templates/screens/screen';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/v2/components/atoms/text';
import AppContext from 'urpay/utils/AppContext';
import {Util} from 'urpay/utils';
import {LottieAnimationName} from 'src/v2/components/atoms/media/lottie/constants';

const WaitingView: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();

  useController();

  const isDark = useMemo(
    () => AppContext.get(Util.Constants.THEME.IS_DARK, true)?.isDark || false,
    []
  );

  const lottieName: LottieAnimationName = useMemo(
    () => (isDark ? 'PullToRefreshLight' : 'PullToRefreshDark'),
    [isDark]
  );

  return (
    <Screen
      headerProps={{
        headerLabel: {key: 'AdvanceSalary.Header'},
        closeIndicator: 'POP',
      }}
      contentStyle={viewStyle.container}>
      <Lottie
        name={lottieName}
        style={viewStyle.lottie}
        resizeMode={'contain'}
        loop
        autoPlay
      />
      <Text
        label={{key: 'Emkan.AdvSal.Hint1'}}
        textSize="M"
        weight="light"
        align="center"
        color={AppStylesV2.content_paragraph}
      />
    </Screen>
  );
};

export default React.memo(WaitingView);
