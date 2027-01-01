import React from 'react';
import {useMemo} from 'react';
import {View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {PremiumStackParamList} from 'src/v2/features/premium/routes/types';
import PremiumHeader from './components/premiumHeader';
import BenefitSection from './components/benefitSection';
import {Util} from 'src/util';
import {RouteProp, useRoute} from '@react-navigation/native';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

type Props = NativeStackScreenProps<PremiumStackParamList, 'PremiumBenefits'>;

const PremiumBenefits: React.FC<Props> = () => {
  const navigation = useNavigation();
  const styles = useStyle(style);
  const route = useRoute<RouteProp<PremiumStackParamList, 'PremiumBenefits'>>();

  const {minAmount} = route.params || {};

  const benefits = useMemo(() => {
    return Util.RemoteConfig.getPremiumConfigV2().benefits || [];
  }, []);

  const screenStyle = React.useMemo(
    () => ({
      style: styles.screen,
    }),
    [styles.screen]
  );

  const headerProps = React.useMemo<any>(
    () => ({
      type: 'action',
      closeIndicator: 'BOTH',
    }),
    []
  );

  const footerProps = React.useMemo<any>(
    () => ({
      style: styles.footer,
      primaryButton: {
        label: {
          key: 'GoPremium.Button',
        },
        onPress: () => navigation.navigate(PrivateRoutes.PREMIUM.PLANS),
      },
    }),
    [styles.footer, navigation]
  );

  return (
    <ScreenWithScroll
      refreshable={false}
      isRefresh={false}
      screenStyle={screenStyle}
      style={styles.contentContainer}
      headerProps={headerProps}
      footerProps={footerProps}>
      <PremiumHeader amount={minAmount} />
      <View style={styles.benefitsContainer}>
        {benefits.map((item, index) => (
          <BenefitSection key={index} item={item} />
        ))}
      </View>
    </ScreenWithScroll>
  );
};

export default PremiumBenefits;
