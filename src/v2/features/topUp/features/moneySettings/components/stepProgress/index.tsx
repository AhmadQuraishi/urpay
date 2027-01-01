import React, {useMemo} from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import styles from './styles';

interface StepProgressProps {
  current: number; // zero-based index
  labels: string[]; // i18n keys
  style?: StyleProp<ViewStyle>;
}

const StepProgress: React.FC<StepProgressProps> = ({current, labels, style}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);

  const steps = useMemo(() => [0, 1, 2], []);

  return (
    <View style={[viewStyle.container, style] as any}>
      <View style={viewStyle.row}>
        {steps.map((idx) => {
          const active = idx <= current;
          return (
            <React.Fragment key={`step-${idx}`}>
              <View style={viewStyle.item}>
                <View
                  style={[
                    viewStyle.circle,
                    {
                      backgroundColor: active
                        ? AppStylesV2.button_primary
                        : AppStylesV2.background_dark_10,
                    },
                  ]}
                >
                  <Text
                    textSize="L"
                    label={`${idx + 1}`}
                    style={{alignSelf:'center'}}
                    color={active ? AppStylesV2.content_inverted : AppStylesV2.new_color_73}
                  />
                </View>
                <Text
                  textSize="S"
                  label={{key: labels[idx]}}
                  align={'center'}
                  color={active ? AppStylesV2.content_heading : AppStylesV2.new_color_73}
                />
              </View>

              {idx < steps.length - 1 && (
                <View style={viewStyle.arrow}>
                  <Icon
                    name="ArrowRight"
                    width={16}
                    height={16}
                    fill={idx < current ? AppStylesV2.button_primary : AppStylesV2.new_color_73}
                  />
                </View>
              )}
            </React.Fragment>
          );
        })}
      </View>
    </View>
  );
};

export default React.memo(StepProgress);


