import React from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import Button from 'src/v2/components/atoms/button';
import View from 'src/v2/components/atoms/view';
import styles from './style';
import ScrollContainer from 'src/v2/components/atoms/scrollContainer';

interface ActionItem {
  label: string;
  icon: string;
  action: () => void;
}

interface CardTransactionActionsProps {
  actions: ActionItem[];
  style?: StyleProp<ViewStyle>;
  skeleton?: boolean;
}

const CardTransactionActions: React.FC<CardTransactionActionsProps> = ({
  actions,
  style,
  skeleton,
}) => {
  const viewStyle = useStyle(styles);

  if (actions.length === 0) {
    return null;
  }

  return (
    <View style={style} skeleton={skeleton}>
      <ScrollContainer
        isHorizontal
        contentStyle={viewStyle.container}
        scrollEnabled>
        {actions.map((action, index) => (
          <Button
            key={`${action.label}-${index}`}
            iconName={action.icon}
            label={action.label}
            onPress={action.action}
            type="secondary_default"
            style={viewStyle.buttonStyle}
            iconFill={viewStyle.content_action}
            iconSize={20}
            appearance="button_medium"
          />
        ))}
      </ScrollContainer>
    </View>
  );
};

export default React.memo(CardTransactionActions);
