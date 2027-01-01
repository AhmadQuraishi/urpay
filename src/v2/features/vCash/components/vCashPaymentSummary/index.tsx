import React, { useCallback } from 'react';
import { useNavigation } from '@react-navigation/core';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import Image from 'src/v2/components/atoms/media/image';
import Text from 'src/v2/components/atoms/text';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import View from 'src/v2/components/atoms/view';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import VCashPaymentSummaryRow from '../vCashPaymentSummaryRow';
import styles from './styles';

export interface VCashPaymentSummaryProps {
  totalAmount: number | string;
  vCashUsed: number | string;
  walletAmount: number | string;
}

const VCashPaymentSummary = ({
  totalAmount,
  vCashUsed,
  walletAmount,
}: VCashPaymentSummaryProps) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const navigation = useNavigation<any>();

  const openProgress = useCallback(() => {
    navigation.navigate(PrivateRoutes.V_CASH.ROOT, {
      screen: PrivateRoutes.V_CASH.DASHBOARD,
    });
  }, [navigation]);

  return (
    <Card style={viewStyle.card}>
      <View style={viewStyle.watermark}>
        <Image
          name="VCashRulesAvatar"
          width={90}
          height={94}
          resizeMode="cover"
        />
      </View>
      <Text
        label={{ key: 'neopVirtualMoney.Total.Description' }}
        textSize="M"
        weight="medium"
        align="center"
        color={AppStylesV2.content_paragraph}
      />
      <View style={viewStyle.summary}>
        <VCashPaymentSummaryRow
          labelKey="neopVirtualMoney.Total.Label1"
          mediaName="VCashTransfer"
          amount={totalAmount}
          amountColor={AppStylesV2.content_body}
        />
        <VCashPaymentSummaryRow
          labelKey="neopVirtualMoney.Total.Label2"
          mediaName="VCashRulesAvatar"
          mediaType="image"
          amount={vCashUsed}
          amountColor={AppStylesV2.content_positive}
        />
        <VCashPaymentSummaryRow
          labelKey="neopVirtualMoney.Total.Label3"
          mediaName="walletV2"
          amount={walletAmount}
          amountColor={AppStylesV2.content_body}
        />
      </View>
      {/*<TouchableOpacity*/}
      {/*  accessibilityRole="button"*/}
      {/*  onPress={openProgress}*/}
      {/*  style={viewStyle.progress}*/}
      {/*>*/}
      {/*  <Text*/}
      {/*    label={{ key: 'ViewProgress.Button' }}*/}
      {/*    textSize="S"*/}
      {/*    weight="medium"*/}
      {/*    color={AppStylesV2.content_action}*/}
      {/*  />*/}
      {/*  <View style={viewStyle.arrowContainer}>*/}
      {/*    <Icon*/}
      {/*      name="ArrowRight2"*/}
      {/*      width={7}*/}
      {/*      height={14}*/}
      {/*      fill={AppStylesV2.content_action}*/}
      {/*      style={viewStyle.arrow}*/}
      {/*    />*/}
      {/*  </View>*/}
      {/*</TouchableOpacity>*/}
    </Card>
  );
};

export default React.memo(VCashPaymentSummary);
