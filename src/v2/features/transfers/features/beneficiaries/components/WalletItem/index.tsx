/**
 * Wallet Item Component
 *
 * Displays a single wallet card with country flag, wallet name, and image.
 * Uses v2 components for consistency.
 */

import React, {useMemo, useCallback} from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import Card from 'src/v2/components/atoms/card';
import Avatar from 'src/v2/components/atoms/avatar';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import languageUtil from 'urpay/utils/languageUtil';
import styles from './styles';
import {IWallet} from '../../types';

export interface IWalletItemProps {
  walletItem: IWallet;
  onSelect: (wallet: IWallet) => void;
  style?: StyleProp<ViewStyle>;
}

const WalletItem: React.FC<IWalletItemProps> = ({
  walletItem,
  onSelect,
  style: customStyle,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const hasImage = !!walletItem.imageURL;
  const walletName = walletItem?.walletName || '';

  const walletDisplayName = useMemo(
    () =>
      languageUtil.translate({
        ar: walletItem.walletDisplayNameAr,
        en: walletItem.walletDisplayNameEn,
      }),
    [walletItem.walletDisplayNameAr, walletItem.walletDisplayNameEn]
  );

  const countryName = useMemo(
    () =>
      languageUtil.GetCountryValue(
        walletItem.countryIso3Code,
        walletItem.countryIso3Code
      ) ||
      walletItem.countryIso3Code ||
      '',
    [walletItem.countryIso3Code]
  );

  const handlePress = useCallback(() => {
    onSelect(walletItem);
  }, [onSelect, walletItem]);

  return (
    <View style={[viewStyle.itemContainer, customStyle]}>
      <Card
        onPress={handlePress}
        style={viewStyle.card}
        analyticsLabel={walletItem.walletName}>
        <View style={viewStyle.content}>
          <Avatar
            imageName={hasImage ? walletItem.imageURL : undefined}
            text={hasImage ? undefined : walletName}
            size="small"
            backgroundColor={AppStylesV2.neutrals_100}
            badgeCountryCode={walletItem.countryIso3Code || undefined}
          />
          <View style={viewStyle.textContainer}>
            <Text
              label={walletDisplayName}
              textSize="M"
              weight="medium"
              align="start"
              style={viewStyle.walletName}
            />
            <Text
              label={countryName}
              textSize="S"
              weight="regular"
              align="start"
              color={AppStylesV2.content_paragraph}
              style={viewStyle.countryName}
            />
          </View>
        </View>
      </Card>
    </View>
  );
};

// Memoize with custom comparison function to prevent unnecessary re-renders
export default React.memo(WalletItem, (prevProps, nextProps) => {
  // Only re-render if wallet item data changes or onSelect reference changes
  const prev = prevProps.walletItem;
  const next = nextProps.walletItem;

  return (
    prev?.id === next?.id &&
    prev?.walletName === next?.walletName &&
    prev?.imageURL === next?.imageURL &&
    prev?.walletDisplayNameEn === next?.walletDisplayNameEn &&
    prev?.walletDisplayNameAr === next?.walletDisplayNameAr &&
    prev?.countryIso3Code === next?.countryIso3Code &&
    prevProps.onSelect === nextProps.onSelect &&
    prevProps.style === nextProps.style
  );
});
