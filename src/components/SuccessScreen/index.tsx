// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import Banner from './components/Banner';
import Content from './components/Content';
import Actions from './components/Actions';
import ScreenWrapper from './components/ScreenWrapper';
import {StyleSheet, TextStyle, View, ViewStyle} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {useCtaActionLog} from 'src/features/Advertisements/hooks/useCtaActionLog';
import {useSuccessScreenAnalytics} from 'src/analytics/hooks/ useSuccessScreenAnalytics';
import {ReactElement} from 'react';

type Props = {
  animation: string;
  title: string;
  titleSize: 32 | 42;
  subTitle: string;
  description:
    | {
        text: string;
        highlightMiddleText?: boolean;
        highlightedText?: string;
        text2?: string;
        highlightedTextSize?: number;
      }
    | string;
  description2: {text: string; action: () => void; icon: string};
  amount: string;
  currency?: string;
  btn: {label: string; action: any; loading?: boolean};
  secondaryButton: {label: string; action: any};
  icons: Array<{name: string; action: any}>;
  children: any;
  subTitleCardsSuccess: any;
  headerIcon?: {icon: string; action: any};
  withBanner?: boolean;
  adDetails?: any;
  screenName?: string;
  titleStyles?: TextStyle;
  descriptionStyles?: ViewStyle;
  lottieStyle?: ViewStyle;
  customActionView?: ReactElement;
};

export const SuccessScreenV2 = (props: Props) => {
  const [success, setSuccess] = React.useState(true);
  useCtaActionLog(props?.screenName);
  useSuccessScreenAnalytics(props?.screenName);
  return (
    <View style={style.root}>
      <ScreenWrapper
        {...getTestId('ScreenWrapper.ffd58075-67c0-4d70-8a17-082f68613a35')}>
      <ScrollView
        {...getTestId('ScrollView.06635c9f-7bf7-423c-839e-e742c3d9c4d2')}
        style={style.scrollStyle}
        contentContainerStyle={style.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}>
        <View
          {...getTestId('View.bfe62741-3108-4a79-ad70-e35af517b560')}
          style={style.container}>
          <Content
            {...getTestId('Content.db053889-f3d0-42f4-809a-68e4319f39a4')}
            {...props}
            success={success}
            setSuccess={setSuccess}
          />
          <Banner
            {...getTestId('Banner.0476316b-4831-4317-b201-5692c75f56b4')}
            {...props}
            success={success}
            setSuccess={setSuccess}
          />
        </View>
      </ScrollView>
      <Actions
        {...getTestId('Actions.9c372314-956f-49ad-a978-7de8d0dca9db')}
        {...props}
      />
      </ScreenWrapper>
    </View>
  );
};

const style = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  scrollStyle: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    gap: 16,
  },
});
