import React, { useMemo } from 'react';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from './styles';
import ScrollContainer from '../../atoms/scrollContainer';
import View from '../../atoms/view';
import Button, {IButtonProps} from '../../atoms/button';
import {LabelTranslationType} from '../../atoms/text';
import { StyleProp, ViewStyle } from 'react-native';

export interface IActionBarActionItem extends IButtonProps {}
export interface IActionBarProps {
  actionItems: IActionBarActionItem[];
  label?: LabelTranslationType;
  skeleton?: boolean;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>
}

const ActionBar: React.FC<IActionBarProps> = ({actionItems, skeleton, style, contentStyle}) => {
  const viewStyle = useStyle(styles);

  const combinedStyle = useMemo(() => {
    return [style, viewStyle.content];
  }, [style, viewStyle.content]);

  const combinedContentStyle = useMemo(() => {
    return [contentStyle, viewStyle.scrollContainer, ];
  }, [viewStyle, contentStyle]);

  return (
    <ScrollContainer
      isHorizontal
      style={combinedStyle}
      contentStyle={combinedContentStyle}
      scrollEnabled>
      <View style={viewStyle.container} skeleton={skeleton}>
        {actionItems.map((item, index) => (
          <Button key={index} appearance="button_medium" {...item} />
        ))}
      </View>
    </ScrollContainer>
  );
};

export default React.memo(ActionBar);
