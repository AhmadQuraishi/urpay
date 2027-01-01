//@flow
import type {Node} from 'react';
import React, {useState, useEffect} from 'react';
import {View, StyleSheet} from 'react-native';
import moment from 'moment';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import GameContext from '../context/GameContext';

type Props = {
  onTimeUp: () => void,
};
const GameCountdown = ({onTimeUp}: Props): Node => {
  const nextPlayTime = GameContext.getNextPlayTime();
  const [timeLeft, setTimeLeft] = useState(() => {
    return nextPlayTime ? Math.max(nextPlayTime - moment().unix(), 0) : 0;
  });

  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  useEffect(() => {
    if (timeLeft <= 0) {
      GameContext.put('nextPlayTime', null);
      onTimeUp();
      return; // Stop when timer reaches zero
    }

    const interval = setInterval(() => {
      setTimeLeft((prevTime) => Math.max(prevTime - 1, 0));
    }, 1000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, [timeLeft]);

  // Convert seconds to HH:MM:SS format
  const formatTime = (seconds: number): string => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    return `${hrs} : ${mins} : ${secs}`;
  };

  return (
    <View style={styles.timerContainer}>
      <View style={styles.row}>
        <IconsV2
          name="ClockV4"
          width={24}
          height={24}
          fill={AppStylesV2.light}
        />
        <Text color={AppStylesV2.content_inverted} weight="bold" size="16">
          {formatTime(timeLeft)}
        </Text>
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    row: {flexDirection: 'row', alignItems: 'center', gap: 10},
    timerContainer: {
      backgroundColor: AppStylesV2.background_warning,
      paddingHorizontal: 15,
      paddingVertical: 7,
      borderRadius: 20,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
  });

export default GameCountdown;
