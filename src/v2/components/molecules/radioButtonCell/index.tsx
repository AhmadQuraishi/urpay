import React, {useCallback} from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import View from 'src/v2/components/atoms/view';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Link from 'src/v2/components/atoms/link';
import AmountLabel, {IAmountLabelProps} from 'src/v2/components/atoms/amountLabel';
import RadioBase, { RadioSize } from 'src/v2/components/atoms/radioBase';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {analytics} from 'src/analytics';
import {getSafeAnalyticsLabel} from 'src/analytics/utils';

export interface IRadioButtonCellProps {
  id: string;
  selected: boolean;
  onSelect: () => void;
  title?: LabelTranslationType;
  subtitle?: LabelTranslationType;
  subTitleLink?: string;
  subTitleLinkLabel?: LabelTranslationType;
  onSubTitleLinkPress?: () => void;
  amountLabel?: IAmountLabelProps;
  rightComponent?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  size?: RadioSize
  analyticsLabel?: LabelTranslationType;
}

const RadioButtonCell: React.FC<IRadioButtonCellProps> = ({
  id,
  selected,
  onSelect,
  title,
  subtitle,
  subTitleLink = '',
  subTitleLinkLabel,
  onSubTitleLinkPress,
  amountLabel,
  rightComponent,
  style,
  disabled = false,
  size = 'large',
  analyticsLabel,
}) => {
  const viewStyle = useStyle(styles);

  const handleSelect = useCallback(() => {
    const label = getSafeAnalyticsLabel(analyticsLabel, title);
    if (label) {
      analytics.onButtonPress(label);
    }

    onSelect();
  }, [analyticsLabel, title, onSelect]);

  return (
    <View style={[viewStyle.container, style]}>
      <RadioBase
        id={id}
        selected={selected}
        onSelect={handleSelect}
        radioPosition="end"
        showSelectionBackground={true}
        size={size}
        type="primary"
        disabled={disabled}
        style={viewStyle.radioButton}>
        <View style={viewStyle.contentWithPrice}>
          <View style={viewStyle.textContent}>
            {title && <Title label={title} textSize="S" numberOfLines={1} />}
            {subtitle && (
              <View style={viewStyle.subtitleRow}>
                <SubTitle label={subtitle} textSize="XXS" numberOfLines={2} />
                {subTitleLinkLabel && (
                  <>
                    <SubTitle label="•" textSize="XXS" />
                    <Link
                      label={subTitleLinkLabel}
                      link={subTitleLink}
                      textSize="XXS"
                      onPress={onSubTitleLinkPress}
                    />
                  </>
                )}
              </View>
            )}
            {amountLabel && <AmountLabel {...amountLabel} />}
          </View>
          {rightComponent && (
            <View style={viewStyle.rightContainer}>{rightComponent}</View>
          )}
        </View>
      </RadioBase>
    </View>
  );
};

export default RadioButtonCell;

