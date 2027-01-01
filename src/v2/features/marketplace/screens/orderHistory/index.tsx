import React, {useMemo} from 'react';
import OrderCard from 'src/v2/features/marketplace/digital/components/OrderCard';
import useController from './useController';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import useHeaderActions from 'src/v2/features/marketplace/hooks/useHeaderActions';
import View from 'src/v2/components/atoms/view';
import {getScreenHight} from 'urpay/utils/dimensionsUtil';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import {DigitalOrderHistory} from 'src/v2/features/marketplace/api/marketplace.types';
import {getIsPhysicalEnabled} from 'src/v2/features/marketplace/util';

const MarketPlacePastOrders = () => {
  const {t, getOrders, setActiveTab, activeTab, tabs} = useController();
  const {rightActions} = useHeaderActions(['wishlist', 'cart']);
  const renderItem = React.useCallback((item: DigitalOrderHistory) => {
    return <OrderCard order={item} />;
  }, []);
  const HeaderView = useMemo(() => {
    if (!getIsPhysicalEnabled()) {
      return null;
    }
    return (
      <View style={{flex: 1}}>
        <PageSpace size={24} />
        <ChoiceBar<number>
          chipsList={tabs}
          initialIndex={activeTab}
          onPress={(index: number) => {
            setActiveTab(index);
          }}
          variant="segment"
        />
        <PageSpace size={24} />
      </View>
    );
  }, [activeTab]);
  return (
    <ScreenWithListView
      headerProps={{
        rightActions: rightActions,
        closeIndicator: 'POP',
        subTitleLabel: t('neopStore.History.Description'),
        headerLabel: t('neopStore.History.Header'),
      }}
      headerView={HeaderView}
      footerView={<View style={{height: getScreenHight(5)}} />}
      renderItem={renderItem}
      version={String(activeTab)}
      fetchData={getOrders}
      refreshable
      pageCount={10}
    />
  );
};

export default MarketPlacePastOrders;
