import React from 'react';
import View from 'src/v2/components/atoms/view';
import Text, { LabelTranslationType } from 'src/v2/components/atoms/text';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';

export interface IVerticalStepperStep {
  id: string;
  label: LabelTranslationType;
  timestamp?: string;
}

export interface IVerticalStepperProps {
  steps: IVerticalStepperStep[];
  activeStepIndex: number;
}


const VerticalStepper: React.FC<IVerticalStepperProps> = ({ steps, activeStepIndex }) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  return (
    <View>
      {steps.map((step, index) => {
        const isActive = index === activeStepIndex;
        return (
          <View key={step.id} style={viewStyle.stepRow}>
            <View style={viewStyle.stepIndicatorColumn}>
              {isActive ? (
                <View style={viewStyle.stepDotHalo}>
                  <View style={viewStyle.stepDotCenter} />
                </View>
              ) : (
                <View style={viewStyle.stepDotPending} />
              )}
              {index < steps.length - 1 && (
                <View
                  style={[
                    viewStyle.stepConnector,
                    index === 0 && viewStyle.stepConnectorFirstItem,
                    index === steps.length - 2 && viewStyle.stepConnectorLastItem,
                  ]}
                />
              )}
            </View>
            <View style={viewStyle.stepContent}>
              <Text
                label={step.label}
                textSize="S"
                weight="medium"
                color={isActive ? AppStylesV2.content_body : AppStylesV2.content_paragraph}
              />
              {step.timestamp && <Text label={step.timestamp} textSize="XS" color={AppStylesV2.content_paragraph} />}
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default React.memo(VerticalStepper);
