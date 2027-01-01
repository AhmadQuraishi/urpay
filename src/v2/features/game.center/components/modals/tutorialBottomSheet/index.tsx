import React, {
  forwardRef,
  useCallback,
  useMemo,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {Linking} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {
  BottomSheet,
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import Divider from 'src/v2/components/atoms/divider';
import CellView from 'src/v2/components/molecules/cellView';
import {useStyle} from 'src/Theme/useStyle';
import {GameCardItem, GameTipsSection} from '../../../types';
import {mapHowToPlayToTutorial} from '../../../utils/howToPlayToTutorial';
import languageUtil from 'urpay/utils/languageUtil';
import {Util} from 'urpay/utils/index';
import styles from './styles';

export interface TutorialBottomSheetRef {
  open: (game: GameCardItem) => void;
  close: () => void;
}

/**
 * Simple bottom sheet: title + subtitle + instruction sections + close button.
 * For dynamic (config-driven) games, maps howToPlay from the game object.
 * For static games, uses their embedded tutorial.
 */
const TutorialBottomSheet = forwardRef<TutorialBottomSheetRef>(
  (_props, ref) => {
    const viewStyle = useStyle(styles);
    const sheetRef = useRef<BottomSheetRef>(null);
    const [currentGame, setCurrentGame] = useState<GameCardItem | null>(null);

    const open = useCallback((game: GameCardItem) => {
      setCurrentGame(game);
      sheetRef.current?.open();
    }, []);

    const close = useCallback(() => {
      sheetRef.current?.close();
    }, []);

    useImperativeHandle(ref, () => ({open, close}));

    const renderSection = useCallback(
      (section: GameTipsSection, index: number, total: number) => {
        const sectionTitleLabel =
          typeof section.sectionTitle === 'string' &&
          section.sectionTitle.includes('.')
            ? {key: section.sectionTitle}
            : section.sectionTitle;
        return (
          <View key={section.sectionTitle} style={viewStyle.section}>
            <View style={viewStyle.sectionLabel}>
              <Text
                label={sectionTitleLabel}
                textSize="L"
                weight="bold"
                color={viewStyle.content_body}
              />
              <Divider type="cell_divider" style={viewStyle.divider}/>
            </View>
            {section.tips.map((tip) => {
              const tipTitleLabel =
                typeof tip.title === 'string' && tip.title.includes('.')
                  ? {key: tip.title}
                  : tip.title;
              const tipSubtitleLabel =
                typeof tip.description === 'string' &&
                tip.description.includes('.')
                  ? {key: tip.description}
                  : tip.description;
              return (
                <CellView
                  key={tip.title}
                  id={tip.title}
                  item={tip}
                  avatar={{sourceType: 'image', imageName: tip.iconUrl}}
                  title={tipTitleLabel}
                  titleSize="M"
                  titleProps={{color: viewStyle.content_heading}}
                  subtitle={tipSubtitleLabel}
                  subtitleSize="XS"
                  contentStyle={viewStyle.tipCellContent}
                  cellViewStyle={viewStyle.tipCell}
                />
              );
            })}
          </View>
        );
      },
      [viewStyle]
    );

    // Build tutorial: fetch howToPlay from remote config using configKey
    const tutorial = useMemo(() => {
      if (!currentGame) return null;
      if (currentGame.hasHowToPlay) {
        // Use static howToPlay if provided directly on the game card
        if (currentGame.howToPlay) {
          return currentGame.howToPlay;
        }
        // Otherwise fetch from remote config via configKey
        try {
          if (currentGame.configKey) {
            const gameConfig = Util.RemoteConfig.getGameByConfigKey(currentGame.configKey);
            if (gameConfig?.howToPlay) {
              const mapped = mapHowToPlayToTutorial(gameConfig.howToPlay);
              if (mapped.sections.length > 0) {
                return mapped;
              }
            }
          }
        } catch (e) {
          console.warn('[GameCenter] howToPlay mapping failed:', e);
        }
      }
      return null;
    }, [currentGame]);

    const sections = tutorial?.sections ?? [];

    // Title & subtitle from tutorial
    const titleLabel =
      tutorial?.title &&
      (typeof tutorial.title === 'string' && tutorial.title.includes('.')
        ? {key: tutorial.title}
        : tutorial.title);
    const subtitleLabel =
      tutorial?.subtitle &&
      (typeof tutorial.subtitle === 'string' && tutorial.subtitle.includes('.')
        ? {key: tutorial.subtitle}
        : tutorial.subtitle);

    return (
      <BottomSheet
        ref={sheetRef}
        title={titleLabel ?? ''}
        subtitle={subtitleLabel ?? ''}
        sheetSize="L"
        scrollEnabled
        footerComponent={
          <View>
            <Button
              type="primary_default"
              appearance="button_large"
              label={{key: 'GotIt.Button'}}
              onPress={close}
            />
          </View>
        }>
        <View style={viewStyle.container}>
          {sections.map((section, index) =>
            renderSection(section, index, sections.length)
          )}
        </View>
      </BottomSheet>
    );
  }
);

export default React.memo(TutorialBottomSheet);
