import * as React from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import Title from 'src/v2/components/atoms/title';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Icon from 'src/v2/components/atoms/media/icon';
import type {LabelTranslationType} from 'src/v2/components/atoms/text';
import {useController} from './controller';
import styles from './styles';

// Collapsible card with free-form children. The shared ExpandableDetails
// molecule only renders KeyValCellView rows, which can't hold the consent
// timeline, bullet lists or hint notes - so this stays feature-local, composed
// from v2 atoms (Title, Icon).
export interface IDetailsCardProps {
  title: LabelTranslationType;
  iconName?: string;
  iconBgColor?: string;
  titleColor?: string;
  chevronColor?: string;
  headerBgColor?: string;
  bodyBgColor?: string;
  defaultExpanded?: boolean;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

const DetailsCard: React.FC<IDetailsCardProps> = ({
  title,
  iconName,
  iconBgColor,
  titleColor,
  chevronColor,
  headerBgColor,
  bodyBgColor,
  defaultExpanded = false,
  style: containerStyle,
  children,
}) => {
  const viewStyle = useStyle(styles);
  const {
    open,
    toggle,
    headerBg,
    bodyBg,
    iconColor,
    titleTextColor,
    chevronFill,
    iconCircleBg,
  } = useController({
    defaultExpanded,
    titleColor,
    chevronColor,
    headerBgColor,
    bodyBgColor,
    iconBgColor,
  });

  return (
    <View style={[viewStyle.container, containerStyle]}>
      <TouchableOpacity
        onPress={toggle}
        style={[viewStyle.header, {backgroundColor: headerBg}]}>
        <View style={viewStyle.headerLeft}>
          {iconName ? (
            <View style={[viewStyle.iconCircle, iconCircleBg]}>
              <Icon name={iconName} width={18} height={18} fill={iconColor} />
            </View>
          ) : null}
          <Title
            label={title}
            textSize="S"
            weight="bold"
            color={titleTextColor}
            style={viewStyle.title}
          />
        </View>
        <Icon
          name="DownArrow"
          width={20}
          height={20}
          fill={chevronFill}
          style={open ? viewStyle.chevronOpen : undefined}
        />
      </TouchableOpacity>
      {open ? (
        <View style={[viewStyle.body, {backgroundColor: bodyBg}]}>
          {children}
        </View>
      ) : null}
    </View>
  );
};

export default React.memo(DetailsCard);
