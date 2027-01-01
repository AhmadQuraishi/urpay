// @flow

import React from 'react';
import {useTranslation} from 'react-i18next';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import type {Node} from 'react';
import GameContext from '../context/GameContext';

type ContentState = 'timer' | 'unlocked' | 'received' | 'default';
type TextKeys = {
  title1: string,
  title2: string,
  description: string,
};

type Props = {
  isGiftReceived: boolean,
  nextPlayTime: number | null,
  haveReachedMaxPoints: boolean,
};

export const GameRewardContent = ({
  isGiftReceived,
  nextPlayTime,
  haveReachedMaxPoints,
}: Props): Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  // Determine the current content state
  const contentState: ContentState = !!nextPlayTime
    ? 'timer'
    : isGiftReceived
      ? 'received'
      : haveReachedMaxPoints
        ? 'unlocked'
        : 'default';

  // Map content state to text translation keys
  const textKeys: {[ContentState]: TextKeys} = {
    timer: {
      title1: 'Eidiya.Timer.Title1',
      title2: 'Eidiya.Timer.Title2',
      description: 'Eidiya.Timer.Description',
    },
    unlocked: {
      title1: 'Eidiya.Unlocked.Title1',
      title2: 'Eidiya.Unlocked.Title2',
      description: 'Eidiya.Unlocked.Description',
    },
    received: {
      title1: 'Eidiya.Received.Title1',
      title2: 'Eidiya.Received.Title2',
      description: 'Eidiya.Received.Description1',
    },
    default: {
      title1: 'Eidiya.Try.Title1',
      title2: 'Eidiya.Try.Title3',
      description: 'Eidiya.Try.Description',
    },
  };

  // Get the appropriate text keys for the current state
  const keys = textKeys[contentState];

  // Determine title2 color based on state
  const title2Color = isGiftReceived
    ? AppStylesV2.content_inverted
    : AppStylesV2.background_warning;

  return (
    <>
      <Text
        color={AppStylesV2.content_inverted}
        size="16"
        style={{fontWeight: '600'}}>
        {t(keys.title1)}
      </Text>

      <Text color={title2Color} size="36" style={{fontWeight: '700'}}>
        {t(
          keys.title2,
          contentState === 'default'
            ? {amount: GameContext.getMaxScore()}
            : undefined
        )}
      </Text>

      <Text color={AppStylesV2.content_inverted} weight="regular" size="16">
        {t(keys.description)}
      </Text>
    </>
  );
};
