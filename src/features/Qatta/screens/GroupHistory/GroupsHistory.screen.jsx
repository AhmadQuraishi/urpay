// @flow
import React from 'react';
import type {Node} from 'react';
import {AppHeader} from 'src/components/AppHeaderV2';
import PageContainer from 'src/components/PageContainer';
import {GroupList} from '../../components';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {TitleSectionWithHistoryAction} from '../../components/TitleSectionWithHistoryAction.jsx';
import {GROUP_STATUS} from '../../constants';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};

export const GroupsHistoryScreen = ({}: Props): Node => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {AppStylesV2} = useTheme();
  return (
    <PageContainer
      withPadding={false}
      withScroll={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}>
      <AppHeader
        leftIcon={{
          icon: 'ArrowLeft',
          action: navigation.goBack,
        }}
        headerText={t('QattaNeUi.QattaHistoy.Header')}
      />
      <TitleSectionWithHistoryAction
        title={t('QattaNeUi.QattaHistoy.Section')}
      />
      <GroupList groupStatus={GROUP_STATUS.CLOSED} />
    </PageContainer>
  );
};
