import React from 'react';
import PageContainer from 'src/components/PageContainer';
import { AppHeader } from 'src/components/AppHeaderV2';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/core';
import { SwitcherTabs } from 'src/components/TabsV2/switcherTabs';
import { PageSpace } from 'urpay/components';
import { ListView } from 'src/components/ListView';
import { EmptyView } from 'src/components/emptyView';
import { useTranslation } from 'react-i18next';
import { useController } from './useController';
import { Ticket } from '../../components';
import { Loader } from 'src/components/Loader';
import { HELP_CENTER_ROUTES } from '../../constants';
import Button from 'src/components/ButtonV2';
import { EntitlementWrapper } from 'src/components/entitlementWrapper';
import { Util } from 'urpay/utils';

export const SupportTickets = (props) => {
  const _styles = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const { goBack, navigate } = useNavigation();
  const { t } = useTranslation();
  const {
    activeTab,
    fetchInitial,
    fetchMore,
    setActiveTab,
    isInitialLoading,
    tickets,
    gotSelectedCategory,
  } = useController();

  return (
    <PageContainer
      style={_styles.container}
      withPadding={false}
      withScroll={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}
      scrollViewProps={{
        style: { backgroundColor: AppStylesV2.background_default },
      }}
    >
      <AppHeader
        headerText={t('Help&Sup.MyTickets.Header')}
        rightIcon={[{ icon: 'cancel', action: props.navigation.popToTop }]}
        leftIcon={{ icon: 'ArrowLeft', action: goBack }}
        type="DEFAULT"
      />
      <PageSpace size={24} />
      <SwitcherTabs
        activeTab={activeTab}
        items={[t('Opened.Tab'), t('Completed.Tab')]}
        onPress={setActiveTab}
        style={{ marginHorizontal: AppStylesV2.page_padding }}
      />
      <Loader visible={isInitialLoading} />
      <PageSpace />
      <ListView
        onRefresh={fetchInitial}
        data={tickets}
        renderComponent={({ item }) => (
          <Ticket
            item={item}
            onClick={() => {
              navigate(HELP_CENTER_ROUTES.ticketDetails, {
                ticketNumber: item.Ticket,
                onRefresh: fetchInitial,
              });
            }}
          />
        )}
        disableInlineRender={true}
        keyExtractor={(item) => item?.id}
        isSectionList={false}
        listStyle={{
          backgroundColor: AppStylesV2.background_default,
          paddingTop: 0,
        }}
        listContainerStyle={{ paddingHorizontal: 0 }}
        onLoadMore={fetchMore}
        withFooter={false}
        isNoLineSeperater={true}
        ListEmptyComponent={
          isInitialLoading ? (
            <></>
          ) : (
            <EmptyView
              icon={{
                name: 'Warning2',
                iconSize: 48,
                fill: AppStylesV2.content_paragraph,
              }}
              title={t('Help.EmptyState.Title')}
              description={t('Help.EmptyState.Description')}
            />
          )
        }
      />
      <EntitlementWrapper
        pageKey={Util.Constants.ITEM_ENTITLEMENTS.HELP_AND_SUPPORT}
        action={'hide'}
      >
        <Button
          label={t('CreateTickets.Button')}
          containerStyle={_styles.button}
          action={gotSelectedCategory}
        />
      </EntitlementWrapper>
    </PageContainer>
  );
};
