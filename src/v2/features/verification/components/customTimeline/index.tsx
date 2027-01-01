import React from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import {IStep as StepType} from '../../types';
import Card from 'src/v2/components/atoms/card';
import {style} from './styles';
import Button from 'src/v2/components/atoms/button';

interface ITimelineProps {
  steps: StepType[];
  circleColor?: string;
  circleTextStyle?: any;
}

interface IStepItemProps {
  index: number;
  step: StepType;
  isLast: boolean;
  styles: ReturnType<typeof useStyle>;
  circleColor?: string;
  circleTextStyle?: any;
}

const StepItem: React.FC<IStepItemProps> = ({
  index,
  step,
  isLast,
  styles,
  circleColor,
  circleTextStyle,
}) => {
  return (
    <>
      <Card style={styles.stepContainer}>
        {/* Step Number Circle */}
        <View style={styles.stepCircleContainer}>
          <View
            style={[
              styles.stepNumber,
              {
                backgroundColor: circleColor,
              },
            ]}>
            <Text
              label={`${index + 1}`}
              textSize="S"
              style={[circleTextStyle]}
            />
          </View>
        </View>

        {/* Step Content */}
        <View style={styles.stepContent}>
          <Text label={step.label} textSize="XS" style={styles.stepLabel} />
          {step.actionButton && (
            <Button
              label={step.actionButton.label}
              onPress={step.actionButton.action}
              type={step.actionButton.type}
              appearance='input_field_button'
            />
          )}
        </View>
      </Card>
      {/* Dashed Line */}
      {!isLast && (
        <View style={[styles.dashedLine, {borderColor: circleColor}]} />
      )}
    </>
  );
};

const CustomTimeline: React.FC<ITimelineProps> = ({
  steps,
  circleColor,
  circleTextStyle = {},
}) => {
  const styles = useStyle(style);

  return (
    <View style={styles.container}>
      {steps.map((step, index) => (
        <StepItem
          key={index}
          index={index}
          step={step}
          isLast={index === steps.length - 1}
          styles={styles}
          circleColor={circleColor}
          circleTextStyle={circleTextStyle}
        />
      ))}
    </View>
  );
};

export default CustomTimeline;
