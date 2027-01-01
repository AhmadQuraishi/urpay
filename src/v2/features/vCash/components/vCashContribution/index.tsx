import React, { useCallback } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Card from 'src/v2/components/atoms/card';
import Image from 'src/v2/components/atoms/media/image';
import Switch from 'src/v2/components/atoms/switch';
import Text from 'src/v2/components/atoms/text';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import View from 'src/v2/components/atoms/view';
import Loader from 'src/v2/components/atoms/loader';
import VCashUtils from '../../utils';
import { VCashServiceIDType } from '../../types';
import { useJourneyService } from '../../hooks/useJourneyService';
import styles from './styles';

export interface VCashContributionProps {
  feature: VCashServiceIDType;
  value: boolean;
  onValueChange: (value: boolean, amount: number) => void;
  disabled?: boolean;
  mtoId?: string;
}

const VCashContributionContent = ({
  feature,
  value,
  onValueChange,
  disabled = false,
}: VCashContributionProps) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const { data, service, loading, errorProps } = useJourneyService(feature);
  const totalBalance = data?.totalBalance;
  // A zero balance has nothing to apply; switching off stays possible.
  const controlDisabled =
    disabled ||
    loading ||
    !!errorProps ||
    !service ||
    totalBalance === undefined ||
    (totalBalance <= 0 && !value);

  const toggle = useCallback(() => {
    if (!controlDisabled && totalBalance !== undefined) {
      onValueChange(!value, totalBalance);
    }
  }, [controlDisabled, onValueChange, totalBalance, value]);

  if (errorProps) {
    return null;
  }

  if (loading) {
    return (
      <Card style={viewStyle.card}>
        <Loader />
      </Card>
    );
  }

  return (
    <TouchableOpacity disabled={controlDisabled} onPress={toggle}>
      <Card style={viewStyle.card}>
        <Image
          name="VCashRulesAvatar"
          width={36}
          height={36}
          resizeMode="cover"
        />
        <View style={viewStyle.content}>
          <Text
            label={{ key: 'UseVCash.Toggle' }}
            textSize="S"
            weight="medium"
            lineHeight={16}
          />
          <View style={viewStyle.balance}>
            <Text
              label={{key: 'UseVCash.Balance'}}
              textSize="XS"
              lineHeight={14}
              color={AppStylesV2.content_paragraph}
            />
            {totalBalance !== undefined && (
              <AmountLabel
                amount={totalBalance}
                amountSize="S"
                currencySize="S"
                decimalSize="S"
                textColor={AppStylesV2.content_body}
              />
            )}
          </View>
        </View>
        <TouchableOpacity
          pointerEvents="none"
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        >
          <Switch
            value={value}
            onValueChange={toggle}
            disabled={controlDisabled}
            size="medium"
            style={viewStyle.switch}
          />
        </TouchableOpacity>
      </Card>
    </TouchableOpacity>
  );
};

const VCashContribution = (props: VCashContributionProps) => {
  if (!VCashUtils.IsServiceEnabled(props.feature, props.mtoId)) {
    return null;
  }

  return <VCashContributionContent {...props} />;
};

export default React.memo(VCashContribution);
