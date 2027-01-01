import React, {useMemo} from 'react';
import {View, StyleProp, ViewStyle, TextStyle} from 'react-native';
import LottieView from '../../../../components/LottieView';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import styles from './styles';
import {useStyle} from 'src/Theme/useStyle';
import Avatar from 'src/v2/components/atoms/avatar';
import { INFO_MODAL_TYPE } from './constants';


export type InfoModalType = (typeof INFO_MODAL_TYPE)[keyof typeof INFO_MODAL_TYPE];
export interface IconSize {
  width: number;
  height: number;
}

interface ISheetSuccessViewProps {
  // Icon props
  icon: {
    name: string;
    color?: string;
    style?: StyleProp<ViewStyle>;
    backgroundColor?: string;
    iconSize?: IconSize;
  };

  // header component
  headerComponent?: React.ReactNode;

  isLottie?: boolean;
  lottieSize?: {width: number; height: number};
  // Content props
  messageLabel: LabelTranslationType;
  titleLabel?: LabelTranslationType;

  // Styling
  style?: StyleProp<ViewStyle>;
  messageStyle?: StyleProp<TextStyle>;
  titleStyle?: StyleProp<TextStyle>;

  // Children
  children?: React.ReactNode;
  modalType?: InfoModalType
}


export const SheetSuccessView: React.FC<ISheetSuccessViewProps> = ({
  icon,
  isLottie = false,
  lottieSize,
  messageLabel,
  titleLabel,
  style,
  messageStyle,
  titleStyle,
  modalType = 'custom',
  children,
  headerComponent,
}) => {
  const viewStyle = useStyle(styles);
  const renderIcon = useMemo(() => {
    if (!icon.name) {
      return null;
    }

    if (isLottie) {
      // Using any type to avoid TypeScript issues with LottieView
      const LottieComponent = LottieView as any;
      return (
        <LottieComponent
          name={icon.name}
          style={[
            {height: icon.iconSize!.height, width: icon.iconSize!.width},
            icon.style,
          ]}
        />
      );
    }
    return (
      <Avatar
        iconName={icon.name}
        size="large"
        style={[viewStyle.icon, icon.style]}
        fill={viewStyle[modalType].color || icon.color}
        backgroundColor={viewStyle[modalType].backgroundColor || icon.backgroundColor}
      />
    );
  }, [icon.name, isLottie, lottieSize, icon.style, modalType, icon.backgroundColor]);

  const renderHeader = useMemo(() => {
    if (!headerComponent) return null;
    return headerComponent;
  }
  , [headerComponent]);
  const renderTitle = useMemo(() => {
    if (!titleLabel) return null;

    if (React.isValidElement(titleLabel)) {
      return titleLabel;
    }

    return (
      <Title
        label={titleLabel}
        align="center"
        style={[viewStyle.title, titleStyle]}
      />
    );
  }, [titleLabel, titleStyle]);

  return (
    <View style={[viewStyle.container, style]}>
      {renderHeader}
      {renderIcon}
      <View style={viewStyle.contentContainer}>
        {renderTitle}
        <SubTitle label={messageLabel} align="center" style={[messageStyle]} />
      </View>
      {children}
    </View>
  );
};

export default React.memo(SheetSuccessView);
