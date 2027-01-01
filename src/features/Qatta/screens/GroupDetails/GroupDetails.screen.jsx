// @flow
import React, { useCallback, useMemo } from 'react';
import type { Node } from 'react';
import PageContainer from 'src/components/PageContainer';
import { styles } from './groupDeatils.style';
import { GroupItem, SingleQattaDashboard } from '../../components';
import { useTranslation } from 'react-i18next';
import { PageSpace } from 'urpay/components';
import { View } from 'react-native';
import { AppHeader } from 'src/components/AppHeaderV2';
import { useNavigation, useRoute } from '@react-navigation/core';
import type { GetGroupQattaExpenseResType } from '../../api/splitwise.types';
import { PrivateRoutes } from 'src/routes/RoutesList';
import { GROUP_STATUS } from '../../constants';
import { useGroupInfo, useQattaIcons } from '../../hooks';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
type Props = {};

const GroupDetailsScreen = ({}: Props): Node => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const { params } = useRoute();
  const { AppStylesV2 } = useTheme();
  const _style = useStyle(styles);
  const { group: oldGroupInfo }: { group: GetGroupQattaExpenseResType } =
    params;
  const icons = params?.icons
    ? params?.icons
    : useQattaIcons()?.qattaIcons?.groups;

  const { groupInfo } = useGroupInfo(oldGroupInfo?.groupId);
  const group = useMemo(
    () => ({ ...oldGroupInfo, ...groupInfo }),
    [oldGroupInfo, groupInfo]
  );

  const _navigateToEdit = useCallback(() => {
    navigation.navigate(PrivateRoutes.EXPENSE.EDIT_GROUP_QATTA, {
      groupId: group?.groupId,
    });
  });

  return (
    <PageContainer
      withPadding={false}
      withScroll={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}
      style={_style.container}
    >
      <AppHeader
        rightIcon={
          group.groupMemberStatus === GROUP_STATUS.ACTIVE
            ? [
                {
                  icon: 'Edit',
                  action: _navigateToEdit,
                },
              ]
            : undefined
        }
        leftIcon={{
          icon: 'ArrowLeft',
          action: navigation.goBack,
        }}
        headerText={t('QattaNeUi.FriendsUnpaid.Header')}
      />
      <PageSpace size={10} />
      <View style={_style.switcherTabs}>
        <GroupItem
          withShadow={false}
          disabled={true}
          data={group}
          icons={icons}
          status={group.groupMemberStatus || group.groupStatus}
        />
      </View>
      <SingleQattaDashboard
        groupId={group?.groupId}
        groupStatus={group.groupMemberStatus || group.groupStatus}
      />
    </PageContainer>
  );
};

export { GroupDetailsScreen };
