import React, {useCallback, useMemo} from 'react';
import useController from './controller';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import CellView from 'src/v2/components/molecules/cellView';
import languageUtil from 'urpay/utils/languageUtil';
import {dateFormatter} from 'src/util/dateUtil';
import {MoneyRequestOptionsSheet} from '../../components';

type MoneyRequestItem = {
  id: string;
  amount: {
    currency: string;
    value: number;
  };
  receiverNameEn: string;
  receiverNameAr: string;
  requesterNameEn: string;
  requesterNameAr: string;
  status: string;
  requestDateAndTime: any;
  timeFormat?: string;
  payload: {
    type: string;
    id: string;
  };
};

const DashboardScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    fetchData,
    chipsList,
    selectedTab,
    handleTabChange,
    handleRequestPress,
    handleNewRequest,
    version,
    moneyRequestSheetRef,
    handleMoneyRequestDashboard,
    handleMoneyRequestQRCode,
  } = useController();

  // Render each request item
  const renderItem = useCallback(
    (item: MoneyRequestItem): React.ReactElement => {
      const isSent = selectedTab === 1;
      const contactName = languageUtil.translate({
        en: isSent ? item.receiverNameEn : item.requesterNameEn,
        ar: isSent ? item.receiverNameAr : item.requesterNameAr,
      });

      const initials =
        contactName
          ?.split(' ')
          ?.map((n) => n[0])
          ?.join('')
          ?.toUpperCase()
          ?.slice(0, 2) || '?';

      // Format date to DD.MM.YYYY format using dateUtil
      let formattedDate = '-';
      if (item.requestDateAndTime) {
        if (item.requestDateAndTime?.format) {
          // It's a moment object
          formattedDate = dateFormatter(item.requestDateAndTime.toDate(), false);
        } else if (typeof item.requestDateAndTime === 'string') {
          // It's a string
          formattedDate = dateFormatter(item.requestDateAndTime, false);
        } else if (item.timeFormat) {
          // Use timeFormat if available
          formattedDate = item.timeFormat;
        }
      }
      
      const result =  `${item.status}`.toLowerCase().replace(/^./, c => c.toUpperCase());
      return (
        <CellView
          id={item.id}
          analyticsLabel="MoneyRequestItem"
          title={contactName}
          subtitle={formattedDate}
          avatar={{
            text: initials,
            size: 'small',
          }}
          amount={item.amount.value}
          amountColor={
            isSent ? viewStyle.content_negative : viewStyle.content_positive
          }
          currency={item.amount.currency}
          status={{key: `${result}.Status`}}
          onPress={() => handleRequestPress(item)}
        />
      );
    },
    [selectedTab, handleRequestPress, viewStyle]
  );

  const filterPropsConfig = useMemo(
    () => ({
      chipsList: chipsList.map((chip, index) => ({
        ...chip,
        payload: {...chip, index},
      })),
      initialIndex: selectedTab,
      onPress: (payload: any) => {
        const chipIndex =
          payload?.index ??
          payload?.payload?.index ??
          (payload?.type === 'sent' ? 0 : 1);
        handleTabChange(chipIndex);
      },
      skeleton: false,
      variant: 'segment' as const,
      isFullWidth: true,
    }),
    [chipsList, selectedTab, handleTabChange]
  );

  const emptyViewProps = useMemo(
    () => ({
      titleKey:
        selectedTab === 1
          ? ({key: 'MoneyRequest.EmptyState.ReceivedTitle'} as const)
          : ({key: 'MoneyRequest.EmptyState.SentTitle'} as const),
      subTitleKey:
        selectedTab === 1
          ? ({key: 'MoneyRequest.EmptyState.ReceivedDescription'} as const)
          : ({key: 'MoneyRequest.EmptyState.SentDescription'} as const),
    }),
    [selectedTab, handleNewRequest]
  );

  return (
    <>
      <ScreenWithListView<MoneyRequestItem>
        headerProps={{
          headerLabel: {key: 'neopMoneyReq.List.Header'},

          closeIndicator: 'POP',
        }}
        filterProps={filterPropsConfig}
        fetchData={fetchData}
        renderItem={renderItem}
        emptyViewProps={emptyViewProps}
        footerProps={{
          primaryButton: {
            label: {key: 'RequestMoney.Button'},
            onPress: () => moneyRequestSheetRef.current?.open(),
          },
        }}
          version={`${version}`}
        withoutBackground
      />
      {/* Money Request Options Bottom Sheet */}
      <MoneyRequestOptionsSheet
        ref={moneyRequestSheetRef}
        onQRCodePress={handleMoneyRequestQRCode}
        onMobileNumberPress={handleMoneyRequestDashboard}
      />
    </>
  );
};

export default React.memo(DashboardScreen);
