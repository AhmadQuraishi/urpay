import React, { useEffect, useRef } from 'react';
import {Animated, StyleSheet} from 'react-native';
import View from 'src/v2/components/atoms/view';
import { useTranslation } from 'react-i18next';

interface ProgressPillProps {
  value: number;
  total: number;
  fillColor: string;
  trackColor: string;
  textColor: string;
  style?: any;
}

const ProgressPill: React.FC<ProgressPillProps> = ({
  value = 0,
  total = 0,
  fillColor,
  trackColor,
  textColor,
  style,
}) => {
  const { t } = useTranslation();

  const pct = total > 0 ? (value / total) * 100 : 0;
  const progress = useRef(new Animated.Value(pct)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: pct,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [pct]);

  const widthInterpolate = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={style}>
      <View style={[styles.track, { backgroundColor: trackColor, borderRadius: 22 }]}>
        <Animated.View
          style={[
            styles.fill,
            { backgroundColor: fillColor, width: widthInterpolate, borderRadius: 22 },
          ]}
        />
        <View style={styles.center} pointerEvents="none">
          <Animated.Text style={[styles.label, { color: textColor }]}>
            {t('Musaned.SchedSal.Label1', { value1: value, value2: total })}
          </Animated.Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    width: '100%',
    height: 44,
    overflow: 'hidden',
    position: 'relative',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },
  center: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
});

export default React.memo(ProgressPill);
