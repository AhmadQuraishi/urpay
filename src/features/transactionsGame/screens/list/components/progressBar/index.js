import React, {memo, useMemo} from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import Icon from 'src/components/Icons';
import {useTheme} from 'src/Theme/useTheme';
import style from './styles';

const Bar = memo(
  ({
    width,
    progress = 0,
    withCircle = true,
    checked,
    endRadius,
    startRadius,
  }) => {
    const styles = useStyle(style);
    const {AppStylesV2} = useTheme();

    const radiusStyle = useMemo(
      () => [endRadius && styles.rightRadius, startRadius && styles.leftRadius],
      [endRadius, startRadius, styles]
    );

    return (
      <View
        style={[
          styles.barItem,
          {flex: width},
          endRadius && styles.rightRadius,
        ]}>
        {withCircle && (
          <View
            style={[
              styles.circle,
              {
                backgroundColor: checked
                  ? AppStylesV2.content_inverted
                  : AppStylesV2.background_light_10,
              },
            ]}>
            {checked && (
              <Icon
                name={'TickMark'}
                width={8}
                height={8}
                fill={AppStylesV2.background_action}
              />
            )}
          </View>
        )}
        <View style={[styles.barBackground, radiusStyle]}>
          <View style={[styles.barProgress, radiusStyle, {flex: progress}]} />
          <View style={[{flex: 1 - progress}]} />
        </View>
      </View>
    );
  }
);

const ProgressBars = ({spent, threshold, milestones = []}) => {
  const styles = useStyle(style);

  const target = milestones[1];
  const progress = spent % threshold === 0 ? 0 : spent / target;
  const withCircle = spent >= threshold;

  return (
    <View style={styles.container}>
      <Bar
        startRadius={!withCircle}
        width={6}
        withCircle={withCircle}
        checked={withCircle}
        progress={progress}
      />
      <Bar progress={0} width={4} endRadius />
    </View>
  );
};

export default ProgressBars;
