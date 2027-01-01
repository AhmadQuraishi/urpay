import React, {useMemo, useCallback} from 'react';
import useController from './controller';
import CellView from 'src/v2/components/molecules/cellView';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {useStyle} from 'src/Theme/useStyle';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';

import styles from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {TICKET_STATUS_CATEGORIES} from '../../util/constants';
import {getTicketStatusLabelKey} from '../../util/utils';

const TicketsHistoryScreen: React.FC = () => {
  const {
    fetchTickets,
    handleCreateTicket,
    filterProps,
    handleOnPress,
    ticketType,
  } = useController();

  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();

    const headerProps: IScreenHeaderProps = useMemo(
        () => ({
            headerLabel: {key:"neopHelp&Support.MyTitckets.Header"},
            closeIndicator: 'POP',
        }),
        [],
    );

  const getStatusColor = useCallback((status: string) => {
    switch (status) {
      case 'Created':
        return AppStylesV2.secondary_yellow;
      case 'Processing':
        return AppStylesV2.content_positive;
      case 'Resolved':
        return AppStylesV2.content_accent;
      case 'Canceled':
        return AppStylesV2.content_negative;
      default:
        return AppStylesV2.content_negative;
    }
  }, []);

  const renderItem = useCallback(
    (item: any, index: number) => {
      return (
        <CellView
          id={item.caseId || String(index)}
          item={item}
          avatar={{
            iconName: 'InvoiceTransactionDetail',
          }}
          title={'Ticket n - ' + item.Ticket}
          subtitle={item.ServiceCategory}
          subtitle2={item.CreationDate}
          status={{key: getTicketStatusLabelKey(item.Status)}}
          statusColor={getStatusColor(item.Status)}
          amount={item.amount}
          currency={item.currency}
          onPress={() => handleOnPress(item)}
        />
      );
    },
    [handleOnPress]
  );

  const emptyViewProps = useMemo(
    () => ({
      titleKey:
        ticketType === TICKET_STATUS_CATEGORIES.OPENED
          ? {key:'neopHelp&Support.MyTitckets.Title1'}
          : {key:'neopHelp&Support.MyTitckets.Title2'},
      subTitleKey:
        ticketType === TICKET_STATUS_CATEGORIES.OPENED
          ? {key:'neopHelp&Support.MyTitckets.Description1'}
          : {key:'neopHelp&Support.MyTitckets.Description2'},
      iconName: 'SupportTicket',
      iconSize: 52,
    }),
    [ticketType]
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'CreateNewTicket.Button'},
        onPress: handleCreateTicket,
      },
    }),
    [handleCreateTicket]
  );

  return (
    <ScreenWithListView
      fetchData={fetchTickets}
      renderItem={renderItem}
      headerProps={headerProps}
      footerProps={footerProps}
      filterProps={filterProps}
      withoutBackground={true}
      emptyViewProps={emptyViewProps}
    />
  );
};

export default React.memo(TicketsHistoryScreen);
