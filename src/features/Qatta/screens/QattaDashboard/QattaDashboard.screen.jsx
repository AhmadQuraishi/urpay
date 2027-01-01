// @flow
import React, { useCallback, useState } from 'react';
import type { Node } from 'react';
import PageContainer from 'src/components/PageContainer';
import { styles } from './qattaDashboard.style';
import { useTranslation } from 'react-i18next';
import { CurvedView } from 'src/components/summaryWrapper';
import { PageSpace } from 'urpay/components';
import { View, I18nManager } from 'react-native';
import { AppHeader } from 'src/components/AppHeaderV2';
import { SwitcherTabs } from 'src/components/TabsV2/switcherTabs';
import { useNavigation, useRoute } from '@react-navigation/core';
import { SingleQattaDashboard, GroupsQattaDashboard } from '../../components';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

type Props = {};

const QattaDashboardScreen = ({}: Props): Node => {
  const { t } = useTranslation();
  const [isSingleQattaDashboard, setIsSingleQattaDashboard] = useState(true); // to switch between single and Group of gatta dashboard
  const navigation = useNavigation();
  const { params } = useRoute();
  const _style = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const _onSwitchBoard = useCallback((index: number) => {
    // to switch between single and Group of gatta dashboard
    setIsSingleQattaDashboard(!index);
  }, []);

  const _onGoback = useCallback(() => {
    params?.fromNotification
      ? navigation.navigate('dashboard')
      : navigation.goBack();
  }, [params?.fromNotification]);

  return (
    <PageContainer
      withPadding={false}
      withScroll={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}
      style={_style.container}
    >
      <CurvedView>
        <AppHeader
          leftIcon={{
            icon: 'ArrowLeft',
            action: _onGoback,
          }}
          headerText={t('QattaNeUi.UnpaidQuick.Header')}
          type="ACTION"
        />
        <PageSpace size={10} />
        <View style={_style.switcherTabs}>
          <SwitcherTabs
            activeTab={isSingleQattaDashboard ? 0 : 1}
            items={[t('SingleQatta.Tab'), t('GroupQatta.Tab')]}
            onPress={_onSwitchBoard}
            theme="dark"
          />
        </View>
      </CurvedView>

      {isSingleQattaDashboard ? (
        <SingleQattaDashboard />
      ) : (
        <GroupsQattaDashboard />
      )}
    </PageContainer>
  );
};

export { QattaDashboardScreen };
