import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import AvatarView from 'src/v2/components/atoms/avatar';
import View from 'src/v2/components/atoms/view';
import styles from './styles';

interface VCashAvatarProps {
  iconName: string;
}

const VCashAvatar = ({ iconName }: VCashAvatarProps) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  return (
    <View style={viewStyle.container}>
      <AvatarView
        size="xxs"
        iconName={iconName}
        style={viewStyle.avatar}
        fill={AppStylesV2.content_action}
      />
    </View>
  );
};

export default React.memo(VCashAvatar);
