import React, {useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import styles from './styles';
import useController from './controller';
import InfoLabel from '../../../components/infoLabel';
import { IEmptyViewProps } from 'src/v2/components/molecules/emptyView';

type ICashbackgSectionProps = {
  showAll: boolean;
};
const CashbackSection: React.FC<ICashbackgSectionProps> = ({showAll}) => {
  const viewStyle = useStyle(styles);
  const {data, isLoading, isError, navToDetails, retry} = useController();

  const cardData = useMemo(() => {
    if (isError) return [];
    return showAll ? data.list : data.list.slice(0, 3);
  }, [isError, showAll, data.list]);

  const emptyViewProps: IEmptyViewProps = useMemo(
    () => ({
      iconName: 'cashHand_revamp',
      titleKey: {key: 'neopTransactions.None.Title'},
      subTitleKey: {key: 'neopTransactions.None.Description'},

    }),
    [],
  );

  return (
    <View style={viewStyle.container}>
      <CardDetails
        skeleton={isLoading}
        header={isError || cardData?.length === 0 ?  undefined : {
          label: {key: 'neopWalletVas.HoldCash.Section2'},
          onPress: navToDetails,
        }}
        data={cardData}
        emptyViewProps={emptyViewProps}
      />
      <InfoLabel />
    </View>
  );
};

export default React.memo(CashbackSection);
