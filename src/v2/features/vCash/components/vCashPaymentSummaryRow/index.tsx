import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Icon from 'src/v2/components/atoms/media/icon';
import Image from 'src/v2/components/atoms/media/image';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import styles from './styles';

export interface VCashPaymentSummaryRowProps {
  labelKey: string;
  amount: number | string;
  amountColor: string;
  mediaName: string;
  mediaType?: 'icon' | 'image';
}

const VCashPaymentSummaryRow = ({
  labelKey,
  amount,
  amountColor,
  mediaName,
  mediaType = 'icon',
}: VCashPaymentSummaryRowProps) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  return (
    <View style={viewStyle.row}>
      <View style={viewStyle.labelContainer}>
        {mediaType === 'image' ? (
          <Image name={mediaName} width={20} height={20} resizeMode="cover" />
        ) : (
          <Icon
            name={mediaName}
            width={18}
            height={18}
            fill={AppStylesV2.content_paragraph}
          />
        )}
        <Text
          label={{ key: labelKey }}
          textSize="XS"
          weight="medium"
          color={AppStylesV2.content_paragraph}
          style={viewStyle.label}
        />
      </View>
      <AmountLabel
        amount={amount}
        amountSize="S"
        currencySize="S"
        decimalSize="XS"
        textColor={amountColor}
        enableInputMode
      />
    </View>
  );
};

export default React.memo(VCashPaymentSummaryRow);
