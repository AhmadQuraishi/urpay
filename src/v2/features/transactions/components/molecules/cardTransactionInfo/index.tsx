import React, {useMemo} from 'react';
import Text from 'src/v2/components/atoms/text';
import Avatar from 'src/v2/components/atoms/avatar';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import View from 'src/v2/components/atoms/view';
import {CellViewRenderData} from 'src/v2/features/transactions/apis';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';

interface ICardTransactionInfoProps {
  data: CellViewRenderData;
  skeleton?: boolean;
}

const CardTransactionInfo: React.FC<ICardTransactionInfoProps> = ({
  data,
  skeleton,
}) => {
  const viewStyle = useStyle(styles);

  const avatarText = useMemo(() => {
    if (data.logoType !== 'text') return '';
    return (
      data?.title?.charAt(0) || data?.transactionRequestType?.charAt(0) || ''
    );
  }, [data.logoType, data.title, data.transactionRequestType]);

  const textColor = useMemo(
    () =>
      data.type === 'CREDIT'
        ? viewStyle.content_positive
        : viewStyle.content_negative,
    [data.type, viewStyle]
  );

  return (
    <View skeleton={skeleton}>
      <Avatar
        badgeSize="large"
        iconName={data?.icon?.icon}
        fill={data?.icon?.color}
        backgroundColor={data?.icon?.bg}
        textColor={data?.icon?.color}
        text={avatarText}
        size="medium"
      />

      <PageSpace size={8} />
      <Text
        label={data.title ?? ''}
        textSize="L"
        align="center"
        weight="bold"
      />

      <AmountLabel
        amount={data.amount}
        currencySize="XL"
        amountSize="XL"
        decimalSize="M"
        style={viewStyle.labelCenter}
        currency={data.currency}
        textColor={textColor}
      />
      <Text
        label={data.subTitle}
        textSize="S"
        align="center"
        color={viewStyle.content_paragraph}
      />
    </View>
  );
};

export default React.memo(CardTransactionInfo);
