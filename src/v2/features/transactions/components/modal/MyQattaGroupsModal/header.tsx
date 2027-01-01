import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import ButtonBase from 'src/v2/components/atoms/base/buttonBase';
import styles from './style';

interface HeaderProps {
  onClose: () => void;
}

export const ModalHeader: React.FC<HeaderProps> = ({onClose}) => {
  const viewStyle = useStyle(styles);

  return (
    <View style={viewStyle.headerContainer}>
      <View style={viewStyle.headerSpacer} />
      <Text
        weight="regular"
        textSize="M"
        align="center"
        style={viewStyle.headerText}
        label={{key: 'QattaN.GroupDash.Header'}}
      />
      <ButtonBase style={viewStyle.headerCloseButton} action={onClose}>
        <Icon
          name="Cancel"
          width={22}
          height={22}
          fill={viewStyle.header_action_icon_fill}
          style={viewStyle.headerCloseButton}
        />
      </ButtonBase>
    </View>
  );
};
