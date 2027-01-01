import {Util} from 'src/util';
import Cell from 'src/features/appearance/components/cell/cell';
import {EntitlementWrapper} from 'src/components/entitlementWrapper';
import React, {useMemo} from 'react';
import {getStoredThemes} from 'src/Theme/util';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useNavigation} from '@react-navigation/native';

const PremiumUpgrade = () => {
  const navigation = useNavigation();

  const premiumTheme = useMemo(() => {
    const storedThemes = getStoredThemes() ?? [];
    return storedThemes?.find((item) => item.id === 'premium_light');
  }, []);

  const handlePremiumPress = () => {
    navigation.navigate(PrivateRoutes.CARDS.CARDS_DASHBOARD, {
      screen: PrivateRoutes.PREMIUM.PLANS,
    });
  };

  if (!premiumTheme) {
    return null;
  }

  return (
    <EntitlementWrapper
      pageKey={Util.Constants.ITEM_ENTITLEMENTS.PREMIUM_UPGRADE}>
      <Cell
        item={premiumTheme}
        index={0}
        onPress={handlePremiumPress}
        isSelected={false}
        isLocked
      />
    </EntitlementWrapper>
  );
};

export default PremiumUpgrade;
