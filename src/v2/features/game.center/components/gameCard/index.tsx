import React, { useCallback, useEffect, useState } from 'react';
import Card from 'src/v2/components/atoms/card';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import { useStyle } from 'src/Theme/useStyle';
import { GameCardEntry, GameCardItem } from '../../types';
import styles from './styles';
import Icon from 'src/v2/components/atoms/media/icon';
import Image from 'src/v2/components/atoms/media/image';
import { useFocusEffect } from '@react-navigation/core';

interface GameCardProps {
  entry: GameCardEntry;
  onPlay: (game: GameCardItem) => void;
  onInfo: (game: GameCardItem) => void;
}

const GameCard: React.FC<GameCardProps> = ({ entry, onPlay, onInfo }) => {
  const viewStyle = useStyle(styles);
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [game, setGame] = useState<GameCardItem>(entry.getCardItem());

  // useEffect(() => {
  //   let cancelled = false;

  //   const fetch = async () => {
  //     try {
  //       await entry.onFetch();
  //     } catch {
  //       // fetch failed
  //     }
  //     if (!cancelled) {
  //       const cardItem = entry.getCardItem();
  //       setGame(cardItem);
  //       setIsVisible(cardItem.visible);
  //       setIsLoading(false);
  //     }
  //   };

  //   fetch();

  //   return () => {
  //     cancelled = true;
  //   };
  // }, [entry]);

  useFocusEffect(

    useCallback(() => {
      const cardItem = entry.getCardItem();
      setGame(cardItem);
      setIsVisible(cardItem.visible);

      let cancelled = false;
      const fetch = async () => {
        setIsLoading(true);
        try {
          await entry.onFetch();
        } catch {
          // fetch failed
        }

        if (!cancelled) {
          const cardItem = entry.getCardItem();
          setGame(cardItem);
          setIsVisible(cardItem.visible);
          setIsLoading(false);
        }
      };

      fetch();
    }, [entry])
  );

  const handlePlay = useCallback(() => {
    onPlay(game);
  }, [onPlay, game]);

  const handleInfo = useCallback(() => {
    onInfo(game);
  }, [onInfo, game]);

  if (!isLoading && !isVisible) {
    return null;
  }

  return (
    <Card style={viewStyle.card} skeleton={isLoading}>
      <View style={viewStyle.cardContent}>
        <View style={viewStyle.imageContainer}>
          {game.image ? (
            game.image.includes('http') ? (
              <Image name={game.image} style={viewStyle.image} />
            ) : (
              <Icon
                name={game.image}
                width={92}
                height={92}
                style={viewStyle.image}
              />
            )
          ) : null}
        </View>

        <View style={viewStyle.descriptionContainer}>
          <Text
            label={
              typeof game.title === 'string' && game.title.includes('.')
                ? { key: game.title }
                : game.title
            }
            textSize="S"
            weight="bold"
            align="center"
            numberOfLines={0}
            color={viewStyle.content_body}
          />
          <Text
            label={
              typeof game.description === 'string' &&
                game.description.includes('.')
                ? { key: game.description }
                : game.description
            }
            textSize="XS"
            color={viewStyle.content_paragraph}
            align="center"
            numberOfLines={0}
          />
        </View>

        <Button
          type="secondary_default"
          appearance="button_medium"
          label={{ key: 'PlayNow.Button' }}
          onPress={handlePlay}
          disabled={!game.enabled}
        />
      </View>
      {game.hasHowToPlay && (
        <View style={viewStyle.infoButton}>
          <Button
            type="secondary_default"
            appearance="button_small"
            iconName="InfoBlank"
            iconFill={viewStyle.content_action}
            onPress={handleInfo}
            iconSize={10}
          />
        </View>
      )}
    </Card>
  );
};

export default React.memo(GameCard);
