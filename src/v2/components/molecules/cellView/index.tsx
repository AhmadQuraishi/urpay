import React, { useCallback, useMemo } from 'react';
import { StyleProp, ViewStyle, I18nManager } from 'react-native';
import style from './styles';
import AvatarView, { IAvatarViewProps } from 'src/v2/components/atoms/avatar';
import Text, { ITextProps, LabelTranslationType, TextSize } from '../../atoms/text';
import { useStyle } from 'src/Theme/useStyle';
import CellBase from '../../atoms/base/cellBase';
import Title, { ITitleProps } from '../../atoms/title';
import SubTitle from '../../atoms/subTitle';
import Link from '../../atoms/link';
import AmountLabel from '../../atoms/amountLabel';
import CheckView from '../../atoms/checkView';
import View from '../../atoms/view';
import Button, { IButtonProps } from '../../atoms/button';
import AmountInput, { IAmountInputProps } from '../amountInput';
import Flag, { IFlagProps } from '../flag';
import { CellType, CellViewType, ViewType } from './types';
import { CELL_VIEW_TYPE } from './constants';
import Icon from 'src/v2/components/atoms/media/icon';
import RadioBase, { IRadioBaseProps } from '../../atoms/radioBase';
import RadioButton from '../../atoms/radioButton';
import CellBanner, { ICellBannerProps } from './banner';
import { analytics } from 'src/analytics';
import {getSafeAnalyticsLabel} from 'src/analytics/utils';

export type { ICellBannerProps } from './banner';

export interface ICellButtonProps extends Omit<IButtonProps, 'onPress'> {
  onPress?: (id: string, item: any) => void;
  id: string;
  item?: any;
}

export interface ICellViewProps {
  id: string;
  item?: any;
  onPress?: (id: string, item: any) => void;
  withCheckBox?: boolean;
  radioButtonProps?: IRadioBaseProps;
  checkBox?: {
    checked: boolean;
    onChange?: (checked: boolean) => void;
    reverse?: boolean
  };
  avatar?: IAvatarViewProps;
  title?: LabelTranslationType;
  titleSize?: TextSize;
  subtitleCustomComponent?: React.ReactNode;
  subtitle2CustomComponent?: React.ReactNode;
  trailingView?: React.ReactNode;
  subtitle?: LabelTranslationType;
  subtitleSize?: TextSize;
  titleLines?: number;
  subtitle2?: LabelTranslationType;
  subtitle2Size?: TextSize;
  subtitleLink?: string;
  subtitleLinkLabel?: LabelTranslationType;
  onSubtitleLinkPress?: () => void;
  amount?: string | number;
  currency?: string;
  amountColor?: string;
  status?: LabelTranslationType;
  statusColor?: string;
  button?: ICellButtonProps;
  cellViewStyle?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  skeleton?: boolean;
  amountInput?: IAmountInputProps;
  amountInputStyle?: StyleProp<ViewStyle>;
  disclaimer?: ITextProps;
  flag?: IFlagProps;
  amountContainerStyle?: StyleProp<ViewStyle>;
  type?: CellViewType;
  titleProps?: ITitleProps;
  noBorderRadius?: boolean;
  withArrow?: boolean;
  banner?: ICellBannerProps;
  analyticsLabel?: LabelTranslationType;
}

