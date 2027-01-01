//@flow

import type {Node} from 'react';

import React from 'react';
import {Fragment} from 'react';
import {useTranslation} from 'react-i18next';
import {View, StyleSheet, Dimensions} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Svg, {Text as SvgText} from 'react-native-svg';
import {getScreenHight, getScreenWidth} from 'urpay/utils/dimensionsUtil';
import GameContext from '../context/GameContext';
import {StrokeText} from './StrokeText';
import {Util} from 'urpay/utils';
import languageUtil from 'urpay/utils/languageUtil';
import {isRTL} from 'react-native/Libraries/ReactNative/I18nManager';

const width = getScreenWidth();

type Props = {
  hideLastRoundScore: boolean,
};

const getWidthBasedOnDigits = (number: number) => {
  const digitCount = String(number).length;
  if (digitCount <= 3) return 85;
  if (digitCount === 4) return 100;
  return 85 + digitCount * 15;
};

const ScoreDisplay = ({hideLastRoundScore}: Props): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();

  const totalScore = GameContext.getAccumulatedScore();

  const maxScore = GameContext.getMaxScore();

  const lastRoundScore = GameContext.getLastRoundScore();
  const isDark = AppStylesV2.background_default === '#131922';

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={{marginTop: -getScreenHight(8)}}>
          <IconsV2
            name={isDark ? 'ScoreDisplayDark' : 'ScoreDisplay'}
            width={width * 0.8}
            height={150}
            style={{position: 'absolute', resizeMode: 'contain'}}
          />

          <View style={styles.headerContainer}>
            <StrokeText
              style={{
                fontSize: 20,
                fontWeight: '860',
                color: AppStylesV2.eid_solid_white,
              }}
              colorStroke="black"
              strokeWidth={3}
              width={width * 0.8}
              height={languageUtil.isRTL() ? 40 : 32}
              textAnchor="middle">
              {t('Eidiya.Try.Title2')}
            </StrokeText>
          </View>

          <View style={styles.content}>
            <View
              style={[
                styles.scoreRow,
                {
                  shadowOffset: {
                    width: 0,
                    height: String(totalScore).length > 2 ? 3 : 2,
                  },
                },
              ]}>
              <StrokeText
                style={{
                  fontSize: 28,
                  fontWeight: '860',
                  color: AppStylesV2.eid_solid_white,
                }}
                colorStroke="black"
                strokeWidth={3}
                width={getWidthBasedOnDigits(totalScore)}
                height={44}
                textAnchor={languageUtil.isRTL() ? 'start' : 'end'}>
                {totalScore}
              </StrokeText>
              <StrokeText
                style={{
                  fontSize: 28,
                  fontWeight: '860',
                  color: AppStylesV2.eid_solid_white,
                }}
                colorStroke="black"
                strokeWidth={3}
                width={20}
                height={44}
                textAnchor="middle">
                /
              </StrokeText>
              <StrokeText
                style={{
                  fontSize: 28,
                  fontWeight: '860',
                  color: AppStylesV2.background_warning,
                }}
                colorStroke="black"
                strokeWidth={3}
                width={74}
                height={44}
                textAnchor={languageUtil.isRTL() ? 'end' : 'start'}>
                {maxScore}
              </StrokeText>

              <IconsV2
                name="EidGameCoin"
                width={26}
                height={30}
                style={{
                  marginHorizontal: Util.Functions.IsIOS() ? 10 : 0,
                  marginTop: -20,
                }}
              />
            </View>

            {hideLastRoundScore ? null : (
              <View
                style={[
                  styles.lastRoundScore,
                  {
                    shadowOffset: {
                      width: 0,
                      height: String(lastRoundScore).length > 2 ? 3 : 2,
                    },
                  },
                ]}>
                <StrokeText
                  style={{
                    fontSize: 14,
                    fontWeight: '860',
                    color: '#2AE3A3',
                  }}
                  colorStroke="black"
                  strokeWidth={3}
                  width={getWidthBasedOnDigits(lastRoundScore)}
                  height={26}
                  textAnchor={languageUtil.isRTL() ? 'start' : 'end'}>
                  {languageUtil.isRTL()
                    ? ` ${lastRoundScore}+`
                    : `+${lastRoundScore} `}
                </StrokeText>

                <StrokeText
                  style={{
                    fontSize: 14,
                    fontWeight: '860',
                    color: AppStylesV2.content_inverted,
                  }}
                  colorStroke="black"
                  strokeWidth={3}
                  width={140}
                  height={26}
                  textAnchor={languageUtil.isRTL() ? 'end' : 'start'}>
                  {t('Eidiya.Try.Hint')}
                </StrokeText>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    lastRoundScore: {
      shadowOpacity: 1,
      shadowRadius: 1,
      shadowColor: 'black',
      shadowOffset: {width: 0, height: 2},
      elevation: 10,
      flexDirection: 'row',
      alignItems: 'center',
      marginLeft: languageUtil.isRTL() ? getScreenWidth(10) : 0,
    },
    container: {
      paddingHorizontal: 20,
      alignItems: 'center',
    },
    innerContainer: {
      width: width * 0.8,
      maxWidth: 400,
      perspective: 500,
    },
    headerContainer: {
      alignSelf: 'center',
      shadowOpacity: 1,
      shadowRadius: 1,
      shadowColor: 'black',
      shadowOffset: {width: 0, height: 2},
      elevation: 2,
      marginTop: Util.Functions.IsIOS() ? 4 : languageUtil.isRTL() ? 4 : 12,
      zIndex: 99, // added zIndex
      backgroundColor: 'transparent', // added a background color
    },
    content: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: AppStylesV2.page_padding * 0.5,
      alignItems: 'center',
    },
    headerText: {
      textShadowColor: 'black',
      textShadowOffset: {width: 2, height: 2},
      textShadowRadius: 3,
      fontWeight: '900',
    },
    scoreRow: {
      flexDirection: 'row',
      alignItems: 'center',
      shadowOpacity: 1,
      shadowRadius: 0,
      shadowColor: 'black',
      shadowOffset: {width: 0, height: 2},
      elevation: 2,
      marginRight: getScreenWidth(10),
      zIndex: 99, // added zIndex
      backgroundColor: 'transparent', // added a background color
    },
    currentScoreText: {
      textShadowColor: 'black',
      textShadowOffset: {width: 2, height: 2},
      textShadowRadius: 3,
      fontWeight: '900',
    },
    lastRoundText: {
      textShadowColor: 'black',
      textShadowOffset: {width: 2, height: 2},
      textShadowRadius: 3,
      fontWeight: '900',
    },
  });

export default ScoreDisplay;
