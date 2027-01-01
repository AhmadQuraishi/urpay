import React, {useCallback, useState} from 'react';
import Icon from 'src/v2/components/atoms/media/icon';
import View from 'src/v2/components/atoms/view';
import Title from 'src/v2/components/atoms/title';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {AppStylesV2} from 'src/AppV2.style';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

interface IReceiverSectionCardProps {
  title: LabelTranslationType;
  iconName: string;
  children: React.ReactNode;
}

const ReceiverSectionCard: React.FC<IReceiverSectionCardProps> = ({
  title,
  iconName,
  children,
}) => {
  const viewStyle = useStyle(styles);
  const [collapsed, setCollapsed] = useState(false);
  const toggle = useCallback(() => setCollapsed(prev => !prev), []);

  return (
    <View style={viewStyle.card}>
      <TouchableOpacity onPress={toggle} style={viewStyle.header}>
        <Icon
          name={iconName}
          width={20}
          height={20}
          fill={AppStylesV2.primary}
        />
        <View style={viewStyle.title}>
          <Title label={title} textSize="M" weight="medium" />
        </View>
        <Icon
          name="GlobalGiftsChevronDown"
          width={20}
          height={20}
          fill={AppStylesV2.primary}
          style={collapsed ? viewStyle.chevronCollapsed : undefined}
        />
      </TouchableOpacity>
      <View style={collapsed && viewStyle.hidden}>
        <View style={viewStyle.formWrapper}>{children}</View>
      </View>
    </View>
  );
};

export default React.memo(ReceiverSectionCard);
