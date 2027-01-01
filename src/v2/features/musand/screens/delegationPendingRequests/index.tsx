import React, {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {formatDate} from '../../utils/utils';
import {MUSAND_DELEGATION_MODE} from '../../constants';
import useController from './useController';
import DelegationSummaryCard from './DelegationSummaryCard';
import type {PendingRequestCardRow} from './types';

export default function DelegationPendingRequests() {
  const {t} = useTranslation();
  const {
    fetchData,
    filterProps,
    activeMode,
    version,
    onCardPress,
  } = useController();

  const renderItem = useCallback(
    (item: PendingRequestCardRow) => {
      const isToMe = activeMode === MUSAND_DELEGATION_MODE.TO_ME;
      return (
        <DelegationSummaryCard
          item={item}
          dateValue={formatDate(item.delegatedOn)}
          caption={isToMe ? t('neopMusaned.Pending.Label') : undefined}
          onPress={() => onCardPress(item)}
        />
      );
    },
    [activeMode, onCardPress, t],
  );

  return (
    <ScreenWithListView<PendingRequestCardRow>
      headerProps={{
        headerLabel: {key: 'neopMusaned.Pending.Header'},
        closeIndicator: 'POP',
      }}
      filterProps={filterProps}
      fetchData={fetchData}
      renderItem={renderItem}
      version={version}
      refreshable
      skeletonNumber={5}
      emptyViewProps={{
        iconName: 'Avatar',
        titleKey: {key: 'neopMusaned.EmptyDel.Title'},
        subTitleKey: {key: 'neopMusaned.EmptyDel.Description'},
      }}
      errorViewProps={{
        iconName: 'Warning2',
        titleLabel: {key: 'neopMusaned.Technical.Title'},
        subTitleLabel: {key: 'neopMusaned.Technical.Description'},
      }}
    />
  );
}
