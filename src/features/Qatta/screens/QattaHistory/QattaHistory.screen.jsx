// @flow
import React, {useMemo, useState} from 'react';
import type {Node} from 'react';
import {AppHeader} from 'src/components/AppHeaderV2';
import PageContainer from 'src/components/PageContainer';
import {useTranslation} from 'react-i18next';
import {useNavigation, useRoute} from '@react-navigation/core';
import {QattaToPayList, QattaToReceiveList} from '../../components';
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import Tags from 'src/components/TagsV2';
import {EXPENSE_STATUSE} from '../../constants';
import type {ExpenseStatusType} from '../../api/splitwise.types';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {AppStylesV2} from 'src/AppV2.style';

type Props = {};

export const QattaHistoryScreen = (): Node => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {AppStylesV2} = useTheme();
  const [qattaStatus, setQattaStatus] = useState<ExpenseStatusType>(
    EXPENSE_STATUSE.SETTLED
  );
  const {
    params: {isQattaToPay, groupId},
  } = useRoute();

  const _screenTitle = useMemo(() => {
    // default single qatta
    if (groupId === '1') {
      return t(
        isQattaToPay
          ? 'QattaNeUi.PaidHistory.Header'
          : 'QattaNeUi.SentHistory.Header'
      );
    } else {
      // qatta in group
      return t(
        isQattaToPay
          ? 'QattaNeUi.GroupReceived.Header'
          : 'QattaNeUi.SentGroup.Header'
      );
    }
  }, [isQattaToPay, groupId]);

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
        statusBarStyle={'light-content'}
        headerText={_screenTitle}
      />
      <View style={styles.tagsContainer}>
        {[EXPENSE_STATUSE.SETTLED, EXPENSE_STATUSE.REJECTED].map(
          (item: ExpenseStatusType, index: number) => (
            <TouchableOpacity
              onPress={() => {
                setQattaStatus(item);
              }}>
              <Tags
                text={t(
                  item === EXPENSE_STATUSE.SETTLED ? 'Paid.Tab' : 'Rejected.Tab'
                )}
                key={index}
                index={index}
                style={styles.tag}
                textSize={'12'}
                bgColor={
                  qattaStatus === item
                    ? AppStylesV2.background_accent
                    : AppStylesV2.background_light
                }
                textColor={
                  qattaStatus === item
                    ? AppStylesV2.content_inverted
                    : AppStylesV2.primary
                }
              />
            </TouchableOpacity>
          )
        )}
      </View>
      {isQattaToPay ? (
        <QattaToPayList qattaStatus={qattaStatus} groupId={groupId} />
      ) : (
        <QattaToReceiveList qattaStatus={qattaStatus} groupId={groupId} />
      )}
    </PageContainer>
  );
};

const styles = StyleSheet.create({
  tagsContainer: {
    marginHorizontal: AppStylesV2.page_padding,
    marginTop: AppStylesV2.page_padding,
    marginBottom: 8,
    flexDirection: 'row',
  },
  tag: {
    textAlign: 'center',
    marginEnd: 8,
  },
});
