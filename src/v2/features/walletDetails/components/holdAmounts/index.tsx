import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';
import CellViewGroup from 'src/v2/components/organisms/cellViewGroup';
import ChoiceBar, {
  IChoiceChipProps,
} from 'src/v2/components/organisms/choiceBar';
import styles from './styles';

type IHoldAmountsProps = {
  data: {
    outgoingHoldsData: ICellViewProps[];
    incomingHoldsData: ICellViewProps[];
  };
  viewAllButton?: (() => void) | undefined;
  skeleton?: boolean;
};

const HoldAmounts: React.FC<IHoldAmountsProps> = ({
  data,
  viewAllButton,
  skeleton = true,
}) => {
  const mainChips = React.useMemo(
    () => [
      {
        label: {key: 'Outgoing.Tab'},
        payload: 'Received',
        disabled: data?.outgoingHoldsData?.length === 0,
        skeleton: skeleton
      },
      {
        label: {key: 'Incoming.Tab'},
        payload: 'Sent',
        disabled: data?.incomingHoldsData?.length === 0,
        skeleton:skeleton
      },
    ],
    [skeleton, data] 
  ) as IChoiceChipProps<string>[];
  const initialIndex = data?.outgoingHoldsData?.length > 0 ? 0 : 1;
  const viewStyle = useStyle(styles);

  return (
    <Card style={ skeleton ? viewStyle.containerLoading : viewStyle.container} skeleton = {skeleton}>
      <SectionHeader
        header={{
          label: {key: 'neopWalletVas.HoldCash.Section1'},
          onPress: viewAllButton,
        }}
        style={{marginVertical: 16}}
      />
      <ChoiceBar<string>
        chipsList={mainChips}
        initialIndex={initialIndex}
        bounces={false}
        tabContent={[
          <CellViewGroup
            key="Outgoing.Tab"
            data={data?.outgoingHoldsData}
            contentStyle={viewStyle.contentStyle}
          />,
          <CellViewGroup
            key="Incoming.Tab"            
            data={data?.incomingHoldsData}
            contentStyle={viewStyle.contentStyle}
          />
        ]}
      />
    </Card>
  );
};

export default React.memo(HoldAmounts);
