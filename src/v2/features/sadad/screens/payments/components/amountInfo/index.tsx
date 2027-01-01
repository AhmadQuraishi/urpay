import React from 'react';

import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Button from 'src/v2/components/atoms/button';
import Card from 'src/v2/components/atoms/card';
import Text, {LabelTranslationType} from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';

import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import styles from './styles';
import {useAmountInfoController} from './useController';
import {Util} from 'src/util';
import {EntitlementWrapper} from 'src/components/entitlementWrapper';

type Props = {
  skeleton?: boolean;
  title: LabelTranslationType;
  amount: number | string;
  canPayAll: boolean;
  onPayAll: () => any;
};

const AmountInfo: React.FC<Props> = (props) => {
  const {onMOIClick} = useAmountInfoController();
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const {canPayAll, amount, title, skeleton, onPayAll} = props;

  return (
    <Card style={style.container}>
      <View skeleton={skeleton} style={style.topLabel}>
        <Text
          weight={'medium'}
          textSize={'S'}
          label={{key: 'neoC&P.PaymentsMain.Label1'}}
        />
        <Text weight={'medium'} textSize={'S'} label={' '} />
        <Text
          weight={'bold'}
          textSize={'S'}
          color={AppStylesV2.content_negative}
          label={title}
        />
      </View>
      <AmountLabel
        skeleton={skeleton}
        amount={String(amount)}
        amountSize={'XXXXL'}
        decimalSize={'XXL'}
      />
      <View style={style.button} skeleton={skeleton}>
        <Button
            appearance={'button_medium'}
            type={'secondary_default'}
            label={{key: 'GovServices.Button'}}
            style={{flex: 1}}
            onPress={onMOIClick}
          />
        <Button
          disabled={!canPayAll}
          label={{key: 'PayAll.Button'}}
          appearance={'button_medium'}
          style={{flex: 1}}
          onPress={onPayAll}
          type={canPayAll ? 'primary_default' : 'primary_disabled'}
        />
      </View>
    </Card>
  );
};

export default AmountInfo;
