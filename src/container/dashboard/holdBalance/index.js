//@flow
import * as React from 'react';
import { useTranslation } from 'react-i18next';

import { AppHeader } from 'src/components/AppHeaderV2';

import { SwitcherTabs } from 'src/components/TabsV2/switcherTabs';
import { useState } from 'react';
import { SummeryPageWrapper } from 'src/components/summaryWrapper';
import { useStyle } from 'src/Theme/useStyle';
import style from './styles';
import { View } from 'react-native';
import { OutgoingHoldBalance, IncomingHold, OutgoingHold } from './components';
import { useController } from './useController';

type Props = {
  route: Object,
  navigation: Object,
};

const HoldBalance = ({ navigation }: Props): React.Node => {
  const [dueBalance, setDueBalance] = useState(0);

  const { t } = useTranslation();
  const styles = useStyle(style);

  const { activeTab, options, onTabPress } = useController();

  return (
    <SummeryPageWrapper isScrollable={false}>
      <View style={styles.topContainer}>
        <AppHeader
          type={'ACTION'}
          headerText={t('TransList.DueAmounts.Header')}
          leftIcon={{ icon: 'ArrowLeft', action: navigation.goBack }}
        />
        <SwitcherTabs
          theme={'dark'}
          activeTab={activeTab}
          items={options}
          onPress={onTabPress}
          style={styles.tabs}
        />
        {activeTab === 0 && <OutgoingHoldBalance dueBalance={dueBalance} />}
      </View>
      <View style={styles.bottomContainer}>
        {activeTab === 0 ? (
          <OutgoingHold onSetBalance={setDueBalance} />
        ) : (
          <IncomingHold />
        )}
      </View>
    </SummeryPageWrapper>
  );
};

export default HoldBalance;
