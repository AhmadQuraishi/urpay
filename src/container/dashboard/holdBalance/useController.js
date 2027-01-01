//@flow
import React, {useState} from 'react';
import {useCallback} from 'react';
import {Util} from 'src/util';
import {useTranslation} from 'react-i18next';

//$FlowFixMe
export const useController = () => {
  const [activeTab, setActiveTab] = useState(0);

  const {t} = useTranslation();

  const options = React.useMemo(() => {
    return [t('OutGoing.Tab'), t('Incomig.Tab')];
  }, [t]);

  const onTabPress = useCallback((tab: number) => {
    setActiveTab(tab);
    Util.Functions.LayoutAnimation('easeInEaseOut');
  }, []);

  return {
    activeTab,
    options,
    onTabPress,
  };
};
