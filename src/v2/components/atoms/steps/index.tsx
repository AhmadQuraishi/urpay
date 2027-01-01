import React from 'react';
import {
  View,
  StyleSheet,
  useWindowDimensions,
  StyleProp,
  ViewStyle,
} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

export interface IStepsProps {
  steps: number; // Now just a number
  currentStep: number;
  style?: StyleProp<ViewStyle>;
}

const Steps: React.FC<IStepsProps> = (props) => {
  const {steps, currentStep, style: customStyle} = props;
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {width: windowWidth} = useWindowDimensions();

  // Avoid division by zero
  const stepCount = steps || 1;
  const lineWidth =
    (windowWidth - AppStylesV2.page_padding * 2 - (stepCount - 1) * 8) /
    stepCount;

  return (
    <View style={[style.container, customStyle]}>
      {Array.from({length: stepCount}).map((_, idx) => (
        <View
          key={idx}
          style={[
            style.line,
            {width: lineWidth},
            idx <= currentStep - 1
              ? {backgroundColor: AppStylesV2.primary}
              : {backgroundColor: AppStylesV2.background_dark_10},
          ]}
        />
      ))}
    </View>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    line: {
      height: 4,
      borderRadius: 2,
      marginHorizontal: 4,
    },
  });

export default Steps;