const CellView = ({
  id,
  item,
  onPress,
  withCheckBox,
  radioButtonProps,
  checkBox,
  avatar,
  title,
  titleSize = 'S',
  titleLines = 1,
  subtitleCustomComponent,
  subtitle2CustomComponent,
  trailingView,
  subtitle,
  subtitleSize = 'XS',
  subtitle2,
  subtitle2Size = 'XS',
  subtitleLink = '',
  subtitleLinkLabel,
  onSubtitleLinkPress,
  amount = '',
  currency,
  amountColor,
  status,
  statusColor,
  button,
  cellViewStyle,
  contentStyle,
  skeleton,
  amountInput,
  amountInputStyle,
  flag,
  titleProps,
  amountContainerStyle,
  disclaimer,
  type = CELL_VIEW_TYPE.DEFAULT_PRIMARY,
  noBorderRadius = false,
  withArrow = false,
  banner,
  analyticsLabel,
}: ICellViewProps) => {
  const styles = useStyle(style);
  const disabled = !!radioButtonProps?.disabled;

  const [cellType, checkType] = useMemo(() => {
    return type.split('-') as [a: CellType, b: ViewType];
  }, [type]);

  const containerStyle = useMemo(() => {
    return [
      styles.container,
      styles[`container_${cellType}`],
      noBorderRadius ? styles.noBorderRadius : null,
      disabled && styles.disabledContainer,
      cellViewStyle,
    ];
  }, [styles, cellType, cellViewStyle, disabled, noBorderRadius]);

  const itemStyle = useMemo(() => {
    return [styles.renderContentContainer, contentStyle, radioButtonProps && { paddingHorizontal: 0 }];
  }, [styles.renderContentContainer, contentStyle, radioButtonProps]);

  const amountStyle = useMemo(() => {
    return [styles.amountContainer, amountContainerStyle];
  }, [styles.amountContainer, amountContainerStyle]);

  const onPressInternal = useMemo(() => {
    if (!onPress) {
      return undefined;
    }
    
    return () => {
      const label = getSafeAnalyticsLabel(analyticsLabel, title);
      if (label) {
        analytics.onButtonPress(label);
      }
      onPress(id, item);
    }

  }, [onPress, id, item, analyticsLabel, title]);

  const onButtonPressed = useCallback(() => {
    return button?.onPress?.(id, item);
  }, [button?.onPress, id, item]);

  const renderContent = useMemo(() => {
    return (
      <View style={itemStyle}>
        {flag && <Flag {...flag} />}
        {avatar && (
          <AvatarView
            badgeSize="small"
            size="small"
            {...avatar}
            fill={disabled ? styles.disabledContent.color : avatar.fill}
            skeleton={skeleton}
          />
        )}
        <View style={styles.contentContainer}>
          <View style={styles.textContainer}>
            {banner && <CellBanner {...banner} />}
            {title && (
              <Title
                label={title}
                textSize={titleSize}
                skeleton={skeleton}
                numberOfLines={titleLines}
                color={
                  disabled ? styles.disabledContent.color : titleProps?.color
                }
              />
            )}
            {subtitleCustomComponent && subtitleCustomComponent}
            <View style={styles.subtitleContainer}>
              <View>
                {subtitle && (
                  <SubTitle
                    label={subtitle}
                    textSize={subtitleSize}
                    skeleton={skeleton}
                    numberOfLines={2}
                  />
                )}
                {subtitle2 && (
                  <SubTitle
                    label={subtitle2}
                    textSize={subtitle2Size}
                    skeleton={skeleton}
                    numberOfLines={2}
                  />
                )}
                {subtitle2CustomComponent && subtitle2CustomComponent}
              </View>
              {subtitleLinkLabel && (
                <>
                  <SubTitle label="•" skeleton={skeleton} numberOfLines={2} />
                  <Link
                    label={subtitleLinkLabel}
                    link={subtitleLink}
                    textSize={subtitleSize}
                    skeleton={skeleton}
                    onPress={onSubtitleLinkPress}
                  />
                </>
              )}
            </View>
          </View>
          <View style={styles.tailContainer}>
            <View style={amountStyle}>
              {(!!amount || amount === 0) && (
                <AmountLabel
                  amount={amount}
                  amountSize="S"
                  currencySize="S"
                  decimalSize="S"
                  currency={currency}
                  textColor={amountColor}
                  skeleton={skeleton}
                />
              )}
              {amountInput && (
                <AmountInput {...amountInput} style={[styles.amountInput, amountInputStyle]} />
              )}
              {status && (
                <>
                  <Text
                    label={status}
                    color={statusColor}
                    textSize="XXS"
                    skeleton={skeleton}
                    numberOfLines={2}
                  />
                </>
              )}
              {trailingView}
            </View>
            {button && (
              <Button
                {...button}
                onPress={onButtonPressed}
                style={styles.buttonStyle}
              />
            )}
          </View>
        </View>
        {withArrow && (
          <Icon
            name={'ArrowRight2'}
            width={8}
            height={12}
            fill={styles.arrowIcon?.color}
            style={I18nManager.isRTL ? { transform: [{ rotateY: '180deg' }] } : undefined}
          />
        )}
      </View>
    );
  }, [
    avatar,
    title,
    titleSize,
    subtitleCustomComponent,
    subtitle,
    subtitleSize,
    subtitleLink,
    subtitleLinkLabel,
    amount,
    currency,
    status,
    statusColor,
    styles,
    skeleton,
    itemStyle,
    withArrow,
  ]);

  return (
    <CellBase
      style={containerStyle}
      onPress={onPressInternal}
      skeleton={skeleton}>
      <View style={styles.wrapper}>
        {withCheckBox ? (
          <CheckView
            position={checkType}
            style={[styles.checkBox, styles[`view_${cellType}`], checkBox?.reverse && styles.checkBoxReverse]}
            skeleton={skeleton}
            checked={checkBox?.checked || false}
            onChange={checkBox?.onChange}>
            {renderContent}
          </CheckView>
        ) : (
          radioButtonProps ?
            <RadioBase
              {...radioButtonProps}
              style={styles.radioStyle}
            >
              {renderContent}
            </RadioBase> :
            <>{renderContent}</>
        )}
        {!!disclaimer?.label && (
          <View skeleton={skeleton} style={styles.disclaimerContainer}>
            <Icon
              name={'Information'}
              width={14}
              height={14}
              fill={disclaimer.color}
            />

            <Text
              label={disclaimer.label}
              color={disclaimer.color}
              textSize="XS"
            />
          </View>
        )}
      </View>
    </CellBase>
  );
};

export default React.memo(CellView);
