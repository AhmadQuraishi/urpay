import * as React from 'react';
import { memo } from 'react';
import { View } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import Text, { LabelTranslationType } from 'src/v2/components/atoms/text';
import Avatar from 'src/v2/components/atoms/avatar';
import ProgressBar from 'src/v2/components/atoms/progressBar';
import styles from './styles';

export interface IDeliveryStatusBarProps {
  titleLabel: LabelTranslationType;
  dateHintLabel?: LabelTranslationType;
  dateString?: string;
  statusLabel: LabelTranslationType;
  statusColor: string;
  statusBackgroundColor?: string;
  activeColor: string;
  inactiveColor: string;
  steps: number;
  icons?: string[];
  reachedIndex: number;
}

const CirclesView = ({ steps, icons, activeColor, reachedIndex }) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  return (
    <View style={viewStyle.circles}>
      {Array.from({ length: steps }).map((_, index) => {
        const isReached = index <= reachedIndex;

        return (
          <Avatar
            key={index}
            size={'xxs'}
            iconName={icons?.[index]}
            fill={
              isReached
                ? AppStylesV2.content_inverted
                : AppStylesV2.content_disabled
            }
            backgroundColor={
              isReached ? activeColor : AppStylesV2.content_inverted
            }
            withBorder
            borderColor={isReached ? activeColor : AppStylesV2.content_disabled}
          />
        );
      })}
    </View>
  );
};

const DeliveryStatusBar = ({
  titleLabel,
  dateHintLabel,
  dateString,
  statusLabel,
  statusColor,
  statusBackgroundColor,
  activeColor,
  inactiveColor,
  steps,
  icons,
  reachedIndex,
}: IDeliveryStatusBarProps) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  return (
    <Card>
      <View style={viewStyle.heading}>
        <View style={viewStyle.header}>
          <Text
            textSize={'M'}
            color={AppStylesV2.content_body}
            label={titleLabel}
          />
          {!!dateString && (
            <View style={viewStyle.dateRow}>
              {!!dateHintLabel && (
                <Text
                  textSize={'XS'}
                  label={dateHintLabel}
                  color={AppStylesV2.content_paragraph}
                />
              )}
              <Text
                textSize={'XS'}
                label={` ${dateString}`}
                color={AppStylesV2.content_paragraph}
              />
            </View>
          )}
        </View>
        <View
          style={[viewStyle.status, { backgroundColor: statusBackgroundColor }]}
        >
          <Text textSize={'XS'} color={statusColor} label={statusLabel} />
        </View>
      </View>
      <View style={viewStyle.wrapper}>
        <ProgressBar
          percentage={steps > 1 ? (reachedIndex / (steps - 1)) * 100 : 0}
          fillColor={activeColor}
          trackColor={inactiveColor}
          style={viewStyle.bar}
        />
        <CirclesView
          steps={steps}
          icons={icons}
          activeColor={activeColor}
          reachedIndex={reachedIndex}
        />
      </View>
    </Card>
  );
};

export default memo(DeliveryStatusBar);
