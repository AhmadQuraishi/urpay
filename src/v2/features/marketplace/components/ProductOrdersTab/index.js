// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './styles';
import DigitalProductOrdersCarousel from 'src/v2/features/marketplace/digital/components/DigitalProductOrdersCarousel';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/components/TextV2/TextV2';
import {useTranslation} from 'react-i18next';
import IconsV2 from 'src/components/IconsV2';
import Button from 'src/components/ButtonV2';
import {useTheme} from 'src/Theme/useTheme';
import {useNavigation} from '@react-navigation/core';
import MarketPlaceRoutesList from '../../routes/RoutesList';
const ProductOrdersTab: React$AbstractComponent<any, any> = React.forwardRef(
  (_, ref) => {
    const {t} = useTranslation();
    const styles = useStyle(style);
    const {AppStylesV2} = useTheme();
    const [orderItemsCount, setOrderItemsCount] = React.useState(0);
    const ordersCarouselRef = React.useRef(null);
    const navigation = useNavigation();
    React.useImperativeHandle(ref, () => ({
      refresh,
    }));
    const updateOrderItemsCount = React.useCallback((itemsCount: number) => {
      setOrderItemsCount(itemsCount);
    }, []);
    const refresh = React.useCallback(async () => {
      await Promise.all([ordersCarouselRef?.current?.refresh?.()]);
    }, []);
    const shouldHideGiftsSection = React.useMemo(
      () => orderItemsCount < 1,
      [orderItemsCount],
    );
    return (
      <View
        
        style={styles.content}>
        <DigitalProductOrdersCarousel
          
          index={_.index}
          onOrderItemsFetched={updateOrderItemsCount}
          ref={ordersCarouselRef}
        />
        <View
          
          style={[
            styles.pageHorizontalSpace,
            //mhd TODO uncomment this when gift section is ready
            // shouldHideGiftsSection && styles.hidden,
            // styles.hidden,
          ]}>
          <View
            
            style={styles.giftSection}>
            <View style={styles.giftSectionContent}>
              <Text
                
                size="16"
                color={AppStylesV2.neutrals_1000}>
                {t('GiftTyps.Store.Title')}
              </Text>
              <Text
                
                style={styles.mt5}
                size="10"
                color={AppStylesV2.neutrals_500}>
                {t('GiftTyps.Store.Description')}
              </Text>
              <Button
                
                label={t('GoToSendGifts.Button')}
                action={() =>
                  navigation.navigate(
                    MarketPlaceRoutesList.DIGITAL.GIFT_HISTORY,
                  )
                }
                type={'primary'}
                style={[styles.mt12, styles.alignStart]}
                size="small"
              />
            </View>
            <IconsV2
              
              name={'MarketplaceGiftIcon'}
              width={128}
              height={100}
            />
          </View>
        </View>
      </View>
    );
  },
);
export default ProductOrdersTab;
