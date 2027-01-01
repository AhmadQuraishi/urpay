// @flow
import React, {useMemo} from 'react';
import {styles} from './transactionSwitcher.style';
import Card from 'src/components/CardV2';
import Text from 'src/components/TextV2';
import Icon from 'src/components/IconsV2';
import {PageSpace} from 'src/components/PageSpace';
import type {Node} from 'react';
import {AmountCurrency} from 'src/components/AmountCurrency';
import {useTranslation} from 'react-i18next';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type TransactionItemProps = {
  title: string,
  amount: number,
  iconName: string,
  active: boolean,
  disabled: boolean,
  onPress: () => void,
  loading: boolean,
};

export const TransactionItem = (props: TransactionItemProps): Node => {
  const {title, amount, iconName, active, onPress, disabled, loading} = props;
  const {t} = useTranslation();
  const _style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const backgroundColor = useMemo(() => {
    if (disabled) return `${AppStylesV2.neutrals_200}30`;
    else if (active) return AppStylesV2.background_light;
    else return 'transparent';
  }, [disabled, active]);

  return (
    <Card
      disabled={disabled}
      onPress={onPress}
      backgroundColor={backgroundColor}
      style={_style.itemContainer}>
      <Icon name={iconName} width={32} height={32} />
      <PageSpace size={10} />
      <Text
        weight="regular"
        size="14"
        color={AppStylesV2.content_paragraph}
        numberOfLines={1}>
        {title}
      </Text>
      <PageSpace size={2} />

      {loading ? (
        <SkeletonPlaceholder borderRadius={40}>
          <SkeletonPlaceholder.Item width={100} height={20} marginTop={5} />
        </SkeletonPlaceholder>
      ) : !isNaN(amount) ? (
        <AmountCurrency
          index={1}
          amount={amount}
          currency={t('general.sar')}
          amountSize={18}
          currencySize={18}
          amountColor={AppStylesV2.content_heading}
          currencyColor={AppStylesV2.content_heading}
        />
      ) : null}
    </Card>
  );
};
