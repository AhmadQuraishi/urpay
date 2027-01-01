// @flow

import React, {useRef, useState, useLayoutEffect} from 'react';
import {View, StyleSheet, findNodeHandle, UIManager} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Container from 'src/components/SuccessScreen/components/Container';
import {getScreenWidth, getScreenHight} from 'urpay/utils/dimensionsUtil';
import {BottomStripes, TopStripes} from './BackgroundStripes';
import ScoreDisplay from './ScoreDisplay';
import {GameRewardContent} from './GameRewardContent';
import {PageSpace} from '../../../components/PageSpace/pageSpace.tsx';
import GameCountdown from './GameCountdown';
import Animated from 'react-native-reanimated';
import IconsV2 from 'src/components/IconsV2';
import {GameCardBack} from './GameCardBack';
import type {Node, ElementRef} from 'react';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

type Props = {
  // Game state props
  isGiftReceived?: boolean,
  nextPlayTime?: number | null,
  haveReachedMaxPoints?: boolean,
  userPoints?: number,
  amount?: number,
  hideLastRoundScore?: boolean,

  // Animation props
  frontAnimatedStyle?: ViewStyle,
  backAnimatedStyle?: ViewStyle,

  // Callback props
  onTimeUp?: () => void,

  // Style customization
  containerCustomStyles?: ViewStyle,
  hideStripes?: boolean,
};

export const CenterContent = ({
  isGiftReceived = false,
  nextPlayTime = null,
  haveReachedMaxPoints = false,
  userPoints = 0,
  amount = 0,
  hideLastRoundScore = false,
  frontAnimatedStyle,
  backAnimatedStyle,
  onTimeUp = () => {},
  containerCustomStyles,
  hideStripes,
}: Props): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(createStyles);

  const isDark = AppStylesV2.background_default === '#131922';

  const defaultContainerStyles = {
    alignItems: 'center',
    backgroundColor: isDark
      ? AppStylesV2.eid_dark_theme_card_bg
      : AppStylesV2.eid_light_theme_card_bg,
    borderRadius: 24,
  };

  return (
    <>
      <View style={styles.centerContent}>
        <View style={styles.scoreDisplayContainer}>
          <ScoreDisplay
            hideLastRoundScore={
              hideLastRoundScore || isGiftReceived || !!nextPlayTime
            }
          />
        </View>

        <View style={styles.contentContainer}>
          <GameRewardContent
            isGiftReceived={isGiftReceived}
            nextPlayTime={nextPlayTime}
            haveReachedMaxPoints={haveReachedMaxPoints}
          />
          {nextPlayTime && (
            <GameCountdown key={nextPlayTime} onTimeUp={onTimeUp} />
          )}
        </View>

        <PageSpace size={20} />

        <View style={[styles.cardContainer, styles.cardDimensions]}>
          <Animated.View style={frontAnimatedStyle}>
            <IconsV2
              name={haveReachedMaxPoints ? 'EidGameCard' : 'EidGameCardLocked'}
              width={getScreenWidth(70)}
              height={getScreenHight(25)}
              style={styles.cardImage}
            />
          </Animated.View>
          <Animated.View style={backAnimatedStyle}>
            <GameCardBack amount={amount} />
          </Animated.View>
        </View>
      </View>
    </>
  );
};

const createStyles = (AppStylesV2) =>
  StyleSheet.create({
    centerContent: {
      alignItems: 'center',
    },
    scoreDisplayContainer: {
      position: 'absolute',
      top: -getScreenHight(10),
    },
    contentContainer: {
      gap: 8,
      alignItems: 'center',
    },
    cardContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },
    cardDimensions: {
      width: getScreenWidth(70),
      height: getScreenHight(25),
    },
    cardImage: {
      resizeMode: 'contain',
    },
  });
