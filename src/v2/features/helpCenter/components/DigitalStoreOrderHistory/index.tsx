import React, {useCallback, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {DigitalOrderHistory} from 'src/v2/features/marketplace/api/marketplace.types';
import DigitalStoreOrderCard from '../DigitalStoreOrderCard';
import View from 'src/v2/components/atoms/view';
import {getScreenHight} from 'urpay/utils/dimensionsUtil';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import Title from 'src/v2/components/atoms/title';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {Action} from 'src/v2/components/molecules/screenHeader';
import {useStyle} from 'src/Theme/useStyle';
import useController from './controller';
import styles from './styles';

export interface DigitalStoreOrderHistoryProps {
  title?: string;
  listHeaderTitle?: string;
  onOrderSelected?: (order: DigitalOrderHistory) => void;
  onCancelPress?: () => void;
}

const DigitalStoreOrderHistory: React.FC<DigitalStoreOrderHistoryProps> = ({
  title,
  listHeaderTitle,
  onOrderSelected,
  onCancelPress,
}) => {
  const {t} = useTranslation();
  const viewStyles = useStyle(styles);
  const {getOrders} = useController();


  const renderItem = useCallback(
    (item: DigitalOrderHistory) => (
      <DigitalStoreOrderCard order={item} onSelected={onOrderSelected} />
    ),
    [onOrderSelected]
  );

  const headerView = useMemo(() => {
    if (!listHeaderTitle) {
      return null;
    }
    return (
      <View style={viewStyles.headerContainer}>
        <PageSpace size={24} />
        <Title label={listHeaderTitle} textSize="L" />
        <PageSpace size={24} />
      </View>
    );
  }, [listHeaderTitle, viewStyles.headerContainer]);

  return (
    <ScreenWithListView
      headerProps={{
        
        closeIndicator: 'POP',
        headerLabel: title || t('neopStore.History.Header'),
      }}
      headerView={headerView}
      footerView={<View style={{height: getScreenHight(5)}} />}
      renderItem={renderItem}
      version="0"
      fetchData={getOrders}
      refreshable
      pageCount={10}
    />
  );
};

export default DigitalStoreOrderHistory;