import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import Button from 'src/v2/components/atoms/button';
import CellView from 'src/v2/components/molecules/cellView';
import Text from 'src/v2/components/atoms/text';
import SwipeableContainer from 'src/v2/components/molecules/swipeableContainer';
import ClearAllSheet from 'src/v2/features/notifications/components/clearAllSheet';
import { useNotificationsDashboardController } from './useController';
import type { NotificationListItem } from './useController';
import styles from './styles';
import moment from 'moment';
import View from 'src/v2/components/atoms/view';

const NotificationsDashboardScreen: React.FC = () => {
  const { t } = useTranslation();
  const { AppStylesV2 } = useTheme();
  const viewStyle = useStyle(styles);

  const {
    fetchData,
    clearAllSheetOpen,
    openClearAllSheet,
    closeClearAllSheet,
    clearAllNotifications,
    clearOneNotification,
    onNotificationPress,
    loadingAction,
    listVersion,
  } = useNotificationsDashboardController();

  const emptyViewProps = useMemo(
    () => ({
      iconName: 'NotificationsEmpty',
      iconSize: 52,
      titleKey: { key: 'Notification.Empty.Title' } as const,
      subTitleKey: { key: 'Notification.Empty.Description' } as const,
    }),
    []
  );

  const listHeaderView = useMemo(
    () => (
      <View style={viewStyle.clearAllContainer}>
        <Button
          type="tertiary_default"
          appearance="button_small"
          label={t('notifications.clearAll')}
          iconName="mpTrashV2"
          iconFill={AppStylesV2.primary}
          onPress={openClearAllSheet}
        />
      </View>
    ),
    [openClearAllSheet, viewStyle, t, AppStylesV2.primary]
  );

  const renderItem = useCallback(
    (item: NotificationListItem, index: number): React.ReactElement => {
      const messageId = (item as any).messageId;
      const title = (item as any).messageHeader;
      const description = (item as any).messageBody;
      const date = (item as any).date ?? moment((item as any).receivedDate).format('MM.DD.YYYY');
      const isRead = (item as any).readMessageFlg === 'Y';
      const iconName = isRead ? 'TransactionRead' : 'TransactionUnread';
      const titleColor = isRead ? AppStylesV2.content_paragraph : AppStylesV2.content_heading;

      const cellContent = (
        <CellView
          id={messageId}
          analyticsLabel="NotificationItem"
          item={item}
          title={title}
          titleProps={{
            textSize: 'XS',
            color: titleColor,
          }}
          subtitleCustomComponent={
            <Text
              label={description}
              textSize="XS"
              color={AppStylesV2.content_paragraph}
            />
          }
          status={date}
          avatar={{ iconName, size: 'small' }}
          onPress={(id, _item) => onNotificationPress(_item as NotificationListItem)}
        />
      );

      return (
        <SwipeableContainer
          text={t('Clear.Button')}
          icon="Trash"
          onClick={() => clearOneNotification(messageId)}
          containerStyle={{ borderRadius: 16 }}
          childStyle={{ borderRadius: 0, paddingVertical: 0 }}
        >
          {cellContent}
        </SwipeableContainer>
      );
    },
    [onNotificationPress, clearOneNotification, t, AppStylesV2.content_paragraph, AppStylesV2.content_heading]
  );

  return (
    <>
      <ScreenWithListView<NotificationListItem>
        headerProps={{
          headerLabel: t('Notifications.Header'),
          closeIndicator: 'POP',
        }}
        fetchData={fetchData}
        renderItem={renderItem}
        emptyViewProps={emptyViewProps}
        headerView={listHeaderView}
        refreshable
        version={String(listVersion)}
        withoutBackground
        screenLoader={loadingAction}
      />
      <ClearAllSheet
        visible={clearAllSheetOpen}
        onConfirm={clearAllNotifications}
        onClose={closeClearAllSheet}
      />
    </>
  );
};

export default React.memo(NotificationsDashboardScreen);
