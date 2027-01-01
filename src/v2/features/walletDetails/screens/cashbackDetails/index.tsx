import React, {useMemo} from 'react';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import InfoLabel from '../../components/infoLabel';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import CardDetails from 'src/v2/components/organisms/cardDetails';

const CashbackDetails = ({route}: any) => {
  const {data} = route.params;
  const viewStyle = useStyle(styles);

  const bottomComponent = useMemo(() => {
    return (
      <>
        <Card style={viewStyle.totalStyle}>
          <Text
            label={{key: 'neopWalletVas.CashDets.Label'}}
            textSize="S"
            weight="medium"
          />
          <AmountLabel
            amount={data?.total}
            showDecimal
            amountSize="XXXXL"
            currencySize="XXXXL"
            decimalSize="XXL"
          />
        </Card>

        <InfoLabel />
      </>
    );
  }, [data?.total, viewStyle]);

  return (
    <ScreenWithScroll
      refreshable={false}
      headerProps={{
        headerLabel: {key: 'neopWalletVas.CashDets.Header'},
        closeIndicator: 'POP',
        bottomComponent: bottomComponent,
      }}
      style={{paddingBottom: 150}}
      screenStyle={{
        contentStyle: {paddingBottom: 0},
      }}>
      <CardDetails data={data.list} />
    </ScreenWithScroll>
  );
};

export default React.memo(CashbackDetails);
