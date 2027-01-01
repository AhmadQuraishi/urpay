import {useTranslation} from 'react-i18next';
import {View} from 'react-native';

import {PageSpace} from 'src/components';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {AmountCurrency} from 'src/components/AmountCurrency';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';

import styles from './driversSection/style';

const AmountSection = (props) => {
  const {amount, planName, isAmountLoading} = props || {};
  const {t} = useTranslation();

  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  return (
    <View style={{alignItems: 'center'}}>
      <Text align="center" size={12} color={AppStylesV2.content_paragraph}>
        {planName}
      </Text>

      <PageSpace size={8} />
      {isAmountLoading ? (
        <ActivityIndicator />
      ) : (
        <>
          {amount && amount != 0 && (
            <AmountCurrency
              amount={Util.Functions.MoneyFormat(amount)}
              // index={index}
              amountColor={AppStylesV2.content_heading}
              currencyColor={AppStylesV2.content_heading}
              amountSize={42}
              currencySize={24}
              withDecimal
              currency={t('general.sar')}
            />
          )}
        </>
      )}
      <PageSpace size={24} />
      <View style={style.dividerLine} />
    </View>
  );
};

export default AmountSection;
