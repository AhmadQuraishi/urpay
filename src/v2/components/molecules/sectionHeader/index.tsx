import React from 'react';
import {Button as RNButton, StyleProp, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Icon from '../../atoms/media/icon';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useTheme} from 'src/Theme/useTheme';
import Button, {IButtonProps} from '../../atoms/button';
import {t} from 'i18next';
import Header from '../../atoms/header';
import {LabelTranslationType} from '../../atoms/text';
import {BUTTON_TYPES} from '../../atoms/button/constants';
import View from '../../atoms/view';

export interface ISectionHeaderProps {
  isSelectAll?: boolean;
  allSelected?: boolean;
  onToggleAll?: () => void;
  tailIcon?: {
    name: string;
    onPress: () => void;
    type?: IButtonProps['type'];
  };
  header: {
    label: LabelTranslationType;
    onPress?: () => void;
  };
  skeleton?: boolean;
  style?: StyleProp<ViewStyle>;

}

const SectionHeader: React.FC<ISectionHeaderProps> = ({
  isSelectAll = false,
  allSelected = false,
  onToggleAll,
  tailIcon,
  header,
  style,
  skeleton,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);

  const updatedStyle = React.useMemo(() => {
    return [viewStyle.container, style];
  }, [viewStyle.container, style]);

  return (
    <View style={updatedStyle} skeleton = {skeleton}>
      <TouchableOpacity
        onPress={header?.onPress}
        disabled={!header?.onPress}
        style={viewStyle.sectionButton}>
        <Header label={header.label} headerStyle="CARD"/>
        {header.onPress && (
          <Icon
            name="RightArrow"
            fill={AppStylesV2.content_body}
            height={20}
            width={20}
          />
        )}
      </TouchableOpacity>
      <View style={viewStyle.tailSection}>
        {isSelectAll && (
          <RNButton
            title={
              allSelected ? t('UnselectAll.Button') : t('SelectAll.Button')
            }
            onPress={onToggleAll}
          />
        )}
        {tailIcon && (
          <Button
            type={tailIcon.type || BUTTON_TYPES.SECONDARY_DEFAULT}
            iconName={tailIcon.name}
            onPress={tailIcon.onPress}
            appearance='button_small'
            style={viewStyle.tailIconButton}
          />
        )}
      </View>
    </View>
  );
};

export default React.memo(SectionHeader);
