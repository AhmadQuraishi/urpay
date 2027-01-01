import React, { useCallback, useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Icon from 'src/v2/components/atoms/media/icon';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import ProgressBar from 'src/v2/components/atoms/progressBar';
import VCashAvatar from '../vCashAvatar';
import type { VCashServiceIDType, VCashServiceProgress } from '../../types';
import styles from './styles';
import VCashUtils from '../../utils';

interface ServiceProgressProps {
  service: VCashServiceProgress;
  onPress: (serviceId: VCashServiceIDType) => void;
}

const ServiceProgress = ({ service, onPress }: ServiceProgressProps) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  const amount = useMemo(() => service.amount, [service.amount]);

  const progress = useMemo(
    () =>
      VCashUtils.GetProgress(
        service.currentMilestoneOrder,
        service.progressSegments
      ),
    [service.currentMilestoneOrder, service.progressSegments]
  );

  const handlePress = useCallback(() => {
    onPress(service.id);
  }, [onPress, service.id]);

  const renderSegment = useCallback(
    (percentage: number, index: number) => (
      <ProgressBar
        key={index}
        percentage={percentage}
        fillColor={AppStylesV2.background_positive}
        height={3}
        style={viewStyle.segment}
      />
    ),
    [
      AppStylesV2.background_positive,
      viewStyle.segment,
    ]
  );

  return (
    <TouchableOpacity onPress={handlePress}>
      <Card style={viewStyle.cell}>
        <View style={viewStyle.row}>
          <VCashAvatar iconName={service.iconName} />
          <View style={viewStyle.content}>
            <View style={viewStyle.heading}>
              <Text
                label={{ key: service.labelKey }}
                textSize="S"
                weight="medium"
                style={viewStyle.label}
              />
              <AmountLabel
                amount={amount}
                amountSize="S"
                currencySize="S"
                decimalSize="XS"
                enableInputMode
              />
            </View>
            {progress && (
                <Text
                  label={{
                    key: 'neopVirtualMoney.Service.Hint3',
                    interpolationMap: {
                      value1: progress.current,
                      value2: progress.total,
                    },
                  }}
                  textSize="XS"
                  color={AppStylesV2.content_paragraph}
                />
              )}
            {progress && (
              <View style={viewStyle.segments}>
                {progress.segments.map(renderSegment)}
              </View>
            )}
          </View>
          <Icon
            name="ArrowRight2"
            width={8}
            height={12}
            fill={AppStylesV2.content_action}
            style={viewStyle.arrow}
          />
        </View>
      </Card>
    </TouchableOpacity>
  );
};

export default React.memo(ServiceProgress);
