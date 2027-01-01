import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { RadioGroup, RadioGroupProps } from '../../../organisms/radioGroup';
import { IScreenProps } from '../screen';
import ScreenWithScroll from '../screenWithScroll';
import { styles } from './styles';

export interface IScreenWithRadioGroupProps extends IScreenProps {
  radioGroupProps: RadioGroupProps;
  children?: React.ReactNode;
}

const ScreenWithRadioGroup: React.FC<IScreenWithRadioGroupProps> = ({
  radioGroupProps,
  children,
  ...rest
}) => {
  const screenStyles = useStyle(styles);

  return (
    <ScreenWithScroll
      {...rest}
      style={screenStyles.screenStyle}
      screenStyle={{
        contentStyle: screenStyles.contentStyle,
      }}
      enableKeyboardAvoidance={true}
      refreshable={false}>
      <>
        <RadioGroup style={screenStyles.groupContainer} {...radioGroupProps} />
        {children}
      </>
    </ScreenWithScroll>
  );
};

export default ScreenWithRadioGroup;
