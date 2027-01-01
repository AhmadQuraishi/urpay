import React, { useMemo } from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import KeyValCellView from 'src/v2/components/molecules/KeyValCellView';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import { useTravelINSFlow } from 'src/v2/features/travelINS/routes/context.ts';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import _ from 'lodash';
import { useTheme } from 'src/Theme/useTheme';
import { Util } from 'src/util';
import { View } from 'react-native';

const maskEmail = (email: string): string => {
  const [local, domain] = _.split(email, '@');
  return `${_.padEnd(_.take(local, 2).join(''), local.length, '*')}@${domain}`;
};

const TravelINSSuccess = () => {
  const { formValues, quote } = useTravelINSFlow();
  const { AppStylesV2 } = useTheme();

  const premiumAmount = useMemo(() => quote?.TotalPremium ?? 0, [quote]);

  return (
    <ScreenWithSuccess
      titleLabel={{ key: 'SuccessMsg.Title' }}
      messageLabel={{
        key: 'TravelInsurance.SuccessMsg',
      }}
      primaryButton={{ label: { key: 'General.Done' } }}
    >
      <View style={{ alignSelf: 'center' }}>
        <AmountLabel
          amount={Util.Functions.MoneyFormat(premiumAmount, 2)}
          currency="SAR"
          amountSize="XXL"
          currencySize="XL"
          decimalSize="L"
          textColor={AppStylesV2.content_accent}
        />
      </View>
      <PageSpace />
      <Disclaimer
        type={'general'}
        showCloseButton={false}
        message={{ key: 'neopC&P.EmailPolicy.Hint' }}
      />
      <PageSpace />
      <KeyValCellView
        id={'email'}
        title={{ key: 'neopC&P.TravelDets.Label14' }}
        subtitle={maskEmail(formValues.email) || '-'}
      />
    </ScreenWithSuccess>
  );
};

export default React.memo(TravelINSSuccess);
