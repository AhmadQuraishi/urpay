import {useNavigation, useRoute} from '@react-navigation/core';
import React, {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import Button from 'src/components/ButtonV2';
import HelpAndSupportModal from 'src/features/helpCenter&Support/components/helpAndSupportModal';
import MarketPlaceOrderDetails from 'src/features/marketplace/screens/orderDetails';
import getTestId from 'urpay/utils/getTestId';
import {HELP_CENTER_ROUTES} from '../../../constants';

function DigitalStoreItemSelection(props) {
  const navigation = useNavigation();
  const {t} = useTranslation();
  const route = useRoute();

  const modalRef = React.useRef();

  const {selectedOrder, classificationCode = ''} = route.params ?? {};
  const [selectedItems, setSelectedItems] = React.useState([]);

  const backAfterCheck = () => {
    navigation.popToTop();
    modalRef.current.close();
  };

  const handleItemSelection = React.useCallback((item) => {
    const itemId = item.item_id;
    setSelectedItems((prev) => {
      const exists = prev.find((i) => i.item_id === itemId);
      if (exists) {
        return [];
      } else {
        return [item];
      }
    });
  }, []);

  const handleProceedToSuccess = React.useCallback(() => {
    // Transform selectedItems to a single object with order data
    const selectedItem = selectedItems[0];
    const transformedItem = {
      created_at: selectedOrder?.created_at,
      order_id: selectedOrder?.increment_id || selectedOrder?.entity_id,
      name: selectedItem?.name,
      product_id: selectedItem?.product_id,
      price: selectedItem?.original_price || selectedItem?.price,
    };

    // Navigate to create ticket screen with selected order and items
    navigation.navigate(HELP_CENTER_ROUTES.createTicket, {
      digitalStoreOrderAttributes: transformedItem,
      classificationCode,
    });
  }, [selectedItems, navigation, selectedOrder, classificationCode]);



  const memoizedMarketPlaceProps = useMemo(
    () => ({
      isHelpCenterRoute: true,
      customHeaderTitle: t('HelpSupport.NewTick.Header'),
      customListHeaderTitle: t('UrpayStore.Return.Section'),
      customListHeaderStyle: {marginHorizontal: 24},
      selectedOrder,
      selectedItems,
      onItemsSelected: handleItemSelection,
      onCancelPress: () => modalRef.current?.open(),
    }),
    [selectedOrder, selectedItems, handleItemSelection, t]
  );

  return (
    <>
      {
        <MarketPlaceOrderDetails
          {...getTestId('MarketPlaceOrderDetails.step2')}
          {...memoizedMarketPlaceProps}
          renderFooter={() => (
            <View style={styles.buttonContainer}>
              <Button
                label={t('Support.Next', 'Next')}
                action={handleProceedToSuccess}
                disabled={selectedItems.length === 0}
              />
            </View>
          )}
        />
      }
      <HelpAndSupportModal
        {...getTestId('HelpAndSupportModal.item-selection')}
        ref={modalRef}
        icon={'infoCircleRed'}
        title={t('Help.Exit.Title')}
        desc={t('Help.Exit.Description')}
        firstButton={{
          action: () => modalRef.current?.close(),
          type: 'secondary',
          label: t('NoThanks.Button'),
        }}
        secondButton={{
          action: backAfterCheck,
          type: 'primary',
          label: t('ExitPage.Button'),
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  buttonContainer: {
    padding: 16,
  },
});

export default DigitalStoreItemSelection;
