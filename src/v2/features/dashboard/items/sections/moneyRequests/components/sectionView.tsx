import React, {useMemo, useCallback} from 'react';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import CellViewGroup from 'src/v2/components/organisms/cellViewGroup';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {IMoneyRequest, IMoneyRequestsList, IMoneySent} from '../types';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import languageUtil from 'urpay/utils/languageUtil';
import {getStatusDetails} from 'src/v2/features/dashboard/utils/util';
import {useTheme} from 'src/Theme/useTheme';

interface ISectionProps {
  data: IMoneyRequestsList;
  onItemPress?: (
    item?: IMoneyRequestsList,
    index?: number,
    payload?: 'RECEIVER' | 'REQUESTER'
  ) => void;
}

const SectionView: React.FC<ISectionProps> = ({ data, onItemPress }) => {
  const screenWidth = getScreenWidth() - 32;
  const { AppStylesV2 } = useTheme();

  const mainChips = useMemo(
    () => [
      {
        label: { key: 'Received.Tab' },
        payload: 'Received',
        disabled: data.requests.isDisabled,
      },
      {
        label: { key: 'Sent.Tab' },
        payload: 'Sent',
        disabled: data.sent.isDisabled,
      },
    ],
    [data.requests.isDisabled, data.sent.isDisabled]
  );

  const mapMoneyRequestsToCellView = useCallback(
    (items: (IMoneyRequest | IMoneySent)[], type: 'RECEIVER' | 'REQUESTER'): ICellViewProps[] =>
      items.map((item) => {
        const contactName = languageUtil.translate({
          en: type === 'REQUESTER' ? item.receiverNameEn : item.requesterNameEn,
          ar: type === 'REQUESTER' ? item.receiverNameAr : item.requesterNameAr,
        });

        const initials =
          contactName
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2) || '?';

        const {label, color} = getStatusDetails(item.status);

        return {
          id: item.id,
          avatar: {text: initials, size: 'small'},
          title: contactName,
          amount: item.amount?.value ?? 0,
          status: {key: label},
          statusColor: AppStylesV2[color],
        };
      }),
    []
  );

  const receivedData = useMemo(
    () => mapMoneyRequestsToCellView(data.requests?.data || [], 'RECEIVER'),
    [data.requests?.data, mapMoneyRequestsToCellView]
  );

  const sentData = useMemo(
    () => mapMoneyRequestsToCellView(data.sent?.data || [], 'REQUESTER'),
    [data.sent?.data, mapMoneyRequestsToCellView]
  );

  const handleReceivedPress = useCallback(
    (id: string, item: any) => onItemPress?.(undefined, undefined, 'RECEIVER'),
    [onItemPress]
  );

  const handleSentPress = useCallback(
    (id: string, item: any) => onItemPress?.(undefined, undefined, 'REQUESTER'),
    [onItemPress]
  );

  const initialIndex = mainChips[0]?.disabled ? 1 : 0;

  return (
    <ChoiceBar<string>
      chipsList={mainChips}
      skeleton={false}
      enablePager
      style={{marginHorizontal: 16}}
      initialIndex={initialIndex}
      // screenWidth={screenWidth}
      tabContent={[
        <CellViewGroup
          key="Received.Tab"
          onItemPress={handleReceivedPress}
          data={receivedData}
        />,
        <CellViewGroup
          key="Sent.Tab"
          onItemPress={handleSentPress}
          data={sentData}
        />,
      ]}
    />
  );
};

export default React.memo(SectionView);
