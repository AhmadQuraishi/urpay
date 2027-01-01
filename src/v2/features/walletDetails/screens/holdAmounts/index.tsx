import React, { useCallback, useMemo } from 'react';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import useController, { OnHoldType } from './controller';
import CellView from 'src/v2/components/molecules/cellView';
import DueAmountCard from './components/dueAmountCard';
import { Section } from 'src/v2/components/organisms/screenSectionList';
import {
  HoldCreditTransaction,
  PendingHoldTransaction,
} from '../../apis/types';
import {
  mappingIncomingItem,
  mappingOutgoingItem,
} from '../../utils/handleOnHolds';
import { useTheme } from 'src/Theme/useTheme';

const HoldAmounts = () => {
  const { fetchData, groupingFunction, handleHeaderView, curentFilter } =
    useController();
  const { AppStylesV2 } = useTheme();

  const tabs = useMemo(() => {
    return [
      { label: { key: 'Outgoing.Tab' }, payload: { type: 'OUTGOING' } },
      { label: { key: 'Incoming.Tab' }, payload: { type: 'INCOMING' } },
    ];
  }, []);

  const emptyViewContent = useMemo(() => {
    return {
      INCOMING: {
        iconName: 'wallet#revamp',
        titleKey: { key: 'neopAccDets.Incoming.Title' },
        subTitleKey: { key: 'neopAccDets.Incoming.Description' },
      },
      OUTGOING: {
        iconName: 'wallet#revamp',
        titleKey: { key: 'neopAccDets.Outgoing.Title' },
        subTitleKey: { key: 'neopAccDets.Outgoing.Description' },
      },
    }[curentFilter || 'INCOMING'];
  }, [curentFilter]);

  const handleItem = useCallback(
    (
      item: HoldCreditTransaction | PendingHoldTransaction,
      index: number,
      section: Section<OnHoldType>
    ): React.ReactElement => {
      if (curentFilter === 'INCOMING') {
        return (
          <CellView
            {...mappingIncomingItem(
              item as HoldCreditTransaction,
              curentFilter,
              AppStylesV2
            )}
          />
        );
      } else {
        return (
          <CellView
            {...mappingOutgoingItem(
              item as PendingHoldTransaction,
              curentFilter,
              AppStylesV2
            )}
          />
        );
      }
    },
    [curentFilter, AppStylesV2]
  );

  return (
    <ScreenWithSectionList<OnHoldType>
      refreshable
      emptyViewProps={emptyViewContent}
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: { key: 'neopWalletVas.Options.Option1' },
      }}
      filterProps={{
        variant: 'segment',
        onPress: handleHeaderView,
        chipsList: tabs,
      }}
      groupingFunction={groupingFunction}
      fetchData={fetchData}
      headerView={curentFilter === 'OUTGOING' ? <DueAmountCard /> : null}
      renderItem={handleItem}
    />
  );
};

export default React.memo(HoldAmounts);
