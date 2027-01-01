import React from 'react';
import {Image, View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import Avatar from 'src/v2/components/atoms/avatar';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import useRewardDetailsController from './useController';
import rewardStyles from './styles';

const RewardDetails: React.FC = () => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(rewardStyles);

  const {
    rewardAmount,
    isDigital,
    sentDate,
    voucherCode,
    voucherImage,
    goBack,
    copyVoucherCode,
  } = useRewardDetailsController();

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neopFamilyWallet.RewardDet.Header'},
        closeIndicator: 'POP',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'Done.Button'},
          onPress: goBack,
        },
      }}>
      {/* Voucher Image (digital only) */}
      {isDigital && voucherImage && (
        <Image
          source={{uri: voucherImage}}
          style={viewStyle.voucherImage}
          resizeMode="cover"
        />
      )}

      <Card style={viewStyle.section}>
        {/* Reward amount row */}
        <View style={viewStyle.rewardRow}>
          <Avatar imageName="kidTrophy" size="small" />
          <View style={viewStyle.rewardInfo}>
            <Text
              label={{key: 'neopFamilyWallet.RewardDet.Label1'}}
              textSize="XS"
              color={AppStylesV2.content_paragraph}
            />
            <AmountLabel
              amount={rewardAmount}
              amountSize="M"
              currencySize="S"
              decimalSize="XS"
            />
          </View>
        </View>

        {/* Voucher code (digital only) */}
        {isDigital && voucherCode && (
          <>
            <View style={viewStyle.divider} />
            <Text
              label={{key: 'neopFamilyWallet.RewardDetails.VoucherCode'}}
              textSize="XXS"
              color={AppStylesV2.content_paragraph}
              style={viewStyle.voucherLabel}
            />
            <View style={viewStyle.voucherRow}>
              <Text
                label={voucherCode}
                textSize="M"
                weight="bold"
              />
              <TouchableOpacity onPress={copyVoucherCode}>
                <Icon
                  name="Copy"
                  width={20}
                  height={20}
                  fill={AppStylesV2.content_action}
                />
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* Sent / Received date */}
        {sentDate && (
          <>
            <View style={viewStyle.divider} />
            <View style={viewStyle.dateRow}>
              <Text
                label={{
                  key: isDigital
                    ? 'neopFamilyWallet.RewardDetails.SentOn'
                    : 'neopFamilyWallet.RewardDet.Label5',
                }}
                textSize="XS"
                color={AppStylesV2.content_paragraph}
              />
              <Text
                label={sentDate}
                textSize="XS"
                weight="bold"
              />
            </View>
          </>
        )}
      </Card>
    </ScreenWithScroll>
  );
};

export default RewardDetails;
