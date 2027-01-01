import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils';

import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import ProgressBar from 'src/v2/components/atoms/progressBar';

import styles from './styles';
import {DerivedLimit} from './deriveLimits';

export interface ILimitBlockProps {
  // Translation key for the dimension title (e.g. Daily / Monthly limit).
  labelKey: string;
  // Translation key for the "used of balance" caption.
  usedLabelKey: string;
  limit: DerivedLimit;
}

const LimitBlock: React.FC<ILimitBlockProps> = ({
  labelKey,
  usedLabelKey,
  limit,
}) => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();

  return (
    <View style={viewStyle.block}>
      <View style={viewStyle.statGroup}>
        <View style={viewStyle.labelRow}>
          <View style={viewStyle.dot} />
          <Text
            label={{key: labelKey}}
            textSize="S"
            color={AppStylesV2.content_paragraph}
          />
        </View>
        {limit.total != null ? (
          <AmountLabel
            amount={Util.Functions.MoneyFormat(limit.total)}
            amountSize="XL"
            currencySize="M"
            decimalSize="M"
            textColor={AppStylesV2.content_heading}
          />
        ) : (
          <Text label="—" textSize="XL" color={AppStylesV2.content_heading} />
        )}
      </View>

      <View style={viewStyle.usedGroup}>
        <View style={viewStyle.usedRow}>
          <Text
            label={{key: usedLabelKey}}
            textSize="XS"
            color={AppStylesV2.content_paragraph}
          />
          <AmountLabel
            amount={Util.Functions.MoneyFormat(limit.used)}
            amountSize="S"
            currencySize="S"
            decimalSize="XS"
            textColor={AppStylesV2.content_body}
          />
          <Text
            label="/"
            textSize="XS"
            color={AppStylesV2.content_paragraph}
            style={viewStyle.slash}
          />
          {limit.total != null ? (
            <AmountLabel
              amount={Util.Functions.MoneyFormat(limit.total)}
              amountSize="S"
              currencySize="S"
              decimalSize="XS"
              textColor={AppStylesV2.content_body}
            />
          ) : (
            <Text
              label="—"
              textSize="XS"
              color={AppStylesV2.content_paragraph}
            />
          )}
        </View>

        <ProgressBar percentage={limit.percent} height={8} />
      </View>
    </View>
  );
};

export default React.memo(LimitBlock);
