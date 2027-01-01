
import React from 'react';
import {useCallback} from 'react';
import ActivityIndicator from 'react-native/Libraries/Components/ActivityIndicator/ActivityIndicator';
import Button from 'src/components/ButtonV2';
import {SuccessScreenV2} from 'src/components/SuccessScreen';
import MarketplaceOrderResultCard from 'src/v2/features/marketplace/components/OrderResultCard';
import style from './styles';
import useController from './useController';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {useExtraLivesForEdiyaGame2025} from 'src/features/eidAlFitrGame2025/hooks/useEarnExtraLivesForEdiyaGame2025';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {MarketplaceProductType} from 'src/v2/features/marketplace/api/marketplace.types';
import {endGiftMode} from 'src/v2/features/marketplace/util';
import {useDispatch} from 'react-redux';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';

const MarketPlaceOrderResult = () => {
  const {onSuccessCompleted} = useExtraLivesForEdiyaGame2025(
    MarketPlaceRoutesList.MARKETPLACE_ORDER_RESULT
  );
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {
    loading,
    orderDetails,
    isGift,
    t,
    goBackToHome,
    viewOrderDetails,
    orderId,
  } = useController();

  const renderOrderItems = useCallback(() => {
    return orderDetails?.items?.map((orderItem, index) => {
      if (orderItem?.type === MarketplaceProductType.Simple) {
        return (
          <MarketplaceOrderResultCard
            
            key={index}
            orderDetails={orderItem}
            description={orderItem.shipment_number}
            showCopy={false}
            labelKey={'DigitalPro.Ship.Label'}
            showCodeContainer={false}
          />
        );
      }
      return orderItem?.vouchers_items?.map((voucher, voucherIndex) => {
        return (
          <MarketplaceOrderResultCard
            
            key={voucherIndex}
            orderDetails={orderItem}
            description={voucher.voucher_code}
            showCopy={true}
            labelKey={'Digitals.Details.Label1'}
            hasImage={voucher?.has_image}
            serialNumber={voucher?.serial_number}
            orderId={orderId}
          />
        );
      });
    });
  }, [orderDetails?.items, orderId]);
  return (
    <ScreenWithSuccess
      screenStyle={
        {
          // style: {paddingHorizontal: 0, paddingVertical: 0},
          // contentStyle: {paddingHorizontal: 0, paddingVertical: 0},
        }
      }
      titleLabel={{key: 'OrderPlaced.Title'}}
      messageLabel={{key: 'UrpayStore.Placed.Description'}}
      primaryButton={{
        label: {key: 'General.Done'},
        onPress: () => {
          goBackToHome();
          onSuccessCompleted();
          endGiftMode();
        },
      }}
      secondaryButton={{
        label: {key: 'OrderHistory.Button'},
        onPress: viewOrderDetails,
      }}
    />
  );
};
export default MarketPlaceOrderResult;
