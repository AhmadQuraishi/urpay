import React, {useCallback, useMemo, useRef, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import QattaMemberItem from 'src/v2/features/transactions/components/molecules/qattaMemberItem';
import {useGetGroupQatta} from 'src/v2/features/transactions/components/modal/MyQattaGroupsModal/useGetGroupQatta';
import {useQattaIcons} from 'src/v2/features/transactions/components/modal/MyQattaGroupsModal/useQattaIcons';
import QattaAPI from 'src/v2/features/Qatta/api';
import {transformGroupMemberToContact} from 'src/v2/features/Qatta/utils/transformers';
import style from './style';

const LIMIT = 20;

const TransactionsQattaGroups = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const { transactionId, amount: transactionAmount } = (route.params as any) || {};
  const {t} = useTranslation();
  const viewStyle = useStyle(style);

  const {getGroupQatta} = useGetGroupQatta();
  const {qattaIcons, qattaIconsLoading} = useQattaIcons();
  const groupSelectedRef = useRef(false);
  const [loadingGroupId, setLoadingGroupId] = useState<string | null>(null);

  const hint1 = useMemo(() => t('QattaN.GroupDash.Hint1'), [t]);
  const hint2 = useMemo(() => t('QattaN.GroupDash.Hint2'), [t]);

  const fetchGroups = useCallback(
    async (request?: any) => {
      const offset = request?.pagination?.offset || 0;
      const response = await getGroupQatta(
        offset,
        LIMIT,
        'ACTIVE',
        offset === 0,
        'ACTIVE'
      );
      const groups = response?.groups || [];
      const total = response?.groupsCount || 0;

      return {
        data: groups,
        pagination: {
          offset: offset + groups.length,
          total,
        },
      };
    },
    [getGroupQatta]
  );

  const onClickGroup = useCallback(
    async (item: any) => {
      const groupId = item?.groupId;
      if (!groupId || loadingGroupId) {
        return;
      }
      try {
        setLoadingGroupId(groupId);
        const response = await QattaAPI.getExpenseGroupMembersList({groupId});
        if (response.withError) {
          return;
        }
        const groupMembers: Record<string, any> = {};
        response.body?.members?.forEach((member: any) => {
          const contact = transformGroupMemberToContact(member);
          if (contact) {
            groupMembers[member.memberMobile] = contact;
          }
        });
        groupSelectedRef.current = true;
        navigation.navigate(PrivateRoutes.QATTA, {
          screen: 'CreateNameEntry',
          params: {
            qattaType: 'single',
            selectedIcon: item?.groupIconId || 'people',
            groupId,
            groupMembers,
            transactionId,
            amount: transactionAmount,
          },
        });
      } catch (e) {
        // silently fail
      } finally {
        setLoadingGroupId(null);
      }
    },
    [navigation, loadingGroupId, transactionId, transactionAmount]
  );

  const onAddNewGroup = useCallback(() => {
    navigation.navigate(PrivateRoutes.QATTA, {
      screen: 'CreateIconSelection',
      params: {
        qattaType: 'group',
        transactionId,
        amount: transactionAmount,
      },
    });
  }, [navigation, transactionId, transactionAmount]);

  const renderItem = useCallback(
    (item: any, index: number) => (
      <QattaMemberItem
        index={index}
        onClickAction={() => onClickGroup(item)}
        withUrPayLogo={true}
        title={item?.groupName}
        subTitle={item?.isGroupOwner ? hint1 : hint2}
        showSvgIcon={true}
        expenseIconId={item?.groupIconId}
        hideAmount={true}
        qattaType="groups"
        qattaIcons={qattaIcons}
        qattaIconsLoading={
          qattaIconsLoading || loadingGroupId === item?.groupId
        }
      />
    ),
    [onClickGroup, hint1, hint2, qattaIcons, qattaIconsLoading, loadingGroupId]
  );

  const footerProps = useMemo(
    () => ({
      style: viewStyle.footer,
      primaryButton: {
        label: {key: 'AddNewGroup.Button'},
        onPress: onAddNewGroup,
      },
    }),
    [onAddNewGroup, viewStyle.footer]
  );

  return (
    <ScreenWithListView
      style={viewStyle.screen}
      headerProps={{
        headerLabel: {key: 'QattaN.GroupDash.Header'},
        closeIndicator: 'POP',
      }}
      footerProps={footerProps}
      fetchData={fetchGroups}
      renderItem={renderItem}
      emptyViewProps={{
        iconName: 'people1',
        titleKey: {key: 'QattaN.ActiveGroup.Title'},
        subTitleKey: {key: 'QattaN.ActiveGroup.Description'},
      }}
      refreshable={true}
      pageCount={LIMIT}
      idleView={undefined}
    />
  );
};

export default React.memo(TransactionsQattaGroups);
