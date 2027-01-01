import React, {useCallback, useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import SegmentControl from 'src/v2/components/molecules/segmentControl';
import Card from 'src/v2/components/atoms/card';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Tags from 'src/v2/components/atoms/tags';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import useController from './controller';
import type {GiftOrder} from './controller';
import styles from './styles';

const OrderHistory: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {
    fetchData,
    onTabChange,
    selectedIndex,
    tabs,
    version,
    getStatusTag,
    isOrderPressable,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'POP',
      headerLabel: {key: 'neopGlobalGifts.History.Header'},
      subTitleLabel: {key: 'neopGlobalGifts.History.Description'},
    }),
    []
  );

  const headerView = useMemo(
    () => (
      <SegmentControl
        chipsList={tabs}
        selectedIndex={selectedIndex}
        onSelectionChange={onTabChange}
        style={viewStyle.switcher}
      />
    ),
    [tabs, selectedIndex, onTabChange, viewStyle.switcher]
  );

  const renderItem = useCallback(
    (order: GiftOrder) => {
      const statusTag = getStatusTag(order.status);
      return (
        <Card
          style={viewStyle.card}
          onPress={isOrderPressable(order)}>
          <View style={[viewStyle.row, viewStyle.topRow]}>
            <View style={viewStyle.titles}>
              <Text
                label={order.receiver?.firstName ?? ''}
                textSize="M"
                weight="medium"
                color={AppStylesV2.content_body}
              />
              {!!order.orderDate && (
                <Text
                  label={order.orderDate}
                  textSize="XS"
                  weight="medium"
                  color={AppStylesV2.content_paragraph}
                />
              )}
            </View>
            <Tags
              type={statusTag.type}
              label={statusTag.label}
              size="XS"
              IconName={statusTag.icon}
              style={viewStyle.tag}
            />
          </View>
          <View style={viewStyle.row}>
            {order.product.amount > 0 ? (
              <AmountLabel
                amount={order.product.amount}
                currency={order.product.currency}
                amountSize="XL"
                currencySize="XL"
                decimalSize="M"
              />
            ) : (
              <View />
            )}
          </View>
        </Card>
      );
    },
    [viewStyle, AppStylesV2, getStatusTag, isOrderPressable]
  );

  return (
    <ScreenWithListView
      headerProps={headerProps}
      headerView={headerView}
      fetchData={fetchData}
      version={version}
      renderItem={renderItem}
      refreshable
    />
  );
};

export default React.memo(OrderHistory);
