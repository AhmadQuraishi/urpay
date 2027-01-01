import React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {useStyle} from 'src/Theme/useStyle';
import useController from './controller';
import styles from './styles';
import Image from 'src/v2/components/atoms/media/image';
import Icon from 'src/v2/components/atoms/media/icon';
import Header from 'src/v2/components/atoms/header';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';

const BANNER_WIDTH = getScreenWidth(60);
const BANNER_HEIGHT = BANNER_WIDTH * 0.33;

const ScoreScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    lastRoundScore,
    totalScore,
    iconUrl,
    backgroundImage,
    buttonLabel,
    goToLeaderboard,
    goToGamesDashboard,
  } = useController();

  return (
    <ScreenWithScroll
      backgroundProps={{gradientProps:{colors: [viewStyle.primary_500, viewStyle.primary_300,viewStyle.primary_100]}}}

      headerProps={{
        leftComponent: (
          <Header
            headerStyle="SCREEN"
            label="Your Score"
            color={viewStyle.content_inverted}
          />
        ),
        closeIndicator: 'CUSTOM',
        rightComponent: (
          <Button
            type="icon_action"
            appearance="button_small"
            iconName="RevampGameInfo"
            iconFill={viewStyle.content_tertiary}
            onPress={goToGamesDashboard}
          />
        ),

      }}>



         <View style={viewStyle.scoreCard}>
          <View style={[viewStyle.rankBannerWrapper, {width: BANNER_WIDTH, height: BANNER_HEIGHT}]}>
            <Icon
              name="topRewardDisplay"
              width={BANNER_WIDTH}
              height={BANNER_HEIGHT}
              fill={viewStyle.background_action}
              style={viewStyle.rankBannerIcon}
            />
            <View style={viewStyle.rankBannerTextOverlay}>
              <Text
                label={{key: 'Eidiya.Try.Title2'}}
                textSize="M"
                color={viewStyle.content_inverted}
              />
              <View style={viewStyle.scoreRow}>
                <Text label={String(totalScore)} textSize="XXXL" weight="bold" />
                {iconUrl ? (
                  <Image
                    name={iconUrl}
                    style={viewStyle.coinIcon}
                  />
                ) : null}
              </View>
              {lastRoundScore > 0 && (
                <View style={viewStyle.lastRoundBadge}>
                  <Text
                    label={`+${lastRoundScore} this round`}
                    textSize="XXS"
                    weight="bold"
                    color={viewStyle.content_paragraph}
                  />
                </View>
              )}
            </View>
          </View>
        </View>

      {backgroundImage && (
        <Image
          name={ backgroundImage}
          style={viewStyle.heroImage}
        />
      )}

      <View style={viewStyle.contentContainer}>
        {/* Score card with total + last round */}
       

        {/* Hint card */}
          <Text
            label={{key: 'AdhaEid.Score.Title1'}}
            textSize="M"
            align="center"
            color={viewStyle.content_inverted}
          />

        <PageSpace />

        {/* Buttons */}
        <View style={viewStyle.buttonsContainer}>
          <Button
            type="secondary_default"
            appearance="button_medium"
            label={{key: 'ViewLeaderboard.Button'}}
            onPress={goToLeaderboard}
          />
          <Button
            type={buttonLabel.disabled ? 'primary_disabled' : 'primary_default'}
            appearance="button_medium"
            label={buttonLabel.text}
            onPress={buttonLabel.action}
            disabled={buttonLabel.disabled}
            style={viewStyle.flexButton}
          />
        </View>
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(ScoreScreen);
