import getTestId from 'src/util/getTestId';
import {View} from 'react-native';
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {useTranslation} from 'react-i18next';
import {MultiStepFlowContext} from 'src/components';
import {Tabs} from 'src/components/TabsV2/tabs';
import {useSelector} from 'react-redux';
import {getUserTierCode} from 'src/redux/redux.selectors';
import {Util} from 'src/util';

export default () => {
  const tierCode = useSelector(getUserTierCode);
  const isVisitor = tierCode === Util.Constants.TIER_CODES.VISITOR;

  const multiStepContext = useContext<any>(MultiStepFlowContext);
  const {t} = useTranslation();
  const TAGS = useRef([t('BenfContacts.Tab1'), t('BenfContacts.Tab2')]);
  const [selectedTab, setSelectedTab] = useState(
    multiStepContext?.values?.toMySelf || isVisitor ? 1 : 0
  );

  const onPress = useCallback(
    (index: number) => {
      setSelectedTab(index);
      multiStepContext?.setValues({
        toMySelf: index === 1,
      });
    },
    [multiStepContext]
  );

  useEffect(() => {
    if (isVisitor) {
      multiStepContext?.setValues({
        toMySelf: true,
      });
    }
  }, []);

  return (
    <View>
      <Tabs
        {...getTestId('Tabs.229480e7-2258-47cf-b107-b9745bbfa7f3')}
        style={{marginTop: 8, paddingBottom: 0}}
        activeTab={selectedTab}
        onPress={onPress}
        items={TAGS.current.map((v, i) => ({
          text: v,
          disabled: isVisitor && i === 0,
        }))}
      />
    </View>
  );
};
