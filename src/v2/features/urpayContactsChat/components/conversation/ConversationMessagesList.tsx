import React, {useCallback, useEffect, useMemo, useRef} from 'react';
import EmptyView from 'src/v2/components/molecules/emptyView';
import ScrollContainer from 'src/v2/components/atoms/scrollContainer';
import View from 'src/v2/components/atoms/view';
import {
  ChatMessageDoc,
  ChatParticipant,
} from '../../types';
import ConversationMessageItem from './ConversationMessageItem';

const BOTTOM_THRESHOLD = 80;

type Props = {
  styles: any;
  messages: ChatMessageDoc[];
  userId?: string;
  receiverParticipant: ChatParticipant | undefined;
  receiverChatSettings?: any;
};

const getMessageTime = (message: ChatMessageDoc) =>
  message.createdAt?.toDate?.().getTime() ?? Number.MAX_SAFE_INTEGER;

const ConversationMessagesList = ({
  styles,
  messages,
  userId,
  receiverParticipant,
  receiverChatSettings,
}: Props) => {
  const scrollRef = useRef<any>(null);
  const isAtBottomRef = useRef(true);
  const hasScrolledRef = useRef(false);

  const orderedMessages = useMemo(
    () => [...messages].sort((a, b) => getMessageTime(a) - getMessageTime(b)),
    [messages]
  );

  const scrollToLatest = useCallback(
    (animated: boolean) => {
      requestAnimationFrame(() => {
        scrollRef.current?.scrollToEnd({animated});
      });
    },
    []
  );

  const onScroll = useCallback((event: any) => {
    const {contentOffset, contentSize, layoutMeasurement} = event.nativeEvent;
    const distanceFromEnd =
      contentSize.height - contentOffset.y - layoutMeasurement.height;
    isAtBottomRef.current = distanceFromEnd <= BOTTOM_THRESHOLD;
  }, []);

  useEffect(() => {
    if (!orderedMessages.length) {
      hasScrolledRef.current = false;
      return;
    }

    if (!hasScrolledRef.current || isAtBottomRef.current) {
      scrollToLatest(hasScrolledRef.current);
      hasScrolledRef.current = true;
    }
  }, [orderedMessages, scrollToLatest]);

  return (
    <View style={styles.messagesWrap}>
      <ScrollContainer
        ref={scrollRef}
        style={{flex: 1}}
        contentStyle={
          orderedMessages.length ? styles.messagesContent : styles.messagesEmptyContent
        }
        onScroll={onScroll}
        scrollEventThrottle={16}>
        {orderedMessages.length ? (
          orderedMessages.map((item, index) => (
            <ConversationMessageItem
              key={item.id ?? `${index}`}
              styles={styles}
              item={item}
              receiverParticipant={receiverParticipant}
              receiverChatSettings={receiverChatSettings}
              userId={userId}
            />
          ))
        ) : (
          <View style={styles.emptyMessagesWrap}>
            <EmptyView
              iconName="RevampUrpayContactsChatEmpty"
              titleKey={{key: 'chatV2.conversation.emptyTitle'}}
              subTitleKey={{key: 'chatV2.conversation.emptySubtitle'}}
            />
          </View>
        )}
      </ScrollContainer>
    </View>
  );
};

export default React.memo(ConversationMessagesList);
