import Clipboard from '@react-native-clipboard/clipboard';
import React, { useCallback, useMemo } from 'react';
import { View } from 'react-native';
import Text from 'src/v2/components/atoms/text';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useStyle } from 'src/Theme/useStyle';
import { SetToast } from 'urpay/redux/redux.actions';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Button from 'src/v2/components/atoms/button';
import styles from './styles';
import { IKeyValViewProps } from './types';

const SuccessCellView: React.FC<IKeyValViewProps> = ({
  title = '',
  titleSize = 'S',
  subtitle = '',
  copyable = false,
  amount = '',
  currency,
  amountProps,
}) => {
  const { t } = useTranslation();
  const viewStyle = useStyle(styles);
  const dispatch = useDispatch();

  const handleCopy = useCallback(() => {
    typeof subtitle === 'string' && Clipboard.setString(subtitle);
    dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
  }, [subtitle, dispatch, t]);

  const renderSubtitle = useMemo(() => {
    const hasAmount =
      (amount != null && amount !== '') || amountProps?.amount != null;
    return hasAmount ? (
      <AmountLabel
        amount={amount}
        currency={currency}
        amountSize="S"
        currencySize="S"
        decimalSize="S"
        textColor={viewStyle.colors.amount}
        {...amountProps}
      />
    ) : (
      <Text
        label={subtitle}
        textSize="S"
        numberOfLines={10}
      />
    );
  }, [viewStyle, subtitle, amount, currency, copyable, amountProps]);

  return (
    <View style={viewStyle.container}>
      <View style={viewStyle.row}>
        <Text
          numberOfLines={10}
          label={title}
          textSize={titleSize}
          weight="light"
          color={viewStyle.colors.title}
        />
        {renderSubtitle}
      </View>

      {copyable && (
        <Button
          label={{ key: 'Copy.Button' }}
          type="text_action"
          iconName="CopyOutlineTransaction"
          onPress={handleCopy}
        />
      )}
    </View>
  );
};

export default React.memo(SuccessCellView);
