import React, {useMemo} from 'react';
import {useTheme} from 'src/Theme/useTheme';
import Icon from 'src/v2/components/atoms/media/icon';
import Text, {LabelTranslationType} from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import {
  ChatMessageDoc,
  ChatMessageStatus,
  ChatParticipant,
} from '../../types';
import {formatChatTime} from '../../utils/chat';

type Props = {
  styles: any;
  item: ChatMessageDoc;
  receiverParticipant: ChatParticipant | undefined;
  receiverChatSettings?: any;
  userId?: string;
};

const ConversationMessageItem = ({
  styles,
  item,
  userId,
  receiverParticipant,
  receiverChatSettings,
}: Props) => {
  const {AppStylesV2} = useTheme();

  const isMine = item.userUID === userId;
  const messageText = useMemo<LabelTranslationType>(
    () =>
      item.conversation?.phraseKey
        ? {key: item.conversation.phraseKey}
        : item.text,
    [item.conversation?.phraseKey, item.text]
  );
  const messageTime = useMemo(() => formatChatTime(item.createdAt), [item.createdAt]);

  const messageStatus = useMemo(() => {
    if (item.createdAt == null) {
      return ChatMessageStatus.SENDING;
    }

    if (
      receiverParticipant?.lastSeenAt &&
      item.createdAt &&
      item.createdAt.toDate().getTime() <=
        receiverParticipant.lastSeenAt.toDate().getTime()
    ) {
      return ChatMessageStatus.SEEN;
    }

    return ChatMessageStatus.RECEIVED;
  }, [item.createdAt, receiverParticipant?.lastSeenAt]);

  const isMessageDeliveryStatusEnabled =
    receiverChatSettings?.chat?.enableMessageDeliveryStatus;
  const enableMessageReadStatus = receiverChatSettings?.chat?.enableMessageReadStatus;

  const tickName =
    messageStatus === ChatMessageStatus.SENDING
      ? 'TickMark'
      : isMessageDeliveryStatusEnabled
        ? 'TwoTicks'
        : 'TickMark';

  const tickColor =
    messageStatus === ChatMessageStatus.SEEN &&
    enableMessageReadStatus &&
    isMessageDeliveryStatusEnabled
      ? AppStylesV2.primary
      : AppStylesV2.content_inverted;

  const bubbleStyle = useMemo(
    () => [
      styles.bubble,
      {
        alignSelf: isMine ? 'flex-end' : 'flex-start',
        backgroundColor: isMine
          ? AppStylesV2.background_action
          : AppStylesV2.background_light_accent,
      },
    ],
    [
      AppStylesV2.background_action,
      AppStylesV2.background_light_accent,
      isMine,
      styles.bubble,
    ]
  );

  const messageColor = isMine
    ? AppStylesV2.content_inverted
    : AppStylesV2.content_action;

  return (
    <View style={bubbleStyle}>
      <Text
        label={messageText}
        textSize="S"
        color={messageColor}
        style={styles.messageText}
      />
      <View style={styles.messageMetaRow}>
        {messageTime ? (
          <Text
            label={messageTime}
            textSize="XXS"
            color={messageColor}
            style={styles.messageMetaTime}
          />
        ) : null}
        {isMine ? (
          <Icon
            name={tickName}
            width={14}
            height={14}
            fill={tickColor}
            style={styles.messageMetaTick}
          />
        ) : null}
      </View>
    </View>
  );
};

export default React.memo(ConversationMessageItem);
