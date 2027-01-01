import React, {useMemo} from 'react';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Screen from 'src/v2/components/templates/screens/screen';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {ConversationHeader, ConversationMessagesList} from '../../components';
import {styles} from './style';
import {useController} from './useController';
import PredefinedConversationComposer from '../../components/conversationComposer';
import {maskDisplayName} from '../../utils/chat';

const UrpayContactsChatConversation = () => {
  const {AppStylesV2} = useTheme();
  const _styles = useStyle(styles);
  const {
   contact,
   userUID,
   onlineText,
   isChatEnabled,
   isDisplayNameEnabled,
   receiverChatSettings,
   messages,
   sendMessage,
   chat,
   receiverParticipant,
  } = useController();

  const contactName = useMemo(
   () =>
     (isDisplayNameEnabled ? contact?.name : maskDisplayName(contact?.name)) || '',
   [contact?.name, isDisplayNameEnabled]
  );
  const contactTitle = useMemo<LabelTranslationType>(
   () => contactName || {key: 'chatV2.conversation.title'},
   [contactName]
  );
  const contactSubtitle = useMemo(() => contact?.mobile || '', [contact?.mobile]);

  const headerProps = useMemo(
   () => ({
     closeIndicator: 'POP' as const,
     type: 'action' as const,
     leftComponent: (
       <ConversationHeader
         styles={_styles}
         contactTitle={contactTitle}
         contactSubtitle={contactSubtitle}
         onlineText={onlineText}
         avatarImageName={contact?.avater}
         avatarText={contactName}
         contentInverted={AppStylesV2.content_inverted}
       />
     ),
   }),
   [
     AppStylesV2.content_inverted,
     _styles,
     contact?.avater,
     contactName,
     contactSubtitle,
     contactTitle,
     onlineText,
   ]
  );

  const footerProps = useMemo(
   () => ({
     inKeyboardAvoidingView: true,
     children: (
       <PredefinedConversationComposer
         sendMessage={sendMessage}
         lastMessage={chat?.lastMessage}
         isChatEnabled={isChatEnabled}
       />
     ),
   }),
   [chat?.lastMessage, isChatEnabled, sendMessage]
  );

  return (
   <Screen
     enableKeyboardAvoidance
     disableHorizontalPadding
     disableBottomPadding
     headerBackground={AppStylesV2.background_action}
     headerProps={headerProps}
     footerProps={footerProps}
     style={_styles.screen}
     contentStyle={_styles.content}>
     <ConversationMessagesList
       styles={_styles}
       messages={messages}
       userId={userUID}
       receiverParticipant={receiverParticipant}
       receiverChatSettings={receiverChatSettings}
     />
   </Screen>
  );
};

export default React.memo(UrpayContactsChatConversation);
