import React, { useCallback } from 'react';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import i18n from 'src/i18next/i18n';
import { formatChatTime } from '../../utils/chat';
import { styles } from './style';
import { useController } from './useController';
import CellView from 'src/v2/components/molecules/cellView';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import EmptyView from 'src/v2/components/molecules/emptyView';
import { IChat } from '../../types';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import Button from 'src/v2/components/atoms/button';
import ScrollContainer from 'src/v2/components/atoms/scrollContainer';
import BottomSheet from 'src/v2/components/organisms/bottomSheet';
import SwitchGroup from 'src/v2/components/molecules/switchGroup';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';

const UrpayContactsChatList = () => {
  const { AppStylesV2 } = useTheme();
  const _styles = useStyle(styles);
  const {
    loading,
    chats,
    onOpenContacts,
    onOpenConversation,
    settingsModalRef,
    showSettingsModal,
    updateChatSettings,
    settingsOptions,
    chatSettings,
  } = useController();

  const renderItem = useCallback((item: IChat) => {
    const name = item.participants?.receiver?.name || '';
    const userIcon = item.participants?.receiver?.avater || '';
    const unreadCount =
      item.totalMessagesCount - (item.participants.sender?.lastSeenCount || 0);
    const lastMessageText = item.lastMessage?.conversation?.phraseKey
      ? i18n.t(item.lastMessage.conversation.phraseKey)
      : item.lastMessage?.text;

    const time = formatChatTime(item.lastMessage?.createdAt || item.updatedAt);

    const onPress = () => {
      onOpenConversation({
        chatId: item.id,
        contact: item.participants.receiver,
        chatRef: item.chatRef,
      });
    };

    return (
      <>
        <CellView
          title={name}
          subtitle={lastMessageText}
          avatar={{
            text: name,
            imageName: userIcon,
            badgeIconName: 'UrpayBadge',
            badgeSize: 'small',
            size: 'medium',
          }}
          trailingView={
            <View style={_styles.metaWrap}>
              <Text
                numberOfLines={1}
                textSize="XXS"
                label={time}
                color={AppStylesV2.content_paragraph}
              />
              {unreadCount > 0 ? (
                <View style={_styles.unreadBubble}>
                  <Text
                    textSize="XXXS"
                    numberOfLines={1}
                    style={_styles.unreadCountText}
                    label={unreadCount > 99 ? '99+' : `${unreadCount}`}
                    color={AppStylesV2.content_body}
                  />
                </View>
              ) : null}
            </View>
          }
          id={item.id}
          onPress={onPress}
        />
        <PageSpace />
      </>
    );
  }, []);

  return (
    <>
      <ScreenWithScroll
        refreshable={false}
        screenLoader={loading}
        searchProps={{
          placeholderKey: 'chatV2.list.searchPlaceholder',
          editable: false,
          onPress: onOpenContacts,
        }}
        headerProps={{
          closeIndicator: 'POP',
          headerLabel: { key: 'chatV2.list.title' },
          rightActions: [
            {
              iconName: 'Setting',
              onPress: showSettingsModal,
            },
          ],
        }}
      >
        {chats?.length > 0 ? (
          chats?.map(renderItem)
        ) : (
          <EmptyView
            titleKey={{ key: 'chatV2.list.emptyTitle' }}
            subTitleKey={{ key: 'chatV2.list.emptySubtitle' }}
            iconName={'RevampUrpayContactsChatEmpty'}
            style={_styles.emptyContainer}
          />
        )}
      </ScreenWithScroll>
      <Button
        appearance="button_large"
        type="icon_button"
        iconName="plus"
        iconFill={AppStylesV2.content_inverted}
        onPress={onOpenContacts}
        style={_styles.fab}
      />

      <BottomSheet
        ref={settingsModalRef}
        title={{ key: 'Chat.Settings.title' }}
      >
        <ScrollContainer
          bounces={false}
          contentStyle={_styles.bootomSheetContainer}
        >
          <SwitchGroup
            options={settingsOptions}
            values={chatSettings}
            onValuesChange={updateChatSettings}
            size="medium"
          />
        </ScrollContainer>
      </BottomSheet>
    </>
  );
};

export default UrpayContactsChatList;
