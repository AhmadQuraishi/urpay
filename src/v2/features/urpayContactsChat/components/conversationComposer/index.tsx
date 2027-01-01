import React, {useCallback, useMemo} from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Button from 'src/v2/components/atoms/button';
import ButtonBase from 'src/v2/components/atoms/base/buttonBase';
import Icon from 'src/v2/components/atoms/media/icon';
import ScrollContainer from 'src/v2/components/atoms/scrollContainer';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import BottomSheet from 'src/v2/components/organisms/bottomSheet';
import {useController} from './useController';
import {useStyle} from 'src/Theme/useStyle';
import {styles as style} from './style';
import {getScreenHight} from 'urpay/utils/dimensionsUtil';
import {ChatMessageDoc, IConversation} from '../../types';

type Props = {
  sendMessage: (conversation: IConversation) => void;
  lastMessage: ChatMessageDoc | undefined;
  isChatEnabled?: boolean;
};

const PredefinedConversationComposer = (props: Props) => {
  const {
    loading,
    categories,
    sliderRef,
    resolvedItems,
    selectedCategory,
    onSelectCategory,
    onBackToCategories,
    onSelectMessage,
  } = useController(props);
  const styles = useStyle(style);
  const {isChatEnabled} = props;
  const {bottom} = useSafeAreaInsets();

  const composerWrapStyle = useMemo(
    () => [styles.composerWrap, {paddingBottom: bottom || styles.composerWrap.paddingBottom}],
    [bottom, styles.composerWrap]
  );

  const triggerLabel = useMemo(
    () =>
      isChatEnabled
        ? {key: 'Chat.Conversation.TypeMessage'}
        : {key: 'Chat.Conversation.ChatDisabled'},
    [isChatEnabled]
  );

  const openSheet = useCallback(() => sliderRef.current?.open(), [sliderRef]);

  const sheetMaxHeight = useMemo(() => getScreenHight(60), []);

  const listStyle = useMemo(
    () => ({maxHeight: sheetMaxHeight - 128}),
    [sheetMaxHeight]
  );

  // Inline quick replies mirror the sheet contents so the common case (reply to
  // the last message) needs no extra tap.
  const suggestedReplies = useMemo(
    () => (isChatEnabled && !categories?.length ? resolvedItems : undefined),
    [categories?.length, isChatEnabled, resolvedItems]
  );

  return (
    <View style={styles.composerOuter}>
      {suggestedReplies?.length ? (
        <View style={styles.suggestionsWrap}>
          {/* <Text
            label={{key: 'chatV2.conversation.suggestedReplies'}}
            textSize="S"
            align="center"
            color={styles.suggestionsTitle.color}
            style={styles.suggestionsTitle}
          /> */}
          <ScrollContainer
            isHorizontal
            bounces={false}
            contentStyle={styles.suggestionsRow}>
            {suggestedReplies.map((item, index) => (
              <Button
                key={item?.id ?? index}
                appearance="button_small"
                type="secondary_outline"
                label={{key: item.phraseKey}}
                onPress={() => onSelectMessage(item)}
                style={styles.suggestionChip}
              />
            ))}
          </ScrollContainer>
        </View>
      ) : null}

      <View style={composerWrapStyle}>
        <ButtonBase
          action={openSheet}
          disabled={!isChatEnabled}
          style={[
            styles.composerTrigger,
            !isChatEnabled && styles.composerTriggerDisabled,
          ]}>
          <Text
            label={triggerLabel}
            textSize="M"
            color={styles.composerPlaceholder.color}
            numberOfLines={1}
            style={styles.composerPlaceholder}
          />
          <Icon
            name="RevampPhrasePicke"
            width={24}
            height={24}
            fill={styles.composerIcon.color}
          />
        </ButtonBase>
      </View>

      <BottomSheet
        ref={sliderRef}
        panGestureEnabled={false}
        maxHeight={sheetMaxHeight}
        snapPoint={sheetMaxHeight}>
        <View style={styles.conversationModalContainer}>
          {!categories?.length ? (
            <Button
              appearance="button_small"
              type="icon_button"
              iconName="ArrowLeft"
              onPress={onBackToCategories}
              style={styles.backButton}
            />
          ) : null}

          {categories?.length ? (
            <ScrollContainer isHorizontal contentStyle={styles.categoryContainer}>
              {categories?.map((item) => {
                const isSelected = selectedCategory?.id === item.id;
                return (
                  <ButtonBase
                    key={item.id}
                    action={() => onSelectCategory(item)}
                    style={[
                      styles.categoryChip,
                      isSelected && styles.categoryChipActive,
                    ]}>
                    <Text
                      label={{key: item.phraseKey}}
                      textSize="S"
                      numberOfLines={1}
                      color={
                        isSelected
                          ? styles.categoryChipTextActive.color
                          : styles.categoryChipText.color
                      }
                    />
                  </ButtonBase>
                );
              })}
            </ScrollContainer>
          ) : null}

          <ScrollContainer
            style={listStyle}
            contentStyle={styles.itemContainer}
            bounces={false}>
            {loading ? (
              <Text
                label={{key: 'chatV2.common.loading'}}
                textSize="S"
                color={styles.loadingText.color}
                style={styles.loadingText}
              />
            ) : (
              resolvedItems?.map((item, index) => (
                <ButtonBase
                  key={item?.id ?? index}
                  action={() => onSelectMessage(item)}
                  style={styles.itemButton}>
                  <Text
                    label={{key: item.phraseKey}}
                    textSize="M"
                    color={styles.itemButtonText.color}
                  />
                </ButtonBase>
              ))
            )}
          </ScrollContainer>
        </View>
      </BottomSheet>
    </View>
  );
};

export default React.memo(PredefinedConversationComposer);
