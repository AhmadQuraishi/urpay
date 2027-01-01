import Clipboard from '@react-native-clipboard/clipboard';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Text, {
  LabelTranslationType,
  TextSize,
} from 'src/v2/components/atoms/text';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useStyle } from 'src/Theme/useStyle';
import { SetToast } from 'urpay/redux/redux.actions';
import AmountLabel, { IAmountLabelProps } from '../../atoms/amountLabel';
import Link from '../../atoms/link';
import Icon, { IIconProps } from '../../atoms/media/icon';
import { ICellViewProps } from '../cellView';
import styles from './styles';
import Button from '../../atoms/button';
import { ITitleProps } from '../../atoms/title';

export interface IKeyValViewProps extends Partial<ICellViewProps> {
  id: string;
  item?: any;
  title?: LabelTranslationType;
  titleSize?: TextSize;
  subtitle?: LabelTranslationType;
  subtitleSize?: TextSize;
  amount?: string | number;
  currency?: string;
  copyable?: boolean;
  vertical?: boolean;
  button?: ICellViewProps['button'];
  titleProps?: ITitleProps;
  amountProps?: IAmountLabelProps;
  trailingIconProps?: IIconProps & {
    onPress: () => void;
  };
  onSubtitleLinkPress?: () => void;
}

const KeyValCellView: React.FC<IKeyValViewProps> = ({
  id,
  item,
  title = '',
  titleSize = 'S',
  amountColor,
  subtitle = '',
  subtitleSize = 'S',
  copyable = false,
  vertical = false,
  amount = '',
  currency,
  button,
  titleProps,
  trailingIconProps,
  amountProps,
  onSubtitleLinkPress,
}) => {
  const { t } = useTranslation();
  const viewStyle = useStyle(styles);
  const [copied, setCopied] = useState(false);
  const dispatch = useDispatch();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleCopy = useCallback(() => {
    typeof subtitle === 'string' && Clipboard.setString(subtitle);
    setCopied(true);
    dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, 1500);
  }, [subtitle]);

  const onButtonPressed = useCallback(() => {
    return button?.onPress?.(id, item);
  }, [button?.onPress, id, item]);

  const renderSubtitle = useMemo(() => {
    const hasAmount =
      (amount != null && amount !== '') || amountProps?.amount != null;
    return hasAmount ? (
      <AmountLabel
        amount={amount}
        currency={currency}
        amountSize="S"
        currencySize="S"
        decimalSize="S"
        style={{ paddingHorizontal: button ? 4 : 0 }}
        textColor={button ? viewStyle.colors.action : viewStyle.colors.amount}
        {...amountProps}
      />
    ) : onSubtitleLinkPress ? (
      <Link
        label={subtitle}
        onPress={onSubtitleLinkPress}
        textSize={subtitleSize}
      />
    ) : (
      <Text
        label={subtitle}
        textSize={subtitleSize}
        numberOfLines={10}
        align={'end'}
      />
    );
  }, [
    viewStyle,
    subtitle,
    subtitleSize,
    amount,
    currency,
    onSubtitleLinkPress,
  ]);

  return (
    <View style={viewStyle.container}>
      <View style={viewStyle.row}>
        <View style={viewStyle.keyContainer}>
          <Text
            numberOfLines={10}
            label={title}
            textSize={titleSize}
            weight="light"
            color={viewStyle.colors.title}
            {...titleProps}
          />
        </View>
        <View style={viewStyle.spaceBetween}></View>
        <View style={viewStyle.valueContainer}>
          {renderSubtitle}
          {copyable && (
            <Button
              label={{ key: 'Copy.Button' }}
              type="text_action"
              iconName="CopyOutlineTransaction"
              onPress={handleCopy}
            />
          )}

          {button && (
            <Button
              type="text_action"
              iconPosition="END"
              style={viewStyle.buttonStyle}
              {...button}
              onPress={onButtonPressed}
            />
          )}
          {trailingIconProps && (
            <TouchableOpacity
              style={viewStyle.trailing}
              onPress={trailingIconProps.onPress}
            >
              <Icon
                fill={viewStyle.trailingIcon.fill}
                width={viewStyle.trailingIcon.width}
                height={viewStyle.trailingIcon.height}
                {...trailingIconProps}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

export default React.memo(KeyValCellView);
