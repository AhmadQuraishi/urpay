import React, {useMemo, useCallback} from 'react';
import {View, StyleSheet} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {Offer} from '../../types';
import {extractPromoCode} from '../../utils/functions';
import {dateFormatter} from 'src/util/dateUtil';
import CellView from 'src/v2/components/molecules/cellView';
import Text from 'src/v2/components/atoms/text';
import {useTheme} from 'src/Theme/useTheme';
import {useTranslation} from 'react-i18next';
import Clipboard from '@react-native-clipboard/clipboard';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';

interface OfferCardProps {
  offer: Offer;
  onPress: () => void;
  index?: number;
}

const OfferCard: React.FC<OfferCardProps> = ({offer, onPress}) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const date = dateFormatter(offer.to);

  // Extract promo code from howToRedeem text or use promoCode field if available
  const promoCode = useMemo(() => {
    return offer.promoCode || extractPromoCode(offer.howToRedeem);
  }, [offer.promoCode, offer.howToRedeem]);

  const handleCopyPromoCode = useCallback((e: any) => {
    e?.stopPropagation?.();
    if (promoCode) {
      Clipboard.setString(promoCode);
      dispatch(SetToast(t('offers.messages.2'), 'success'));
    }
  }, [promoCode, dispatch, t]);

  // Memoize styles
  const avatarStyle = useMemo(() => ({
    width: 44,
    height: 44,
    borderRadius: 22,
  }), []);

  const cellViewStyle = useMemo(() => ({
    backgroundColor: AppStylesV2.background_light,
    padding: 16,
  }), [AppStylesV2.background_light]);

  const contentStyle = useMemo(() => ({flex: 1}), []);

  // Custom promo code row
  const renderPromoCodeRow = useMemo(() => {
    if (!promoCode) return null;

    return (
      <View style={styles.promoCodeRow}>
        <Text
          label={promoCode}
          textSize="XXS"
          weight="medium"
          color={AppStylesV2.content_paragraph}
        />
        <Text
          label=" • "
          textSize="XXS"
          color={AppStylesV2.content_paragraph}
        />
        <TouchableOpacity onPress={handleCopyPromoCode}>
          <Text
            label={t('CopyCode.Button')}
            textSize="XXS"
            color={AppStylesV2.content_action_light}
          />
        </TouchableOpacity>
      </View>
    );
  }, [promoCode, AppStylesV2.content_paragraph, AppStylesV2.content_action_light, t, handleCopyPromoCode]);

  return (
    <View style={styles.container}>
      <CellView
        id={offer.id}
        onPress={onPress}
        avatar={{
          imageName: offer.logoUrl,
          size: 'small',
          backgroundColor: 'transparent',
          style: avatarStyle,
        }}
        title={`${offer.shortDescription} • ${offer.merchantName}`}
        subtitleCustomComponent={renderPromoCodeRow}
        subtitle={`${t('offers.validTo')} ${date}`}
        cellViewStyle={cellViewStyle}
        contentStyle={contentStyle}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // marginBottom: 16,
  },
  promoCodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    // marginVertical: 2,
  },
});

export default React.memo(OfferCard);

